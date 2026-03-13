/**
 * Snapshot Service
 * 
 * RN-06: Almacena snapshots diarios del estado del inventario
 * TODO: Migrar a Amplify Gen 2 GraphQL
 */

import type {
  StockSnapshot,
} from '../types'
import {
  ItemStatus as IS,
} from '../types'
import { groupItemsByCategory } from '../utils'
import { getInventoryItems } from './item-service'

// ============================================
// Mock Data Store
// ============================================

let mockSnapshots: StockSnapshot[] = []

// Generar snapshots de ejemplo (últimos 30 días)
function generateMockSnapshots(companyId: string): StockSnapshot[] {
  const snapshots: StockSnapshot[] = []
  const today = new Date()

  // Valores base simulados
  const baseTotalValue = 15000
  const baseTotalItems = 6

  for (let i = 29; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    const dateStr = date.toISOString().split('T')[0]

    // Simular variación diaria
    const variation = 0.95 + Math.random() * 0.1
    const dayValue = baseTotalValue * variation

    snapshots.push({
      id: `snapshot-${dateStr}`,
      companyId,
      date: dateStr,
      totalValue: Number(dayValue.toFixed(2)),
      totalItems: baseTotalItems,
      itemsLowStock: Math.floor(Math.random() * 2),
      itemsOutOfStock: Math.random() > 0.7 ? 1 : 0,
      categoryBreakdown: {
        medicine: {
          items: 2,
          totalValue: dayValue * 0.3,
          avgStock: 55,
        },
        vaccine: {
          items: 1,
          totalValue: dayValue * 0.15,
          avgStock: 85,
        },
        feed: {
          items: 1,
          totalValue: dayValue * 0.35,
          avgStock: 850,
        },
        consumable: {
          items: 1,
          totalValue: dayValue * 0.05,
          avgStock: 12,
        },
        supplement: {
          items: 1,
          totalValue: dayValue * 0.15,
          avgStock: 0,
        },
      },
      createdAt: `${dateStr}T00:00:00.000Z`,
    })
  }

  return snapshots
}

// Inicializar snapshots mock
mockSnapshots = generateMockSnapshots('company-1')

// ============================================
// Snapshot Creation (RN-06)
// ============================================

/**
 * RN-06: Crea un snapshot diario del estado del inventario
 * Esta función debería ejecutarse automáticamente cada noche (ej. via cron)
 */
export async function createDailySnapshot(
  companyId: string,
  date?: string
): Promise<StockSnapshot> {
  const snapshotDate = date || new Date().toISOString().split('T')[0]

  // Verificar si ya existe snapshot para esta fecha
  const existing = mockSnapshots.find(
    (s) => s.companyId === companyId && s.date === snapshotDate
  )
  if (existing) {
    throw new Error(`Ya existe un snapshot para la fecha ${snapshotDate}`)
  }

  // Obtener items activos
  const items = await getInventoryItems(companyId)
  const activeItems = items.filter((i) => i.status !== IS.DISCONTINUED)

  // Calcular totales
  const totalValue = activeItems.reduce((sum, item) => sum + item.totalValue, 0)
  const totalItems = activeItems.length
  const itemsLowStock = activeItems.filter((i) => i.status === IS.LOW_STOCK).length
  const itemsOutOfStock = activeItems.filter((i) => i.status === IS.OUT_OF_STOCK).length

  // Agrupar por categoría
  const itemsByCategory = groupItemsByCategory(activeItems)
  const categoryBreakdown: StockSnapshot['categoryBreakdown'] = {}

  Object.entries(itemsByCategory).forEach(([category, categoryItems]) => {
    const catValue = categoryItems.reduce((sum, item) => sum + item.totalValue, 0)
    const catStock = categoryItems.reduce((sum, item) => sum + item.currentStock, 0)
    const avgStock = categoryItems.length > 0 ? catStock / categoryItems.length : 0

    categoryBreakdown[category as keyof typeof categoryBreakdown] = {
      items: categoryItems.length,
      totalValue: Number(catValue.toFixed(2)),
      avgStock: Number(avgStock.toFixed(2)),
    }
  })

  // Crear snapshot
  const snapshot: StockSnapshot = {
    id: `snapshot-${Date.now()}`,
    companyId,
    date: snapshotDate,
    totalValue: Number(totalValue.toFixed(2)),
    totalItems,
    itemsLowStock,
    itemsOutOfStock,
    categoryBreakdown,
    createdAt: new Date().toISOString(),
  }

  mockSnapshots.push(snapshot)
  return snapshot
}

/**
 * Crea snapshots retroactivos para testing/migración
 */
export async function createHistoricalSnapshots(
  companyId: string,
  startDate: string,
  endDate: string
): Promise<StockSnapshot[]> {
  const snapshots: StockSnapshot[] = []
  const start = new Date(startDate)
  const end = new Date(endDate)

  let currentDate = new Date(start)
  while (currentDate <= end) {
    const dateStr = currentDate.toISOString().split('T')[0]
    
    try {
      const snapshot = await createDailySnapshot(companyId, dateStr)
      snapshots.push(snapshot)
    } catch (error) {
      // Si ya existe, continuar
      console.warn(`Snapshot para ${dateStr} ya existe`)
    }

    currentDate.setDate(currentDate.getDate() + 1)
  }

  return snapshots
}

// ============================================
// Query Operations
// ============================================

/**
 * Obtiene snapshots en un rango de fechas
 */
export async function getSnapshots(
  companyId: string,
  startDate?: string,
  endDate?: string
): Promise<StockSnapshot[]> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  let filtered = mockSnapshots.filter((s) => s.companyId === companyId)

  if (startDate) {
    filtered = filtered.filter((s) => s.date >= startDate)
  }

  if (endDate) {
    filtered = filtered.filter((s) => s.date <= endDate)
  }

  // Ordenar por fecha ascendente
  return filtered.sort((a, b) => a.date.localeCompare(b.date))
}

/**
 * Obtiene el snapshot más reciente
 */
export async function getLatestSnapshot(
  companyId: string
): Promise<StockSnapshot | null> {
  await new Promise((resolve) => setTimeout(resolve, 50))

  const snapshots = mockSnapshots
    .filter((s) => s.companyId === companyId)
    .sort((a, b) => b.date.localeCompare(a.date))

  return snapshots[0] || null
}

/**
 * Obtiene snapshot de una fecha específica
 */
export async function getSnapshotByDate(
  companyId: string,
  date: string
): Promise<StockSnapshot | null> {
  await new Promise((resolve) => setTimeout(resolve, 50))

  const snapshot = mockSnapshots.find(
    (s) => s.companyId === companyId && s.date === date
  )

  return snapshot || null
}

/**
 * Obtiene snapshots de los últimos N días
 */
export async function getRecentSnapshots(
  companyId: string,
  days: number = 30
): Promise<StockSnapshot[]> {
  const cutoffDate = new Date()
  cutoffDate.setDate(cutoffDate.getDate() - days)
  const cutoffStr = cutoffDate.toISOString().split('T')[0]

  return getSnapshots(companyId, cutoffStr)
}

// ============================================
// Analytics
// ============================================

/**
 * Calcula tendencia de valor en un período
 */
export async function getValueTrend(
  companyId: string,
  days: number = 30
): Promise<{
  trend: 'up' | 'down' | 'stable'
  percentageChange: number
  startValue: number
  endValue: number
}> {
  const snapshots = await getRecentSnapshots(companyId, days)

  if (snapshots.length < 2) {
    return {
      trend: 'stable',
      percentageChange: 0,
      startValue: 0,
      endValue: 0,
    }
  }

  const startValue = snapshots[0].totalValue
  const endValue = snapshots[snapshots.length - 1].totalValue
  const percentageChange = ((endValue - startValue) / startValue) * 100

  let trend: 'up' | 'down' | 'stable'
  if (percentageChange > 2) {
    trend = 'up'
  } else if (percentageChange < -2) {
    trend = 'down'
  } else {
    trend = 'stable'
  }

  return {
    trend,
    percentageChange: Number(percentageChange.toFixed(2)),
    startValue: Number(startValue.toFixed(2)),
    endValue: Number(endValue.toFixed(2)),
  }
}

/**
 * Compara dos períodos
 */
export async function comparePeriodsValue(
  companyId: string,
  period1Days: number,
  period2Days: number
): Promise<{
  period1Avg: number
  period2Avg: number
  difference: number
  percentageChange: number
}> {
  // Período más reciente
  const period1 = await getRecentSnapshots(companyId, period1Days)
  const period1Avg = period1.reduce((sum, s) => sum + s.totalValue, 0) / period1.length

  // Período anterior
  const cutoffDate = new Date()
  cutoffDate.setDate(cutoffDate.getDate() - period1Days)
  const endPeriod2 = cutoffDate.toISOString().split('T')[0]

  cutoffDate.setDate(cutoffDate.getDate() - period2Days)
  const startPeriod2 = cutoffDate.toISOString().split('T')[0]

  const period2 = await getSnapshots(companyId, startPeriod2, endPeriod2)
  const period2Avg = period2.reduce((sum, s) => sum + s.totalValue, 0) / period2.length

  const difference = period1Avg - period2Avg
  const percentageChange = period2Avg ? (difference / period2Avg) * 100 : 0

  return {
    period1Avg: Number(period1Avg.toFixed(2)),
    period2Avg: Number(period2Avg.toFixed(2)),
    difference: Number(difference.toFixed(2)),
    percentageChange: Number(percentageChange.toFixed(2)),
  }
}

/**
 * Obtiene días con stock bajo/agotado
 */
export async function getLowStockDays(
  companyId: string,
  days: number = 30
): Promise<{
  totalDays: number
  lowStockDays: number
  outOfStockDays: number
  percentageLowStock: number
  percentageOutOfStock: number
}> {
  const snapshots = await getRecentSnapshots(companyId, days)

  const lowStockDays = snapshots.filter((s) => s.itemsLowStock > 0).length
  const outOfStockDays = snapshots.filter((s) => s.itemsOutOfStock > 0).length

  const totalDays = snapshots.length
  const percentageLowStock = totalDays ? (lowStockDays / totalDays) * 100 : 0
  const percentageOutOfStock = totalDays ? (outOfStockDays / totalDays) * 100 : 0

  return {
    totalDays,
    lowStockDays,
    outOfStockDays,
    percentageLowStock: Number(percentageLowStock.toFixed(2)),
    percentageOutOfStock: Number(percentageOutOfStock.toFixed(2)),
  }
}

// ============================================
// Test Helpers
// ============================================

/**
 * Resetea datos mock (solo para testing)
 */
export function resetMockSnapshots(): void {
  mockSnapshots = []
}

/**
 * Agrega datos mock (solo para testing)
 */
export function addMockSnapshots(snapshots: StockSnapshot[]): void {
  mockSnapshots.push(...snapshots)
}
