/**
 * Alert Service
 * 
 * Sistema de alertas automáticas de inventario
 * TODO: Migrar a Amplify Gen 2 GraphQL
 */

import type {
  InventoryAlert,
  InventoryItem,
  AlertFilters,
  InventoryAlertType,
  AlertSeverity,
} from '../types'
import {
  InventoryAlertType as IAT,
  AlertSeverity as AS,
} from '../types'
import {
  shouldAlertLowStock,
  shouldAlertOutOfStock,
  shouldAlertOverstock,
  shouldAlertNegativeStock,
  detectNoMovement,
  determineAlertSeverity,
} from '../utils'
import { getLastMovementForItem } from './movement-service'

// ============================================
// Mock Data Store
// ============================================

let mockAlerts: InventoryAlert[] = [
  {
    id: 'alert-001',
    companyId: 'company-1',
    itemId: 'item-004', // Jeringas
    type: IAT.LOW_STOCK,
    severity: AS.WARNING,
    message: 'Stock bajo: Jeringas Desechables 5ml - El stock actual (12 unidades) está por debajo del mínimo recomendado (50 unidades).',
    details: JSON.stringify({
      currentStock: 12,
      minStock: 50,
      unit: 'unidad',
    }),
    acknowledged: false,
    resolved: false,
    createdAt: '2024-01-15T14:30:00.000Z',
    updatedAt: '2024-01-15T14:30:00.000Z',
  },
  {
    id: 'alert-002',
    companyId: 'company-1',
    itemId: 'item-005', // Suplemento
    type: IAT.OUT_OF_STOCK,
    severity: AS.CRITICAL,
    message: 'Sin stock: Suplemento Mineral Premium - El item está completamente agotado. Es necesario realizar un pedido urgente.',
    details: JSON.stringify({
      currentStock: 0,
      minStock: 100,
      unit: 'kilogramo',
    }),
    acknowledged: true,
    acknowledgedAt: '2024-01-16T10:00:00.000Z',
    acknowledgedBy: 'user-1',
    resolved: false,
    createdAt: '2024-01-14T16:00:00.000Z',
    updatedAt: '2024-01-16T10:00:00.000Z',
  },
]

// ============================================
// Alert Generation (RN-02)
// ============================================

/**
 * RN-02: Genera alertas para un item según su estado actual
 */
export async function generateAlertsForItem(
  item: InventoryItem,
  companyId: string
): Promise<InventoryAlert[]> {
  const alerts: InventoryAlert[] = []
  const now = new Date().toISOString()

  // RN-02: Alert por stock negativo (condición de error)
  if (shouldAlertNegativeStock(item.currentStock)) {
    alerts.push({
      id: `alert-${Date.now()}-0`,
      companyId,
      itemId: item.id,
      type: IAT.NEGATIVE_STOCK,
      severity: AS.CRITICAL,
      message: `Stock negativo: ${item.name} - ATENCIÓN: El stock del item está en ${item.currentStock} ${item.unit}. Esto indica un error en el sistema.`,
      details: JSON.stringify({
        currentStock: item.currentStock,
        unit: item.unit,
      }),
      acknowledged: false,
      resolved: false,
      createdAt: now,
      updatedAt: now,
    })
  }

  // RN-02: Alert por out of stock
  if (shouldAlertOutOfStock(item.currentStock)) {
    alerts.push({
      id: `alert-${Date.now()}-1`,
      companyId,
      itemId: item.id,
      type: IAT.OUT_OF_STOCK,
      severity: determineAlertSeverity(IAT.OUT_OF_STOCK),
      message: `Sin stock: ${item.name} - El item está completamente agotado. Es necesario realizar un pedido urgente.`,
      details: JSON.stringify({
        currentStock: 0,
        minStock: item.minStock,
        unit: item.unit,
      }),
      acknowledged: false,
      resolved: false,
      createdAt: now,
      updatedAt: now,
    })
  }
  // RN-02: Alert por low stock (solo si no está out of stock)
  else if (shouldAlertLowStock(item.currentStock, item.minStock)) {
    alerts.push({
      id: `alert-${Date.now()}-2`,
      companyId,
      itemId: item.id,
      type: IAT.LOW_STOCK,
      severity: determineAlertSeverity(IAT.LOW_STOCK),
      message: `Stock bajo: ${item.name} - El stock actual (${item.currentStock} ${item.unit}) está por debajo del mínimo recomendado (${item.minStock} ${item.unit}).`,
      details: JSON.stringify({
        currentStock: item.currentStock,
        minStock: item.minStock,
        unit: item.unit,
      }),
      acknowledged: false,
      resolved: false,
      createdAt: now,
      updatedAt: now,
    })
  }

  // RN-02: Alert por overstock
  if (item.maxStock && shouldAlertOverstock(item.currentStock, item.maxStock)) {
    alerts.push({
      id: `alert-${Date.now()}-3`,
      companyId,
      itemId: item.id,
      type: IAT.OVERSTOCK,
      severity: determineAlertSeverity(IAT.OVERSTOCK),
      message: `Sobrestock: ${item.name} - El stock actual (${item.currentStock} ${item.unit}) supera significativamente el máximo recomendado (${item.maxStock} ${item.unit}).`,
      details: JSON.stringify({
        currentStock: item.currentStock,
        maxStock: item.maxStock,
        unit: item.unit,
      }),
      acknowledged: false,
      resolved: false,
      createdAt: now,
      updatedAt: now,
    })
  }

  // RN-02: Alert por falta de movimiento
  const lastMovement = await getLastMovementForItem(item.id, companyId)
  const lastMovementDate = lastMovement?.date || item.createdAt.split('T')[0]
  
  if (detectNoMovement(lastMovementDate)) {
    const daysSinceMovement = Math.floor(
      (new Date().getTime() - new Date(lastMovementDate).getTime()) / (1000 * 60 * 60 * 24)
    )

    alerts.push({
      id: `alert-${Date.now()}-4`,
      companyId,
      itemId: item.id,
      type: IAT.NO_MOVEMENT,
      severity: determineAlertSeverity(IAT.NO_MOVEMENT),
      message: `Sin movimiento: ${item.name} - No se han registrado movimientos en ${daysSinceMovement} días. El item podría estar obsoleto.`,
      details: JSON.stringify({
        daysSinceMovement,
        lastMovementDate,
      }),
      acknowledged: false,
      resolved: false,
      createdAt: now,
      updatedAt: now,
    })
  }

  return alerts
}

/**
 * Genera alertas para todos los items activos de una empresa
 */
export async function generateAllAlerts(
  items: InventoryItem[],
  companyId: string
): Promise<InventoryAlert[]> {
  const allAlerts: InventoryAlert[] = []

  for (const item of items) {
    const itemAlerts = await generateAlertsForItem(item, companyId)
    allAlerts.push(...itemAlerts)
  }

  return allAlerts
}

// ============================================
// CRUD Operations
// ============================================

/**
 * Obtiene alertas con filtros
 */
export async function getInventoryAlerts(
  companyId: string,
  filters?: AlertFilters
): Promise<InventoryAlert[]> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  let filtered = mockAlerts.filter((a) => a.companyId === companyId)

  // Aplicar filtros
  if (filters?.itemId) {
    filtered = filtered.filter((a) => a.itemId === filters.itemId)
  }

  if (filters?.type) {
    filtered = filtered.filter((a) => a.type === filters.type)
  }

  if (filters?.severity) {
    filtered = filtered.filter((a) => a.severity === filters.severity)
  }

  if (filters?.acknowledged !== undefined) {
    filtered = filtered.filter((a) => a.acknowledged === filters.acknowledged)
  }

  if (filters?.resolved !== undefined) {
    filtered = filtered.filter((a) => a.resolved === filters.resolved)
  }

  // Ordenar por severidad y fecha (críticas primero, luego más recientes)
  return filtered.sort((a, b) => {
    const severityOrder = { critical: 0, warning: 1, info: 2 }
    const severityCompare = severityOrder[a.severity] - severityOrder[b.severity]
    if (severityCompare !== 0) return severityCompare
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })
}

/**
 * Obtiene una alerta por ID
 */
export async function getAlertById(
  id: string,
  companyId: string
): Promise<InventoryAlert | null> {
  await new Promise((resolve) => setTimeout(resolve, 50))
  const alert = mockAlerts.find((a) => a.id === id && a.companyId === companyId)
  return alert || null
}

/**
 * Marca una alerta como reconocida
 */
export async function acknowledgeAlert(
  id: string,
  companyId: string,
  userId: string
): Promise<InventoryAlert> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  const index = mockAlerts.findIndex((a) => a.id === id && a.companyId === companyId)

  if (index === -1) {
    throw new Error('Alerta no encontrada')
  }

  const updated: InventoryAlert = {
    ...mockAlerts[index],
    acknowledged: true,
    acknowledgedAt: new Date().toISOString(),
    acknowledgedBy: userId,
    updatedAt: new Date().toISOString(),
  }

  mockAlerts[index] = updated
  return updated
}

/**
 * Marca una alerta como resuelta
 */
export async function resolveAlert(
  id: string,
  resolution: string,
  companyId: string,
  userId: string
): Promise<InventoryAlert> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  const index = mockAlerts.findIndex((a) => a.id === id && a.companyId === companyId)

  if (index === -1) {
    throw new Error('Alerta no encontrada')
  }

  const updated: InventoryAlert = {
    ...mockAlerts[index],
    resolved: true,
    resolvedAt: new Date().toISOString(),
    resolvedBy: userId,
    resolution,
    updatedAt: new Date().toISOString(),
  }

  mockAlerts[index] = updated
  return updated
}

// ============================================
// Query Operations
// ============================================

/**
 * Obtiene alertas activas (no resueltas)
 */
export async function getActiveAlerts(
  companyId: string
): Promise<InventoryAlert[]> {
  return getInventoryAlerts(companyId, { resolved: false })
}

/**
 * Obtiene alertas críticas
 */
export async function getCriticalAlerts(
  companyId: string
): Promise<InventoryAlert[]> {
  return getInventoryAlerts(companyId, {
    severity: AS.CRITICAL,
    resolved: false,
  })
}

/**
 * Obtiene alertas por tipo
 */
export async function getAlertsByType(
  companyId: string,
  type: InventoryAlertType
): Promise<InventoryAlert[]> {
  return getInventoryAlerts(companyId, { type })
}

/**
 * Obtiene alertas de un item
 */
export async function getAlertsByItem(
  itemId: string,
  companyId: string
): Promise<InventoryAlert[]> {
  return getInventoryAlerts(companyId, { itemId })
}

/**
 * Obtiene conteo de alertas por severidad
 */
export async function getAlertsCountBySeverity(
  companyId: string
): Promise<Record<AlertSeverity, number>> {
  const alerts = await getActiveAlerts(companyId)

  return {
    critical: alerts.filter((a) => a.severity === AS.CRITICAL).length,
    warning: alerts.filter((a) => a.severity === AS.WARNING).length,
    info: alerts.filter((a) => a.severity === AS.INFO).length,
  }
}

/**
 * Obtiene conteo de alertas por tipo
 */
export async function getAlertsCountByType(
  companyId: string
): Promise<Record<InventoryAlertType, number>> {
  const alerts = await getActiveAlerts(companyId)

  return {
    low_stock: alerts.filter((a) => a.type === IAT.LOW_STOCK).length,
    out_of_stock: alerts.filter((a) => a.type === IAT.OUT_OF_STOCK).length,
    expiring_soon: alerts.filter((a) => a.type === IAT.EXPIRING_SOON).length,
    no_movement: alerts.filter((a) => a.type === IAT.NO_MOVEMENT).length,
    overstock: alerts.filter((a) => a.type === IAT.OVERSTOCK).length,
    negative_stock: alerts.filter((a) => a.type === IAT.NEGATIVE_STOCK).length,
  }
}

// ============================================
// Test Helpers
// ============================================

/**
 * Resetea datos mock (solo para testing)
 */
export function resetMockAlerts(): void {
  mockAlerts = []
}

/**
 * Agrega datos mock (solo para testing)
 */
export function addMockAlerts(alerts: InventoryAlert[]): void {
  mockAlerts.push(...alerts)
}
