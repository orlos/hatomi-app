/**
 * Inventory Module - Type Definitions
 * 
 * Sistema de tipos para gestión de inventario ganadero
 */

// ============================================
// Enums
// ============================================

/**
 * Categoría de item de inventario
 */
export enum ItemCategory {
  MEDICINE = 'medicine',           // Medicamentos
  VACCINE = 'vaccine',             // Vacunas
  SUPPLEMENT = 'supplement',       // Suplementos
  FEED = 'feed',                   // Alimentos/Concentrados
  EQUIPMENT = 'equipment',         // Equipamiento
  SUPPLY = 'supply',               // Insumos generales
  CHEMICAL = 'chemical',           // Químicos/Desinfectantes
  CONSUMABLE = 'consumable',       // Consumibles (jeringas, etc.)
}

/**
 * Unidad de medida
 */
export enum MeasurementUnit {
  UNIT = 'unit',         // Unidades (jeringas, botellas)
  KG = 'kg',            // Kilogramos
  G = 'g',              // Gramos
  L = 'l',              // Litros
  ML = 'ml',            // Mililitros
  DOSE = 'dose',        // Dosis
  BAG = 'bag',          // Bultos/Sacos
  BOX = 'box',          // Cajas
}

/**
 * Estado del item
 */
export enum ItemStatus {
  ACTIVE = 'active',                // Activo
  LOW_STOCK = 'low_stock',          // Stock bajo
  OUT_OF_STOCK = 'out_of_stock',    // Sin stock
  DISCONTINUED = 'discontinued',     // Descontinuado
}

/**
 * Tipo de movimiento
 */
export enum MovementType {
  IN = 'in',              // Entrada (aumenta stock)
  OUT = 'out',            // Salida (disminuye stock)
  ADJUSTMENT = 'adjustment', // Ajuste (puede aumentar o disminuir)
  TRANSFER = 'transfer',  // Transferencia entre ubicaciones
}

/**
 * Subtipo de movimiento
 */
export enum MovementSubtype {
  // Para IN:
  PURCHASE = 'purchase',       // Compra
  DONATION = 'donation',       // Donación
  RETURN = 'return',          // Devolución
  
  // Para OUT:
  USE = 'use',                // Uso en operación
  SALE = 'sale',              // Venta
  LOSS = 'loss',              // Pérdida/Merma
  EXPIRED = 'expired',        // Vencimiento
  THEFT = 'theft',            // Robo/Desaparición
  
  // Para ADJUSTMENT:
  COUNT_ADJUSTMENT = 'count_adjustment', // Ajuste por conteo físico
  CORRECTION = 'correction',             // Corrección de error
}

/**
 * Tipo de alerta de inventario
 */
export enum InventoryAlertType {
  LOW_STOCK = 'low_stock',           // Stock por debajo del mínimo
  OUT_OF_STOCK = 'out_of_stock',     // Sin stock
  EXPIRING_SOON = 'expiring_soon',   // Próximo a vencer
  NO_MOVEMENT = 'no_movement',       // Sin uso en 90+ días
  OVERSTOCK = 'overstock',           // Stock excesivo
  NEGATIVE_STOCK = 'negative_stock', // Error: stock negativo
}

/**
 * Severidad de alerta
 */
export enum AlertSeverity {
  CRITICAL = 'critical',  // Requiere acción inmediata
  WARNING = 'warning',    // Requiere atención
  INFO = 'info',         // Informativo
}

// ============================================
// Labels & Constants
// ============================================

export const ITEM_CATEGORY_LABELS: Record<ItemCategory, string> = {
  [ItemCategory.MEDICINE]: 'Medicamento',
  [ItemCategory.VACCINE]: 'Vacuna',
  [ItemCategory.SUPPLEMENT]: 'Suplemento',
  [ItemCategory.FEED]: 'Alimento',
  [ItemCategory.EQUIPMENT]: 'Equipamiento',
  [ItemCategory.SUPPLY]: 'Insumo',
  [ItemCategory.CHEMICAL]: 'Químico',
  [ItemCategory.CONSUMABLE]: 'Consumible',
}

export const MEASUREMENT_UNIT_LABELS: Record<MeasurementUnit, string> = {
  [MeasurementUnit.UNIT]: 'Unidad',
  [MeasurementUnit.KG]: 'Kilogramo',
  [MeasurementUnit.G]: 'Gramo',
  [MeasurementUnit.L]: 'Litro',
  [MeasurementUnit.ML]: 'Mililitro',
  [MeasurementUnit.DOSE]: 'Dosis',
  [MeasurementUnit.BAG]: 'Bulto',
  [MeasurementUnit.BOX]: 'Caja',
}

export const MOVEMENT_TYPE_LABELS: Record<MovementType, string> = {
  [MovementType.IN]: 'Entrada',
  [MovementType.OUT]: 'Salida',
  [MovementType.ADJUSTMENT]: 'Ajuste',
  [MovementType.TRANSFER]: 'Transferencia',
}

export const MOVEMENT_SUBTYPE_LABELS: Record<MovementSubtype, string> = {
  [MovementSubtype.PURCHASE]: 'Compra',
  [MovementSubtype.DONATION]: 'Donación',
  [MovementSubtype.RETURN]: 'Devolución',
  [MovementSubtype.USE]: 'Uso',
  [MovementSubtype.SALE]: 'Venta',
  [MovementSubtype.LOSS]: 'Pérdida',
  [MovementSubtype.EXPIRED]: 'Vencimiento',
  [MovementSubtype.THEFT]: 'Robo',
  [MovementSubtype.COUNT_ADJUSTMENT]: 'Ajuste por conteo',
  [MovementSubtype.CORRECTION]: 'Corrección',
}

export const ALERT_TYPE_LABELS: Record<InventoryAlertType, string> = {
  [InventoryAlertType.LOW_STOCK]: 'Stock Bajo',
  [InventoryAlertType.OUT_OF_STOCK]: 'Sin Stock',
  [InventoryAlertType.EXPIRING_SOON]: 'Próximo a Vencer',
  [InventoryAlertType.NO_MOVEMENT]: 'Sin Movimiento',
  [InventoryAlertType.OVERSTOCK]: 'Sobrestockeado',
  [InventoryAlertType.NEGATIVE_STOCK]: 'Stock Negativo',
}

export const ITEM_STATUS_LABELS: Record<ItemStatus, string> = {
  [ItemStatus.ACTIVE]: 'Activo',
  [ItemStatus.LOW_STOCK]: 'Stock Bajo',
  [ItemStatus.OUT_OF_STOCK]: 'Sin Stock',
  [ItemStatus.DISCONTINUED]: 'Descontinuado',
}

export const ALERT_SEVERITY_LABELS: Record<AlertSeverity, string> = {
  [AlertSeverity.INFO]: 'Información',
  [AlertSeverity.WARNING]: 'Advertencia',
  [AlertSeverity.CRITICAL]: 'Crítico',
}

// Alias for compatibility
export const INVENTORY_ALERT_TYPE_LABELS = ALERT_TYPE_LABELS

// Constants
export const DEFAULT_CURRENCY = 'USD'
export const DEFAULT_NO_MOVEMENT_DAYS = 90
export const STOCK_CALCULATION_PRECISION = 4

// ============================================
// Core Entities
// ============================================

/**
 * Item de inventario
 */
export interface InventoryItem {
  id: string
  companyId: string
  
  // Información básica
  name: string
  code?: string // Código interno o SKU
  category: ItemCategory
  subcategory?: string
  unit: MeasurementUnit
  description?: string
  
  // Stock
  currentStock: number
  minStock: number // Umbral de alerta
  maxStock?: number // Stock deseado
  
  // Económico
  unitCost: number // Costo promedio ponderado
  totalValue: number // currentStock * unitCost
  currency: string
  
  // Proveedor
  preferredSupplier?: string
  supplierCode?: string
  
  // Metadata
  location?: string // Bodega/ubicación física
  status: ItemStatus
  
  createdAt: string
  updatedAt: string
}

/**
 * Movimiento de inventario
 */
export interface InventoryMovement {
  id: string
  companyId: string
  itemId: string
  
  // Tipo de movimiento
  type: MovementType
  subtype?: MovementSubtype
  
  // Cantidades
  quantity: number
  unitCost?: number // Para entradas
  totalCost?: number // quantity * unitCost
  
  // Contexto
  date: string // YYYY-MM-DD
  time: string // HH:mm
  reason: string
  notes?: string
  
  // Trazabilidad
  referenceType?: string // event, treatment, sale
  referenceId?: string // ID del evento/tratamiento
  recordedBy: string // userId
  recordedAt: string
  
  // Stock resultante
  stockBefore: number
  stockAfter: number
  
  createdAt: string
  updatedAt: string
}

/**
 * Alerta de inventario
 */
export interface InventoryAlert {
  id: string
  companyId: string
  itemId: string
  
  type: InventoryAlertType
  severity: AlertSeverity
  
  message: string
  details: string // JSON
  
  // Estado
  acknowledged: boolean
  acknowledgedBy?: string
  acknowledgedAt?: string
  resolved: boolean
  resolvedBy?: string
  resolvedAt?: string
  resolution?: string
  
  createdAt: string
  updatedAt: string
}

/**
 * Snapshot diario de inventario
 */
export interface StockSnapshot {
  id: string
  companyId: string
  date: string // YYYY-MM-DD
  
  // Agregados
  totalValue: number
  totalItems: number
  itemsLowStock: number
  itemsOutOfStock: number
  
  // Por categoría
  categoryBreakdown: Record<string, {
    items: number
    totalValue: number
    avgStock: number
  }>
  
  createdAt: string
}

// ============================================
// Statistics & Analytics
// ============================================

/**
 * Estadísticas de inventario
 */
export interface InventoryStatistics {
  // Totales
  totalItems: number
  totalValue: number
  activeItems: number
  
  // Stock
  itemsLowStock: number
  itemsOutOfStock: number
  itemsOverstock: number
  
  // Alertas
  activeAlerts: number
  criticalAlerts: number
  
  // Movimientos
  movementsLast30Days: number
  entriesLast30Days: number
  exitsLast30Days: number
  
  // Por categoría
  categoryStats: {
    category: ItemCategory
    items: number
    totalValue: number
    percentage: number
  }[]
}

/**
 * Datos de consumo de item
 */
export interface ItemConsumption {
  itemId: string
  itemName: string
  category: ItemCategory
  
  // Consumo
  totalConsumed: number
  avgDailyConsumption: number
  daysWithMovement: number
  
  // Proyección
  daysUntilEmpty: number // A ritmo actual
  suggestedReorderQty: number
  
  // Histórico
  last30DaysConsumption: number
  last7DaysConsumption: number
}

/**
 * Tendencia de stock
 */
export interface StockTrend {
  date: string
  totalValue: number
  totalItems: number
  lowStockItems: number
  outOfStockItems: number
}

/**
 * Movimiento resumido por día
 */
export interface DailyMovementSummary {
  date: string
  entries: number
  exits: number
  adjustments: number
  netChange: number
  endingStock: number
}

// ============================================
// Filters
// ============================================

/**
 * Filtros para items
 */
export interface ItemFilters {
  category?: ItemCategory
  status?: ItemStatus
  search?: string // Buscar por nombre o código
  lowStock?: boolean
  outOfStock?: boolean
}

/**
 * Filtros para movimientos
 */
export interface MovementFilters {
  itemId?: string
  type?: MovementType
  subtype?: MovementSubtype
  startDate?: string
  endDate?: string
  recordedBy?: string
}

/**
 * Filtros para alertas
 */
export interface AlertFilters {
  itemId?: string
  type?: InventoryAlertType
  severity?: AlertSeverity
  acknowledged?: boolean
  resolved?: boolean
}

// ============================================
// Form Data (DTOs)
// ============================================

/**
 * DTO para crear item
 */
export interface CreateInventoryItemDTO {
  name: string
  code?: string
  category: ItemCategory
  subcategory?: string
  unit: MeasurementUnit
  description?: string
  
  // Stock inicial
  initialStock: number
  minStock: number
  maxStock?: number
  
  // Costo inicial
  unitCost: number
  currency?: string
  
  // Proveedor
  preferredSupplier?: string
  supplierCode?: string
  
  location?: string
}

/**
 * DTO para actualizar item
 */
export interface UpdateInventoryItemDTO {
  name?: string
  code?: string
  subcategory?: string
  description?: string
  
  minStock?: number
  maxStock?: number
  
  preferredSupplier?: string
  supplierCode?: string
  
  location?: string
  status?: ItemStatus
}

/**
 * DTO para crear movimiento
 */
export interface CreateMovementDTO {
  itemId: string
  type: MovementType
  subtype?: MovementSubtype
  quantity: number
  unitCost?: number
  date?: string // Default: hoy
  time?: string // Default: ahora
  reason: string
  notes?: string
  referenceType?: string
  referenceId?: string
}

/**
 * DTO para actualizar movimiento
 */
export interface UpdateMovementDTO {
  reason?: string
  notes?: string
}

// ============================================
// UI Component Props
// ============================================

/**
 * Props para ItemCard
 */
export interface ItemCardProps {
  item: InventoryItem
  onClick?: () => void
  showActions?: boolean
  compact?: boolean
}

/**
 * Props para MovementRecordForm
 */
export interface MovementRecordFormProps {
  itemId?: string
  defaultType?: MovementType
  onSuccess?: (movement: InventoryMovement) => void
  onCancel?: () => void
}

/**
 * Props para StockAlert
 */
export interface StockAlertProps {
  alert: InventoryAlert
  item: InventoryItem
  onAcknowledge?: () => void
  onResolve?: (resolution: string) => void
  onDismiss?: () => void
}

/**
 * Props para MovementHistoryCard
 */
export interface MovementHistoryCardProps {
  movement: InventoryMovement
  item: InventoryItem
  showItem?: boolean
  compact?: boolean
}

/**
 * Props para CategoryBadge
 */
export interface CategoryBadgeProps {
  category: ItemCategory
  size?: 'sm' | 'md' | 'lg'
}

/**
 * Props para StockIndicator
 */
export interface StockIndicatorProps {
  current: number
  min: number
  max?: number
  unit: MeasurementUnit
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
}
