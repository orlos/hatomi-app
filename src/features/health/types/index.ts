/**
 * Health Module - Types & Interfaces
 * 
 * Tipos completos para el módulo de sanidad
 */

// ============================================
// Enums
// ============================================

export enum HealthEventType {
  VACCINATION = 'vaccination',
  DEWORMING = 'deworming',
  TREATMENT = 'treatment',
  DIAGNOSIS = 'diagnosis',
  OTHER = 'other',
}

export enum HealthCategory {
  PREVENTIVE = 'preventive',
  CURATIVE = 'curative',
  DIAGNOSTIC = 'diagnostic',
}

export enum ApplicationRoute {
  INJECTABLE_IM = 'injectable_im',           // Intramuscular
  INJECTABLE_SC = 'injectable_sc',           // Subcutánea
  INJECTABLE_IV = 'injectable_iv',           // Intravenosa
  ORAL = 'oral',
  TOPICAL = 'topical',
  POUR_ON = 'pour_on',                       // Pour-on (dorsal)
  INTRANASAL = 'intranasal',
  INTRAMAMMARY = 'intramammary',             // Intramamaria
  OTHER = 'other',
}

export enum Severity {
  MILD = 'mild',
  MODERATE = 'moderate',
  SEVERE = 'severe',
  CRITICAL = 'critical',
}

export enum HealthEventStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export enum ScheduledEventStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  OVERDUE = 'overdue',
  CANCELLED = 'cancelled',
}

export enum ProductType {
  VACCINE = 'vaccine',
  ANTIBIOTIC = 'antibiotic',
  ANTIPARASITIC = 'antiparasitic',
  ANTI_INFLAMMATORY = 'anti_inflammatory',
  VITAMIN = 'vitamin',
  MINERAL = 'mineral',
  HORMONE = 'hormone',
  ANESTHETIC = 'anesthetic',
  OTHER = 'other',
}

// ============================================
// Main Entities
// ============================================

export interface HealthEvent {
  // Identificación
  id: string
  companyId: string
  animalId: string
  animalIdentifier: string
  animalName?: string

  // Tipo de Evento
  type: HealthEventType
  category: HealthCategory

  // Detalles del Evento
  eventDate: string // ISO date
  title: string
  description?: string

  // Producto/Medicamento
  productId?: string
  productName?: string
  dosage?: string
  applicationRoute?: ApplicationRoute
  batchNumber?: string

  // Diagnóstico/Enfermedad
  diagnosis?: string
  severity?: Severity

  // Período de Retiro
  withdrawalPeriod?: number // En días
  withdrawalEndDate?: string // ISO date

  // Personal Responsable
  appliedBy: string
  appliedByName?: string
  veterinarianName?: string
  veterinarianLicense?: string

  // Seguimiento
  status: HealthEventStatus
  nextDoseDate?: string // ISO date
  followUpRequired: boolean
  followUpDate?: string // ISO date

  // Costos
  cost?: number
  currency?: string

  // Resultados (para diagnósticos)
  labResults?: string
  labResultsFile?: string // S3 URL

  // Metadata
  notes?: string
  attachments?: string[] // S3 URLs
  createdAt: string
  updatedAt: string
  createdBy: string
}

export interface MedicalProduct {
  id: string
  companyId: string

  // Información Básica
  name: string
  activeIngredient?: string
  type: ProductType
  manufacturer?: string

  // Aplicación
  defaultDosage?: string
  applicationRoute?: ApplicationRoute

  // Período de Retiro
  withdrawalPeriodMeat?: number // Días
  withdrawalPeriodMilk?: number // Días

  // Inventario (básico)
  currentStock?: number
  unit?: string // ml, tabletas, dosis
  lowStockThreshold?: number

  // Metadata
  isActive: boolean
  notes?: string
  createdAt: string
  updatedAt: string
}

export interface HealthProtocol {
  id: string
  companyId: string

  // Información
  name: string
  description?: string
  category: HealthCategory

  // Programa de Eventos
  events: ProtocolEvent[]

  // Aplicabilidad
  targetSpecies?: string[] // bovine, ovine, etc.
  targetAge?: {
    min?: number // Mínimo en meses
    max?: number // Máximo en meses
  }

  // Frecuencia
  frequency?: string // "Cada 6 meses", "Anual"

  // Metadata
  isActive: boolean
  createdAt: string
  updatedAt: string
  createdBy: string
}

export interface ProtocolEvent {
  order?: number
  dayOffset: number // Días desde el inicio (0 = día 1)
  type: HealthEventType
  title: string
  description?: string
  productId?: string
  dosage?: string
  notes?: string
}

export interface ScheduledEvent {
  id: string
  companyId: string

  // Relaciones
  animalId: string
  animalIdentifier: string
  animalName?: string
  healthEventId?: string // Si es continuación
  protocolId?: string // Si viene de protocolo

  // Evento
  type: HealthEventType
  title: string
  description?: string
  productId?: string
  productName?: string

  // Programación
  scheduledDate: string // ISO date
  dueDate: string // ISO date (scheduledDate + 7 días)

  // Estado
  status: ScheduledEventStatus
  completedAt?: string
  completedHealthEventId?: string

  // Metadata
  notes?: string
  createdAt: string
  updatedAt: string
  createdBy: string
}

// ============================================
// DTOs (Data Transfer Objects)
// ============================================

export interface CreateHealthEventDTO {
  animalId: string
  type: HealthEventType
  category: HealthCategory
  eventDate: string
  title: string
  description?: string

  // Producto
  productId?: string
  dosage?: string
  applicationRoute?: ApplicationRoute
  batchNumber?: string

  // Diagnóstico
  diagnosis?: string
  severity?: Severity

  // Personal
  veterinarianName?: string
  veterinarianLicense?: string

  // Seguimiento
  nextDoseDate?: string
  followUpRequired?: boolean
  followUpDate?: string

  // Costos
  cost?: number
  currency?: string

  // Resultados
  labResults?: string
  labResultsFile?: string

  // Metadata
  notes?: string
  attachments?: string[]
}

export interface UpdateHealthEventDTO {
  title?: string
  description?: string
  diagnosis?: string
  severity?: Severity
  followUpDate?: string
  labResults?: string
  labResultsFile?: string
  notes?: string
  status?: HealthEventStatus
}

export interface CreateMedicalProductDTO {
  name: string
  activeIngredient?: string
  type: ProductType
  manufacturer?: string
  defaultDosage?: string
  applicationRoute?: ApplicationRoute
  withdrawalPeriodMeat?: number
  withdrawalPeriodMilk?: number
  currentStock?: number
  unit?: string
  lowStockThreshold?: number
  notes?: string
}

export interface UpdateMedicalProductDTO {
  name?: string
  activeIngredient?: string
  type?: ProductType
  manufacturer?: string
  defaultDosage?: string
  applicationRoute?: ApplicationRoute
  withdrawalPeriodMeat?: number
  withdrawalPeriodMilk?: number
  currentStock?: number
  unit?: string
  lowStockThreshold?: number
  notes?: string
  isActive?: boolean
}

export interface CreateHealthProtocolDTO {
  name: string
  description?: string
  category: HealthCategory
  events: ProtocolEvent[]
  targetSpecies?: string[]
  targetAge?: {
    min?: number
    max?: number
  }
  frequency?: string
}

export interface ApplyProtocolDTO {
  protocolId: string
  animalIds: string[]
  startDate: string
}

export interface CompleteScheduledEventDTO {
  eventDate?: string // Si no se especifica, usa la fecha actual actualDosage?: string
  category: HealthCategory
  actualDate?: string
  dosage?: string
  applicationRoute?: ApplicationRoute
  batchNumber?: string
  diagnosis?: string
  severity?: Severity
  veterinarianName?: string
  veterinarianLicense?: string
  nextDoseDate?: string
  followUpRequired?: boolean
  followUpDate?: string
  cost?: number
  currency?: string
  notes?: string
  attachments?: string[]
}

export interface CreateScheduledEventDTO {
  animalId: string
  healthEventId?: string
  protocolId?: string
  type: HealthEventType
  title: string
  description?: string
  productId?: string
  productName?: string
  scheduledDate: string
}

export interface RescheduleEventDTO {
  newScheduledDate: string
  reason: string
}

export interface UpdateHealthProtocolDTO {
  name?: string
  description?: string
  category?: HealthCategory
  events?: ProtocolEvent[]
  targetSpecies?: string[]
  targetAge?: {
    min?: number
    max?: number
  }
  frequency?: string
  isActive?: boolean
}

// ============================================
// Filters & Queries
// ============================================

export interface HealthEventFilters {
  animalId?: string
  type?: HealthEventType
  category?: HealthCategory
  startDate?: string // ISO date
  endDate?: string // ISO date
  productId?: string
  status?: HealthEventStatus
  hasWithdrawal?: boolean
  search?: string // Buscar en title, diagnosis, notes
}

export interface ScheduledEventFilters {
  status?: ScheduledEventStatus
  type?: HealthEventType
  startDate?: string
  endDate?: string
  animalId?: string
  overdueOnly?: boolean
  search?: string
}

export interface MedicalProductFilters {
  type?: ProductType
  isActive?: boolean
  lowStock?: boolean
  search?: string
}

export interface HealthProtocolFilters {
  category?: HealthCategory
  isActive?: boolean
  search?: string
}

// ============================================
// Statistics & Reports
// ============================================

export interface HealthStatistics {
  totalEvents: number
  eventsToday: number
  eventsThisWeek: number
  eventsThisMonth: number

  eventsByType: Record<HealthEventType, number>
  eventsByCategory: Record<HealthCategory, number>

  scheduledEventsUpcoming: number
  scheduledEventsOverdue: number

  animalsInWithdrawal: number
  animalsWithdrawalValue?: number // Pérdida estimada

  topDiagnoses: Array<{
    diagnosis: string
    count: number
  }>

  topProducts: Array<{
    productId: string
    productName: string
    usageCount: number
  }>

  totalCost: number
  avgCostPerEvent: number
}

export interface AnimalHealthSummary {
  animalId: string
  animalIdentifier: string
  animalName?: string

  totalEvents: number
  lastEventDate?: string
  nextScheduledEvent?: ScheduledEvent

  inWithdrawal: boolean
  withdrawalEndDate?: string
  withdrawalDaysRemaining?: number

  recentDiagnoses: string[]
  upcomingEvents: number
}

export interface WithdrawalInfo {
  animalId: string
  animalIdentifier: string
  animalName?: string

  healthEventId: string
  eventType: HealthEventType
  eventTitle: string
  productName?: string

  withdrawalReason: string
  withdrawalStartDate: string
  withdrawalEndDate: string
  daysRemaining: number
  percentComplete: number
}

// ============================================
// UI Support Types
// ============================================

export interface HealthEventCardProps {
  event: HealthEvent
  onClick?: (event: HealthEvent) => void
  onEdit?: (event: HealthEvent) => void
  onDelete?: (event: HealthEvent) => void
  showAnimalInfo?: boolean
  compact?: boolean
}

export interface ScheduledEventCardProps {
  event: ScheduledEvent
  onComplete?: (event: ScheduledEvent) => void
  onReschedule?: (event: ScheduledEvent) => void
  onCancel?: (event: ScheduledEvent) => void
  onViewDetails?: (event: ScheduledEvent) => void
}

export interface HealthTimelineProps {
  events: HealthEvent[]
  animalId?: string
  limit?: number
  onLoadMore?: () => void
}

// ============================================
// Constants & Labels
// ============================================

export const HEALTH_EVENT_TYPE_LABELS: Record<HealthEventType, string> = {
  [HealthEventType.VACCINATION]: 'Vacunación',
  [HealthEventType.DEWORMING]: 'Desparasitación',
  [HealthEventType.TREATMENT]: 'Tratamiento',
  [HealthEventType.DIAGNOSIS]: 'Diagnóstico',
  [HealthEventType.OTHER]: 'Otro Evento',
}

export const HEALTH_EVENT_TYPE_ICONS: Record<HealthEventType, string> = {
  [HealthEventType.VACCINATION]: '💉',
  [HealthEventType.DEWORMING]: '🪱',
  [HealthEventType.TREATMENT]: '💊',
  [HealthEventType.DIAGNOSIS]: '🩺',
  [HealthEventType.OTHER]: '📋',
}

export const HEALTH_CATEGORY_LABELS: Record<HealthCategory, string> = {
  [HealthCategory.PREVENTIVE]: 'Preventivo',
  [HealthCategory.CURATIVE]: 'Curativo',
  [HealthCategory.DIAGNOSTIC]: 'Diagnóstico',
}

export const APPLICATION_ROUTE_LABELS: Record<ApplicationRoute, string> = {
  [ApplicationRoute.INJECTABLE_IM]: 'Inyectable Intramuscular',
  [ApplicationRoute.INJECTABLE_SC]: 'Inyectable Subcutánea',
  [ApplicationRoute.INJECTABLE_IV]: 'Inyectable Intravenosa',
  [ApplicationRoute.ORAL]: 'Oral',
  [ApplicationRoute.TOPICAL]: 'Tópico',
  [ApplicationRoute.POUR_ON]: 'Pour-On (Dorsal)',
  [ApplicationRoute.INTRANASAL]: 'Intranasal',
  [ApplicationRoute.INTRAMAMMARY]: 'Intramamaria',
  [ApplicationRoute.OTHER]: 'Otra',
}

export const SEVERITY_LABELS: Record<Severity, string> = {
  [Severity.MILD]: 'Leve',
  [Severity.MODERATE]: 'Moderada',
  [Severity.SEVERE]: 'Severa',
  [Severity.CRITICAL]: 'Crítica',
}

export const SEVERITY_COLORS: Record<Severity, string> = {
  [Severity.MILD]: 'text-green-600 bg-green-100',
  [Severity.MODERATE]: 'text-amber-600 bg-amber-100',
  [Severity.SEVERE]: 'text-orange-600 bg-orange-100',
  [Severity.CRITICAL]: 'text-red-600 bg-red-100',
}

export const PRODUCT_TYPE_LABELS: Record<ProductType, string> = {
  [ProductType.VACCINE]: 'Vacuna',
  [ProductType.ANTIBIOTIC]: 'Antibiótico',
  [ProductType.ANTIPARASITIC]: 'Antiparasitario',
  [ProductType.ANTI_INFLAMMATORY]: 'Antiinflamatorio',
  [ProductType.VITAMIN]: 'Vitamina',
  [ProductType.MINERAL]: 'Mineral',
  [ProductType.HORMONE]: 'Hormona',
  [ProductType.ANESTHETIC]: 'Anestésico',
  [ProductType.OTHER]: 'Otro',
}

export const SCHEDULED_EVENT_STATUS_LABELS: Record<
  ScheduledEventStatus,
  string
> = {
  [ScheduledEventStatus.PENDING]: 'Pendiente',
  [ScheduledEventStatus.COMPLETED]: 'Completado',
  [ScheduledEventStatus.OVERDUE]: 'Vencido',
  [ScheduledEventStatus.CANCELLED]: 'Cancelado',
}

export const HEALTH_EVENT_TYPE_COLORS: Record<HealthEventType, string> = {
  [HealthEventType.VACCINATION]: 'border-purple-500 bg-purple-50',
  [HealthEventType.DEWORMING]: 'border-amber-500 bg-amber-50',
  [HealthEventType.TREATMENT]: 'border-red-500 bg-red-50',
  [HealthEventType.DIAGNOSIS]: 'border-blue-500 bg-blue-50',
  [HealthEventType.OTHER]: 'border-gray-500 bg-gray-50',
}
