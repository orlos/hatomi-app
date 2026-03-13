/**
 * Statistics Service
 * 
 * Métricas y estadísticas de inventario para dashboard
 * TODO: Migrar a Amplify Gen 2 GraphQL
 */

import type {
  InventoryStatistics,
  ItemConsumption,
  InventoryItem,
  ItemCategory,
} from '../types'
import {
  MovementType as MT,
  ItemStatus as IS,
} from '../types'
import {
  calculateAverageDailyConsumption,
  calculateDaysUntilEmpty,
  calculateReorderQuantity,
  groupItemsByCategory,
} from '../utils'
import { getInventoryItems } from './item-service'
import { getInventoryMovements, getMovementsByItem, getRecentMovements } from './movement-service'
import { getActiveAlerts, getCriticalAlerts } from './alert-service'

// ============================================
// Dashboard Statistics
// ============================================

/**
 * Obtiene estadísticas completas del inventario para dashboard
 */
export async function getInventoryStatistics(
  companyId: string
): Promise<InventoryStatistics> {
  // Obtener datos base
  const [items, movements30d, activeAlerts, criticalAlerts] = await Promise.all([
    getInventoryItems(companyId),
    getRecentMovements(companyId, 30),
    getActiveAlerts(companyId),
    getCriticalAlerts(companyId),
  ])

  // Calcular totales
  const totalItems = items.length
  const activeItems = items.filter((i) => i.status !== IS.DISCONTINUED).length
  const totalValue = items.reduce((sum, item) => sum + item.totalValue, 0)

  // Conteo por estado
  const itemsLowStock = items.filter((i) => i.status === IS.LOW_STOCK).length
  const itemsOutOfStock = items.filter((i) => i.status === IS.OUT_OF_STOCK).length
  const itemsOverstock = items.filter((i) => 
    i.maxStock && i.currentStock > i.maxStock * 1.5
  ).length

  // Alertas
  const activeAlertsCount = activeAlerts.length
  const criticalAlertsCount = criticalAlerts.length

  // Movimientos del mes
  const movementsLast30Days = movements30d.length
  const entriesLast30Days = movements30d.filter((m) => m.type === MT.IN).length
  const exitsLast30Days = movements30d.filter((m) => m.type === MT.OUT).length

  // Estadísticas por categoría
  const itemsByCategory = groupItemsByCategory(items.filter((i) => i.status !== IS.DISCONTINUED))
  const categoryStats = Object.entries(itemsByCategory).map(([category, categoryItems]) => {
    const categoryValue = categoryItems.reduce((sum, item) => sum + item.totalValue, 0)
    const percentage = (categoryValue / totalValue) * 100

    return {
      category: category as ItemCategory,
      items: categoryItems.length,
      totalValue: categoryValue,
      percentage: Number(percentage.toFixed(2)),
    }
  }).sort((a, b) => b.totalValue - a.totalValue) // Ordenar por valor descendente

  return {
    totalItems,
    activeItems,
    totalValue,
    itemsLowStock,
    itemsOutOfStock,
    itemsOverstock,
    activeAlerts: activeAlertsCount,
    criticalAlerts: criticalAlertsCount,
    movementsLast30Days,
    entriesLast30Days,
    exitsLast30Days,
    categoryStats,
  }
}

// ============================================
// Item Consumption Analysis
// ============================================

/**
 * Calcula análisis de consumo para un item específico
 */
export async function calculateItemConsumption(
  itemId: string,
  companyId: string,
  days: number = 30
): Promise<ItemConsumption> {
  // Obtener item y movimientos
  const items = await getInventoryItems(companyId)
  const item = items.find((i) => i.id === itemId)

  if (!item) {
    throw new Error('Item no encontrado')
  }

  const movements = await getMovementsByItem(itemId, companyId)
  const cutoffDate = new Date()
  cutoffDate.setDate(cutoffDate.getDate() - days)
  const cutoffStr = cutoffDate.toISOString().split('T')[0]

  // Movimientos recientes
  const recentMovements = movements.filter((m) => m.date >= cutoffStr)

  // Calcular consumo
  const avgDailyConsumption = calculateAverageDailyConsumption(recentMovements, days)
  const daysUntilEmpty = calculateDaysUntilEmpty(item.currentStock, avgDailyConsumption)
  const suggestedReorderQty = calculateReorderQuantity(
    item.currentStock,
    item.minStock,
    item.maxStock || item.minStock * 2,
    avgDailyConsumption,
    7 // lead time días
  )

  // Consumo últimos 7 días
  const cutoff7 = new Date()
  cutoff7.setDate(cutoff7.getDate() - 7)
  const cutoffStr7 = cutoff7.toISOString().split('T')[0]
  const movements7d = recentMovements.filter((m) => m.date >= cutoffStr7)
  const last7DaysConsumption = movements7d
    .filter((m) => m.type === MT.OUT)
    .reduce((sum, m) => sum + m.quantity, 0)

  // Consumo últimos 30 días
  const last30DaysConsumption = recentMovements
    .filter((m) => m.type === MT.OUT)
    .reduce((sum, m) => sum + m.quantity, 0)

  return {
    itemId,
    itemName: item.name,
    category: item.category,
    totalConsumed: last30DaysConsumption,
    avgDailyConsumption,
    daysWithMovement: recentMovements.filter((m) => m.type === MT.OUT).length,
    daysUntilEmpty,
    suggestedReorderQty,
    last30DaysConsumption,
    last7DaysConsumption,
  }
}

// ============================================
// Trend Analysis
// ============================================

/**
 * Obtiene tendencia de valor total del inventario
 */
export async function getStockValueTrend(
  companyId: string,
  days: number = 30
): Promise<Array<{ date: string; totalValue: number; totalItems: number }>> {
  // En producción, esto vendría de snapshots diarios
  // Por ahora, simulamos con datos actuales
  const items = await getInventoryItems(companyId)
  const currentTotal = items.reduce((sum, item) => sum + item.totalValue, 0)

  const trend: Array<{ date: string; totalValue: number; totalItems: number }> = []
  const today = new Date()

  // Simular tendencia de los últimos N días
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    const dateStr = date.toISOString().split('T')[0]

    // Simulación: variación aleatoria ±5%
    const variation = 0.95 + Math.random() * 0.1
    const dayValue = currentTotal * variation

    trend.push({
      date: dateStr,
      totalValue: Number(dayValue.toFixed(2)),
      totalItems: items.length,
    })
  }

  return trend
}

/**
 * Obtiene resumen diario de movimientos
 */
export async function getDailyMovementSummary(
  companyId: string,
  days: number = 30
): Promise<Array<{ date: string; entries: number; exits: number; netChange: number }>> {
  const cutoffDate = new Date()
  cutoffDate.setDate(cutoffDate.getDate() - days)
  const cutoffStr = cutoffDate.toISOString().split('T')[0]

  const movements = await getInventoryMovements(companyId, {
    startDate: cutoffStr,
  })

  // Agrupar por fecha
  const byDate = movements.reduce((acc, movement) => {
    if (!acc[movement.date]) {
      acc[movement.date] = {
        entries: 0,
        exits: 0,
        adjustments: 0,
      }
    }

    if (movement.type === MT.IN) {
      acc[movement.date].entries += movement.quantity
    } else if (movement.type === MT.OUT) {
      acc[movement.date].exits += movement.quantity
    } else if (movement.type === MT.ADJUSTMENT) {
      acc[movement.date].adjustments += movement.quantity
    }

    return acc
  }, {} as Record<string, { entries: number; exits: number; adjustments: number }>)

  // Convertir a array y calcular netChange
  const summary = Object.entries(byDate).map(([date, data]) => ({
    date,
    entries: Number(data.entries.toFixed(2)),
    exits: Number(data.exits.toFixed(2)),
    netChange: Number((data.entries - data.exits + data.adjustments).toFixed(2)),
  }))

  // Ordenar por fecha
  return summary.sort((a, b) => a.date.localeCompare(b.date))
}

/**
 * Obtiene productos más consumidos
 */
export async function getTopConsumedItems(
  companyId: string,
  days: number = 30,
  limit: number = 10
): Promise<Array<{
  itemId: string
  itemName: string
  totalConsumed: number
  unit: string
  movementsCount: number
}>> {
  const items = await getInventoryItems(companyId)
  const movements = await getRecentMovements(companyId, days)

  // Agrupar consumo por item
  const consumptionByItem = movements
    .filter((m) => m.type === MT.OUT)
    .reduce((acc, movement) => {
      if (!acc[movement.itemId]) {
        const item = items.find((i) => i.id === movement.itemId)
        if (!item) return acc

        acc[movement.itemId] = {
          itemId: movement.itemId,
          itemName: item.name,
          totalConsumed: 0,
          unit: item.unit,
          movementsCount: 0,
        }
      }

      acc[movement.itemId].totalConsumed += movement.quantity
      acc[movement.itemId].movementsCount += 1

      return acc
    }, {} as Record<string, {
      itemId: string
      itemName: string
      totalConsumed: number
      unit: string
      movementsCount: number
    }>)

  // Convertir a array y ordenar por consumo
  return Object.values(consumptionByItem)
    .sort((a, b) => b.totalConsumed - a.totalConsumed)
    .slice(0, limit)
    .map((item) => ({
      ...item,
      totalConsumed: Number(item.totalConsumed.toFixed(2)),
    }))
}

/**
 * Obtiene valor total de movimientos por tipo
 */
export async function getMovementValueByType(
  companyId: string,
  days: number = 30
): Promise<{
  totalIn: number
  totalOut: number
  netChange: number
}> {
  const movements = await getRecentMovements(companyId, days)

  const totalIn = movements
    .filter((m) => m.type === MT.IN && m.totalCost)
    .reduce((sum, m) => sum + (m.totalCost || 0), 0)

  const totalOut = movements
    .filter((m) => m.type === MT.OUT)
    .reduce((sum, m) => sum + (m.quantity * (m.unitCost || 0)), 0)

  return {
    totalIn: Number(totalIn.toFixed(2)),
    totalOut: Number(totalOut.toFixed(2)),
    netChange: Number((totalIn - totalOut).toFixed(2)),
  }
}

// ============================================
// Low Stock Analysis
// ============================================

/**
 * Obtiene items que necesitan reorden
 */
export async function getItemsNeedingReorder(
  companyId: string,
  urgentOnly: boolean = false
): Promise<Array<{
  item: InventoryItem
  consumption: ItemConsumption
  urgency: 'critical' | 'high' | 'medium' | 'low'
}>> {
  const items = await getInventoryItems(companyId, {
    lowStock: true,
  })

  const analysis = await Promise.all(
    items.map(async (item) => {
      const consumption = await calculateItemConsumption(item.id, companyId)

      // Determinar urgencia
      let urgency: 'critical' | 'high' | 'medium' | 'low' = 'low'
      if (item.status === IS.OUT_OF_STOCK) {
        urgency = 'critical'
      } else if (consumption.daysUntilEmpty <= 3) {
        urgency = 'critical'
      } else if (consumption.daysUntilEmpty <= 7) {
        urgency = 'high'
      } else if (consumption.daysUntilEmpty <= 14) {
        urgency = 'medium'
      }

      return { item, consumption, urgency }
    })
  )

  // Filtrar si solo urgentes
  const filtered = urgentOnly
    ? analysis.filter((a) => a.urgency === 'critical' || a.urgency === 'high')
    : analysis

  // Ordenar por urgencia
  const urgencyOrder = { critical: 0, high: 1, medium: 2, low: 3 }
  return filtered.sort((a, b) => urgencyOrder[a.urgency] - urgencyOrder[b.urgency])
}

/**
 * Obtiene predicción de stockout
 */
export async function predictStockout(
  itemId: string,
  companyId: string
): Promise<{
  willStockout: boolean
  estimatedDate: string | null
  daysUntilStockout: number | null
  recommendedAction: string
}> {
  const consumption = await calculateItemConsumption(itemId, companyId)

  const willStockout = consumption.daysUntilEmpty !== null
  const daysUntilStockout = consumption.daysUntilEmpty
  
  let estimatedDate: string | null = null
  if (daysUntilStockout !== null) {
    const date = new Date()
    date.setDate(date.getDate() + Math.floor(daysUntilStockout))
    estimatedDate = date.toISOString().split('T')[0]
  }

  let recommendedAction = 'Mantener monitoreo del stock'
  if (daysUntilStockout !== null) {
    if (daysUntilStockout <= 3) {
      recommendedAction = 'URGENTE: Realizar pedido inmediato'
    } else if (daysUntilStockout <= 7) {
      recommendedAction = 'Realizar pedido esta semana'
    } else if (daysUntilStockout <= 14) {
      recommendedAction = 'Planificar pedido próximamente'
    }
  }

  return {
    willStockout,
    estimatedDate,
    daysUntilStockout,
    recommendedAction,
  }
}
