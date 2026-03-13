/**
 * Alerts Module - Types
 * 
 * Sistema centralizado de alertas para toda la plataforma
 */

// ============================================
// Enums
// ============================================

/**
 * Categoría de la alerta
 */
export enum AlertCategory {
  SANITARY = 'sanitary',
  REPRODUCTIVE = 'reproductive',
  PRODUCTION = 'production',
  INVENTORY = 'inventory',
  OPERATIONAL = 'operational',
  FINANCIAL = 'financial',
}

/**
 * Tipo específico de alerta
 */
export enum AlertType {
  // Sanitary
  VACCINATION_OVERDUE = 'vaccination_overdue',
  VACCINATION_DUE_SOON = 'vaccination_due_soon',
  TREATMENT_ACTIVE = 'treatment_active',
  WITHDRAWAL_PERIOD_ACTIVE = 'withdrawal_period_active',
  DEWORMING_OVERDUE = 'deworming_overdue',
  
  // Reproductive
  CALVING_IMMINENT = 'calving_imminent',        // ≤7 días
  CALVING_SOON = 'calving_soon',                // 8-30 días
  CALVING_OVERDUE = 'calving_overdue',
  DIAGNOSIS_PENDING = 'diagnosis_pending',      // >45 días sin diagnóstico
  HIGH_DAYS_OPEN = 'high_days_open',            // >120 días abierta
  HEAT_DETECTED = 'heat_detected',
  
  // Production (Milk)
  PRODUCTION_DROP = 'production_drop',
  MASTITIS_SUSPECTED = 'mastitis_suspected',
  DRY_DATE_APPROACHING = 'dry_date_approaching',
  QUALITY_ISSUE = 'quality_issue',
  
  // Inventory
  LOW_STOCK = 'low_stock',
  OUT_OF_STOCK = 'out_of_stock',
  EXPIRING_SOON = 'expiring_soon',
  EXPIRED = 'expired',
  OVERSTOCK = 'overstock',
  NEGATIVE_STOCK = 'negative_stock',
  
  // Operational
  TASK_OVERDUE = 'task_overdue',
  DOCUMENT_EXPIRING = 'document_expiring',
  MAINTENANCE_DUE = 'maintenance_due',
  
  // Financial
  HIGH_COST_VARIANCE = 'high_cost_variance',
  LOW_EFFICIENCY = 'low_efficiency',
}

/**
 * Severidad de la alerta
 */
export enum AlertSeverity {
  URGENT = 'urgent',      // Requiere acción INMEDIATA (hoy)
  CRITICAL = 'critical',  // Requiere acción en 24-48h
  WARNING = 'warning',    // Requiere atención en días/semana
  INFO = 'info',          // Informativo, no requiere acción
}

/**
 * Estado de la alerta
 */
export enum AlertStatus {
  ACTIVE = 'active',
  ACKNOWLEDGED = 'acknowledged',
  RESOLVED = 'resolved',
  DISMISSED = 'dismissed',
  EXPIRED = 'expired',
}

/**
 * Tipo de entidad relacionada
 */
export enum RelatedEntityType {
  ANIMAL = 'animal',
  FARM = 'farm',
  PASTURE = 'pasture',
  TASK = 'task',
  INVENTORY_ITEM = 'inventory_item',
  LACTATION_CYCLE = 'lactation_cycle',
  REPRODUCTIVE_EVENT = 'reproductive_event',
}

// ============================================
// Labels
// ============================================

export const ALERT_CATEGORY_LABELS: Record<AlertCategory, string> = {
  [AlertCategory.SANITARY]: 'Sanitaria',
  [AlertCategory.REPRODUCTIVE]: 'Reproductiva',
  [AlertCategory.PRODUCTION]: 'Producción',
  [AlertCategory.INVENTORY]: 'Inventario',
  [AlertCategory.OPERATIONAL]: 'Operativa',
  [AlertCategory.FINANCIAL]: 'Financiera',
}

export const ALERT_TYPE_LABELS: Record<AlertType, string> = {
  // Sanitary
  [AlertType.VACCINATION_OVERDUE]: 'Vacunación Vencida',
  [AlertType.VACCINATION_DUE_SOON]: 'Vacunación Próxima',
  [AlertType.TREATMENT_ACTIVE]: 'Tratamiento Activo',
  [AlertType.WITHDRAWAL_PERIOD_ACTIVE]: 'Tiempo de Retiro Activo',
  [AlertType.DEWORMING_OVERDUE]: 'Desparasitación Vencida',
  
  // Reproductive
  [AlertType.CALVING_IMMINENT]: 'Parto Inminente',
  [AlertType.CALVING_SOON]: 'Parto Próximo',
  [AlertType.CALVING_OVERDUE]: 'Parto Atrasado',
  [AlertType.DIAGNOSIS_PENDING]: 'Diagnóstico Pendiente',
  [AlertType.HIGH_DAYS_OPEN]: 'Días Abiertos Altos',
  [AlertType.HEAT_DETECTED]: 'Celo Detectado',
  
  // Production
  [AlertType.PRODUCTION_DROP]: 'Caída de Producción',
  [AlertType.MASTITIS_SUSPECTED]: 'Mastitis Sospechada',
  [AlertType.DRY_DATE_APPROACHING]: 'Secado Próximo',
  [AlertType.QUALITY_ISSUE]: 'Problema de Calidad',
  
  // Inventory
  [AlertType.LOW_STOCK]: 'Stock Bajo',
  [AlertType.OUT_OF_STOCK]: 'Sin Stock',
  [AlertType.EXPIRING_SOON]: 'Próximo a Vencer',
  [AlertType.EXPIRED]: 'Vencido',
  [AlertType.OVERSTOCK]: 'Sobrestockeado',
  [AlertType.NEGATIVE_STOCK]: 'Stock Negativo',
  
  // Operational
  [AlertType.TASK_OVERDUE]: 'Tarea Vencida',
  [AlertType.DOCUMENT_EXPIRING]: 'Documento por Vencer',
  [AlertType.MAINTENANCE_DUE]: 'Mantenimiento Pendiente',
  
  // Financial
  [AlertType.HIGH_COST_VARIANCE]: 'Variación de Costo Alta',
  [AlertType.LOW_EFFICIENCY]: 'Eficiencia Baja',
}

export const ALERT_SEVERITY_LABELS: Record<AlertSeverity, string> = {
  [AlertSeverity.URGENT]: 'Urgente',
  [AlertSeverity.CRITICAL]: 'Crítico',
  [AlertSeverity.WARNING]: 'Advertencia',
  [AlertSeverity.INFO]: 'Información',
}

export const ALERT_STATUS_LABELS: Record<AlertStatus, string> = {
  [AlertStatus.ACTIVE]: 'Activa',
  [AlertStatus.ACKNOWLEDGED]: 'Vista',
  [AlertStatus.RESOLVED]: 'Resuelta',
  [AlertStatus.DISMISSED]: 'Ignorada',
  [AlertStatus.EXPIRED]: 'Expirada',
}

// ============================================
// Constants
// ============================================

export const URGENCY_SCORE_THRESHOLDS = {
  URGENT: 80,
  CRITICAL: 60,
  WARNING: 30,
  INFO: 0,
}

export const DEFAULT_ALERT_EXPIRATION_DAYS = 30

// ============================================
// Core Entities
// ============================================

/**
 * Alerta del sistema
 */
export interface Alert {
  // Identifiers
  id: string
  companyId: string
  
  // Alert Type
  type: AlertType
  category: AlertCategory
  severity: AlertSeverity
  
  // Content
  title: string
  message: string
  actionSuggested?: string
  
  // Context - Related Entity
  relatedEntityType?: RelatedEntityType
  relatedEntityId?: string
  relatedEntityName?: string    // Desnormalizado para display
  
  // Multiple entities (alertas grupales)
  affectedEntityIds?: string[]
  affectedCount?: number
  
  // Timing
  triggeredAt: string           // Cuándo se generó
  dueDate?: string              // Fecha límite para actuar
  expiresAt?: string            // Cuándo deja de ser relevante
  
  // Status Workflow
  status: AlertStatus
  
  acknowledgedBy?: string
  acknowledgedAt?: string
  
  resolvedBy?: string
  resolvedAt?: string
  resolution?: string
  
  dismissedBy?: string
  dismissedAt?: string
  dismissalReason?: string
  
  // Urgency Score (calculado)
  urgencyScore: number          // 0-100
  
  // Recurrence
  isRecurring?: boolean
  parentAlertId?: string
  occurrenceNumber?: number
  
  // Data específica del tipo (flexible)
  metadata?: Record<string, any>
  
  // Metadata
  createdAt: string
  updatedAt: string
  createdBy?: string
}

/**
 * Estadísticas de alertas
 */
export interface AlertStats {
  total: number
  byStatus: Record<AlertStatus, number>
  bySeverity: Record<AlertSeverity, number>
  byCategory: Record<AlertCategory, number>
  averageResolutionTimeHours?: number
  dismissalRate?: number        // % de alertas ignoradas
}

/**
 * Filtros para búsqueda de alertas
 */
export interface AlertFilters {
  status?: AlertStatus | AlertStatus[]
  severity?: AlertSeverity | AlertSeverity[]
  category?: AlertCategory | AlertCategory[]
  type?: AlertType | AlertType[]
  relatedEntityType?: RelatedEntityType
  relatedEntityId?: string
  search?: string
  fromDate?: string
  toDate?: string
}

/**
 * DTO para crear alerta
 */
export interface CreateAlertDTO {
  type: AlertType
  category: AlertCategory
  severity: AlertSeverity
  title: string
  message: string
  actionSuggested?: string
  relatedEntityType?: RelatedEntityType
  relatedEntityId?: string
  relatedEntityName?: string
  affectedEntityIds?: string[]
  affectedCount?: number
  dueDate?: string
  expiresAt?: string
  isRecurring?: boolean
  parentAlertId?: string
  metadata?: Record<string, any>
}

/**
 * DTO para actualizar alerta
 */
export interface UpdateAlertDTO {
  title?: string
  message?: string
  severity?: AlertSeverity
  dueDate?: string
  expiresAt?: string
  metadata?: Record<string, any>
}

/**
 * DTO para resolver alerta
 */
export interface ResolveAlertDTO {
  resolution: string
  createRelatedEvent?: boolean  // Si se debe crear evento automáticamente
  eventData?: Record<string, any>
}

/**
 * DTO para ignorar alerta
 */
export interface DismissAlertDTO {
  dismissalReason: string
}

/**
 * Configuración de generación de alertas
 */
export interface AlertGenerationConfig {
  type: AlertType
  enabled: boolean
  severityOverride?: AlertSeverity
  thresholds?: Record<string, number>
  notificationChannels?: ('in_app' | 'push' | 'email' | 'sms')[]
}
