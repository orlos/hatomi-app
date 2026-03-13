/**
 * Inventory Module - Utilities
 * 
 * Funciones utilitarias para cálculos y formateo
 */

import { format, parseISO, differenceInDays, isAfter } from 'date-fns'
import { es } from 'date-fns/locale'
import {
  ItemStatus,
  MovementType,
  AlertSeverity,
  InventoryAlertType,
  MEASUREMENT_UNIT_LABELS,
  ITEM_CATEGORY_LABELS,
  MOVEMENT_TYPE_LABELS,
  ALERT_TYPE_LABELS,
  STOCK_CALCULATION_PRECISION,
  DEFAULT_NO_MOVEMENT_DAYS,
} from '../types'
import type {
  InventoryItem,
  InventoryMovement,
  MeasurementUnit,
  ItemCategory,
} from '../types'

// ============================================
// Stock Calculations
// ============================================

/**
 * RN-03: Calcula el costo promedio ponderado
 */
export function calculateWeightedAverageCost(
  currentStock: number,
  currentUnitCost: number,
  incomingQty: number,
  incomingUnitCost: number
): number {
  if (currentStock + incomingQty === 0) return 0

  const totalValue = currentStock * currentUnitCost + incomingQty * incomingUnitCost
  const totalQty = currentStock + incomingQty
  
  return Number((totalValue / totalQty).toFixed(STOCK_CALCULATION_PRECISION))
}

/**
 * Calcula el valor total del inventario
 */
export function calculateTotalValue(
  currentStock: number,
  unitCost: number
): number {
  return Number((currentStock * unitCost).toFixed(STOCK_CALCULATION_PRECISION))
}

/**
 * Calcula stock después de un movimiento
 */
export function calculateStockAfterMovement(
  currentStock: number,
  quantity: number,
  type: MovementType
): number {
  switch (type) {
    case MovementType.IN:
      return currentStock + quantity
    case MovementType.OUT:
      return Math.max(0, currentStock - quantity)
    case MovementType.ADJUSTMENT:
      // En ajustes, quantity puede ser positiva o negativa
      return Math.max(0, currentStock + quantity)
    case MovementType.TRANSFER:
      // Por ahora, transferencia se trata como salida
      return Math.max(0, currentStock - quantity)
    default:
      return currentStock
  }
}

/**
 * RN-05: Determina el estado del item según stock
 */
export function determineItemStatus(
  currentStock: number,
  minStock: number,
  manualStatus?: ItemStatus
): ItemStatus {
  // Si está marcado como descontinuado manualmente, respetar
  if (manualStatus === ItemStatus.DISCONTINUED) {
    return ItemStatus.DISCONTINUED
  }

  if (currentStock === 0) {
    return ItemStatus.OUT_OF_STOCK
  }

  if (currentStock <= minStock) {
    return ItemStatus.LOW_STOCK
  }

  return ItemStatus.ACTIVE
}

/**
 * Calcula el porcentaje de stock disponible
 */
export function calculateStockPercentage(
  currentStock: number,
  minStock: number,
  maxStock?: number
): number {
  if (!maxStock) return 0

  const range = maxStock - minStock
  if (range === 0) return 100

  const stockAboveMin = currentStock - minStock
  return Math.max(0, Math.min(100, (stockAboveMin / range) * 100))
}

/**
 * Calcula días hasta agotamiento según consumo promedio
 */
export function calculateDaysUntilEmpty(
  currentStock: number,
  avgDailyConsumption: number
): number {
  if (avgDailyConsumption === 0) return Infinity
  return Math.floor(currentStock / avgDailyConsumption)
}

/**
 * Calcula cantidad sugerida de reorden
 */
export function calculateReorderQuantity(
  currentStock: number,
  _minStock: number,
  maxStock: number,
  avgDailyConsumption: number,
  leadTimeDays: number = 7
): number {
  // Stock objetivo = maxStock
  // Stock necesario durante lead time = avgDailyConsumption * leadTimeDays
  const safetyStock = avgDailyConsumption * leadTimeDays
  const targetQty = maxStock + safetyStock - currentStock
  
  return Math.max(0, Math.ceil(targetQty))
}

// ============================================
// Movement Analysis
// ============================================

/**
 * Calcula consumo promedio diario de un item
 */
export function calculateAverageDailyConsumption(
  movements: InventoryMovement[],
  days: number = 30
): number {
  const cutoffDate = new Date()
  cutoffDate.setDate(cutoffDate.getDate() - days)

  const outMovements = movements.filter((m) => {
    const movementDate = new Date(`${m.date}T${m.time}`)
    return m.type === MovementType.OUT && isAfter(movementDate, cutoffDate)
  })

  const totalConsumed = outMovements.reduce((sum, m) => sum + m.quantity, 0)
  return days > 0 ? totalConsumed / days : 0
}

/**
 * Detecta si un item no ha tenido movimientos recientes
 */
export function detectNoMovement(
  lastMovementDate: string | null,
  thresholdDays: number = DEFAULT_NO_MOVEMENT_DAYS
): boolean {
  if (!lastMovementDate) return true

  const lastDate = parseISO(lastMovementDate)
  const daysSinceLastMovement = differenceInDays(new Date(), lastDate)

  return daysSinceLastMovement >= thresholdDays
}

/**
 * Calcula resumen de movimientos por tipo
 */
export function summarizeMovementsByType(movements: InventoryMovement[]): {
  entries: number
  exits: number
  adjustments: number
  netChange: number
} {
  let entries = 0
  let exits = 0
  let adjustments = 0

  movements.forEach((m) => {
    switch (m.type) {
      case MovementType.IN:
        entries += m.quantity
        break
      case MovementType.OUT:
        exits += m.quantity
        break
      case MovementType.ADJUSTMENT:
        adjustments += m.quantity
        break
    }
  })

  return {
    entries,
    exits,
    adjustments,
    netChange: entries - exits + adjustments,
  }
}

// ============================================
// Alert Detection
// ============================================

/**
 * RN-02: Detecta si debe generar alerta de stock bajo
 */
export function shouldAlertLowStock(
  currentStock: number,
  minStock: number
): boolean {
  return currentStock > 0 && currentStock <= minStock
}

/**
 * RN-02: Detecta si debe generar alerta de sin stock
 */
export function shouldAlertOutOfStock(currentStock: number): boolean {
  return currentStock === 0
}

/**
 * RN-02: Detecta si debe generar alerta de sobrestockeado
 */
export function shouldAlertOverstock(
  currentStock: number,
  maxStock?: number
): boolean {
  if (!maxStock) return false
  return currentStock > maxStock * 1.5
}

/**
 * Detecta si debe generar alerta de stock negativo (error)
 */
export function shouldAlertNegativeStock(currentStock: number): boolean {
  return currentStock < 0
}

/**
 * Determina severidad de alerta según tipo
 */
export function determineAlertSeverity(
  alertType: InventoryAlertType
): AlertSeverity {
  switch (alertType) {
    case InventoryAlertType.OUT_OF_STOCK:
    case InventoryAlertType.NEGATIVE_STOCK:
      return AlertSeverity.CRITICAL
    case InventoryAlertType.LOW_STOCK:
    case InventoryAlertType.EXPIRING_SOON:
      return AlertSeverity.WARNING
    case InventoryAlertType.NO_MOVEMENT:
    case InventoryAlertType.OVERSTOCK:
      return AlertSeverity.INFO
    default:
      return AlertSeverity.INFO
  }
}

// ============================================
// Formatting Functions
// ============================================

/**
 * Formatea cantidad con unidad
 */
export function formatQuantity(
  quantity: number,
  unit: MeasurementUnit,
  decimals: number = 2
): string {
  const unitLabel = MEASUREMENT_UNIT_LABELS[unit]
  const formatted = quantity.toFixed(decimals)
  return `${formatted} ${unitLabel.toLowerCase()}`
}

/**
 * Formatea costo con moneda
 */
export function formatCost(
  amount: number,
  currency: string = 'USD',
  decimals: number = 2
): string {
  const formatted = amount.toFixed(decimals)
  const currencySymbol = currency === 'USD' ? '$' : currency
  return `${currencySymbol}${formatted}`
}

/**
 * Formatea categoría para display
 */
export function formatCategory(category: ItemCategory): string {
  return ITEM_CATEGORY_LABELS[category]
}

/**
 * Formatea tipo de movimiento
 */
export function formatMovementType(type: MovementType): string {
  return MOVEMENT_TYPE_LABELS[type]
}

/**
 * Formatea tipo de alerta
 */
export function formatAlertType(type: InventoryAlertType): string {
  return ALERT_TYPE_LABELS[type]
}

/**
 * Formatea fecha para display
 */
export function formatDate(dateString: string, formatStr: string = 'PP'): string {
  try {
    const date = parseISO(dateString)
    return format(date, formatStr, { locale: es })
  } catch {
    return dateString
  }
}

/**
 * Formatea fecha y hora para display
 */
export function formatDateTime(
  dateString: string,
  timeString: string,
  formatStr: string = 'PPp'
): string {
  try {
    const dateTime = parseISO(`${dateString}T${timeString}`)
    return format(dateTime, formatStr, { locale: es })
  } catch {
    return `${dateString} ${timeString}`
  }
}

/**
 * Formatea fecha relativa (hace X días)
 */
export function formatRelativeDate(dateString: string): string {
  try {
    const date = parseISO(dateString)
    const days = differenceInDays(new Date(), date)

    if (days === 0) return 'Hoy'
    if (days === 1) return 'Ayer'
    if (days < 7) return `Hace ${days} días`
    if (days < 30) return `Hace ${Math.floor(days / 7)} semanas`
    if (days < 365) return `Hace ${Math.floor(days / 30)} meses`
    return `Hace ${Math.floor(days / 365)} años`
  } catch {
    return dateString
  }
}

// ============================================
// Color & Status Helpers
// ============================================

/**
 * Obtiene color según estado de stock
 */
export function getStockStatusColor(status: ItemStatus): string {
  switch (status) {
    case 'active':
      return 'green'
    case 'low_stock':
      return 'yellow'
    case 'out_of_stock':
      return 'red'
    case 'discontinued':
      return 'gray'
    default:
      return 'gray'
  }
}

/**
 * Obtiene color según tipo de movimiento
 */
export function getMovementTypeColor(type: MovementType): string {
  switch (type) {
    case MovementType.IN:
      return 'green'
    case MovementType.OUT:
      return 'red'
    case MovementType.ADJUSTMENT:
      return 'blue'
    case MovementType.TRANSFER:
      return 'purple'
    default:
      return 'gray'
  }
}

/**
 * Obtiene icono según categoría
 */
export function getCategoryIcon(category: ItemCategory): string {
  switch (category) {
    case 'medicine':
      return '💊'
    case 'vaccine':
      return '💉'
    case 'supplement':
      return '🧪'
    case 'feed':
      return '🌾'
    case 'equipment':
      return '🔧'
    case 'supply':
      return '📦'
    case 'chemical':
      return '⚗️'
    case 'consumable':
      return '🔨'
    default:
      return '📦'
  }
}

/**
 * Obtiene icono según tipo de movimiento
 */
export function getMovementTypeIcon(type: MovementType): string {
  switch (type) {
    case MovementType.IN:
      return '↗️'
    case MovementType.OUT:
      return '↘️'
    case MovementType.ADJUSTMENT:
      return '⚖️'
    case MovementType.TRANSFER:
      return '↔️'
    default:
      return '📦'
  }
}

// ============================================
// Validation Helpers
// ============================================

/**
 * Valida que la fecha no sea futura
 */
export function validateDateNotFuture(dateString: string): boolean {
  try {
    const date = parseISO(dateString)
    return !isAfter(date, new Date())
  } catch {
    return false
  }
}

/**
 * Valida que la fecha no sea muy antigua (más de X días)
 */
export function validateDateNotTooOld(
  dateString: string,
  maxDaysOld: number = 7
): boolean {
  try {
    const date = parseISO(dateString)
    const daysDiff = differenceInDays(new Date(), date)
    return daysDiff <= maxDaysOld
  } catch {
    return false
  }
}

// ============================================
// Search & Filter Helpers
// ============================================

/**
 * Filtra items por búsqueda de texto
 */
export function filterItemsBySearch(
  items: InventoryItem[],
  searchTerm: string
): InventoryItem[] {
  const term = searchTerm.toLowerCase().trim()
  if (!term) return items

  return items.filter(
    (item) =>
      item.name.toLowerCase().includes(term) ||
      item.code?.toLowerCase().includes(term) ||
      item.description?.toLowerCase().includes(term)
  )
}

/**
 * Ordena items por prioridad (críticos primero)
 */
export function sortItemsByPriority(items: InventoryItem[]): InventoryItem[] {
  return [...items].sort((a, b) => {
    // Prioridad: out_of_stock > low_stock > active > discontinued
    const priorityMap = {
      out_of_stock: 0,
      low_stock: 1,
      active: 2,
      discontinued: 3,
    }

    return priorityMap[a.status] - priorityMap[b.status]
  })
}

/**
 * Agrupa items por categoría
 */
export function groupItemsByCategory(
  items: InventoryItem[]
): Record<ItemCategory, InventoryItem[]> {
  const grouped = {} as Record<ItemCategory, InventoryItem[]>

  items.forEach((item) => {
    if (!grouped[item.category]) {
      grouped[item.category] = []
    }
    grouped[item.category].push(item)
  })

  return grouped
}

// ============================================
// Export Helpers
// ============================================

/**
 * Convierte items a CSV
 */
export function itemsToCSV(items: InventoryItem[]): string {
  const headers = [
    'ID',
    'Nombre',
    'Código',
    'Categoría',
    'Unidad',
    'Stock Actual',
    'Stock Mínimo',
    'Costo Unitario',
    'Valor Total',
    'Estado',
  ]

  const rows = items.map((item) => [
    item.id,
    item.name,
    item.code || '',
    formatCategory(item.category),
    MEASUREMENT_UNIT_LABELS[item.unit],
    item.currentStock.toString(),
    item.minStock.toString(),
    item.unitCost.toString(),
    item.totalValue.toString(),
    item.status,
  ])

  return [headers, ...rows].map((row) => row.join(',')).join('\n')
}

/**
 * Convierte movimientos a CSV
 */
export function movementsToCSV(
  movements: InventoryMovement[],
  items: Record<string, InventoryItem>
): string {
  const headers = [
    'ID',
    'Item',
    'Tipo',
    'Cantidad',
    'Fecha',
    'Hora',
    'Motivo',
    'Stock Después',
  ]

  const rows = movements.map((m) => [
    m.id,
    items[m.itemId]?.name || m.itemId,
    formatMovementType(m.type),
    m.quantity.toString(),
    m.date,
    m.time,
    m.reason,
    m.stockAfter.toString(),
  ])

  return [headers, ...rows].map((row) => row.join(',')).join('\n')
}

// ============================================
// Re-export Label Constants from Types
// ============================================

export {
  ITEM_CATEGORY_LABELS,
  ITEM_STATUS_LABELS,
  MOVEMENT_TYPE_LABELS,
  MOVEMENT_SUBTYPE_LABELS,
  INVENTORY_ALERT_TYPE_LABELS,
  ALERT_SEVERITY_LABELS,
  MEASUREMENT_UNIT_LABELS,
  ALERT_TYPE_LABELS,
} from '../types'
