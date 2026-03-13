/**
 * Milk Module - Type Definitions
 * 
 * Sistema de tipos para gestión de producción lechera
 */

// ============================================
// Enums
// ============================================

/**
 * Sesión de ordeño
 */
export enum MilkingSession {
  MORNING = 'morning',       // Mañana (04:00-11:00)
  AFTERNOON = 'afternoon',   // Tarde (11:00-17:00)
  NIGHT = 'night',          // Noche (17:00-04:00)
}

/**
 * Estado de lactancia del animal
 */
export enum LactationStatus {
  DRY = 'dry',               // Seca - no está produciendo
  FRESH = 'fresh',           // Recién parida (primeros 7 días)
  LACTATING = 'lactating',   // Lactando normalmente
}

/**
 * Calidad visual de la leche
 */
export enum MilkQuality {
  GOOD = 'good',       // Normal, sin problemas
  REGULAR = 'regular', // Algo diferente pero aceptable
  POOR = 'poor',       // Problemas evidentes
}

/**
 * Tipo de alerta
 */
export enum AlertType {
  PRODUCTION_DROP = 'production_drop',     // Caída de producción
  MASTITIS_SUSPECTED = 'mastitis_suspected', // Sospecha de mastitis
  DRY_DATE_APPROACHING = 'dry_date_approaching', // Próximo a secar
  QUALITY_ISSUE = 'quality_issue',         // Problema de calidad
}

/**
 * Severidad de alerta
 */
export enum AlertSeverity {
  INFO = 'info',       // Informativa
  WARNING = 'warning', // Advertencia
  CRITICAL = 'critical', // Crítica - requiere acción
}

// ============================================
// Core Entities
// ============================================

/**
 * Registro individual de ordeño
 */
export interface MilkRecord {
  id: string
  companyId: string
  
  // Animal
  animalId: string
  
  // Ordeño
  milkingSession: MilkingSession
  eventDate: string // YYYY-MM-DD
  eventTime: string // HH:mm
  
  // Producción
  liters: number
  
  // Calidad (opcional)
  quality?: MilkQuality
  abnormalities?: string[] // 'watery', 'bloody', 'clots', 'mastitis_suspected'
  
  // Metadata
  recordedBy: string
  recordedAt: string
  notes?: string
  
  createdAt: string
  updatedAt: string
}

/**
 * Ciclo de lactancia completo
 */
export interface LactationCycle {
  id: string
  companyId: string
  animalId: string
  
  // Período
  startDate: string // Fecha de parto
  endDate?: string // Fecha de secado (null si está activa)
  status: LactationStatus
  
  // Estadísticas
  totalProduction: number // Total litros producidos
  averageDaily: number // Promedio diario
  peakProduction: number // Pico de producción
  peakDay: number // Día del pico
  daysInMilk: number // Días en lactancia (DIM)
  
  // Proyecciones
  expectedDryDate: string // Fecha esperada de secado
  projectedTotal: number // Proyección total
  
  // Calidad
  averageQuality?: MilkQuality
  mastitis: boolean
  mastitisDate?: string
  
  createdAt: string
  updatedAt: string
}

/**
 * Producción diaria agregada por animal
 */
export interface DailyProduction {
  id: string
  companyId: string
  animalId: string
  
  date: string // YYYY-MM-DD
  
  // Producción por sesión
  morningLiters: number
  afternoonLiters: number
  nightLiters: number
  totalLiters: number
  
  // Sesiones registradas
  sessionsCount: number
  
  // Flags
  hasAbnormalities: boolean
  qualityIssue: boolean
  
  createdAt: string
  updatedAt: string
}

/**
 * Datos de animal en producción lechera
 */
export interface MilkingAnimal {
  animalId: string
  
  // Estado de lactancia
  lactationStatus: LactationStatus
  currentLactationId?: string
  lactationNumber: number // 1, 2, 3...
  
  // Producción actual
  daysInMilk: number
  currentDailyAverage: number // Últimos 7 días
  last30DaysAverage: number
  
  // Histórico
  lifetimeProduction: number
  lifetimeLactations: number
  
  // Alertas
  productionAlert: boolean
  healthConcern: boolean
  
  // Proyecciones
  expectedDryDate?: string
  daysUntilDry?: number
}

/**
 * Meta de producción
 */
export interface ProductionGoal {
  id: string
  companyId: string
  
  // Metas
  dailyTargetTotal: number
  targetPerAnimal: number
  
  // Umbrales
  dropThreshold: number // % (default: 20)
  minAcceptable: number // Litros mínimos
  
  // Económico
  pricePerLiter: number
  currency: string
  
  createdAt: string
  updatedAt: string
}

/**
 * Alerta de producción
 */
export interface ProductionAlert {
  id: string
  companyId: string
  animalId: string
  
  type: AlertType
  severity: AlertSeverity
  
  message: string
  details: string
  
  // Data específica
  currentValue?: number
  previousValue?: number
  threshold?: number
  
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

// ============================================
// Statistics & Analytics
// ============================================

/**
 * Estadísticas de producción
 */
export interface ProductionStatistics {
  // General
  totalProduction: number
  averagePerAnimal: number
  totalAnimals: number
  animalsInMilk: number
  
  // Comparación
  previousPeriodProduction: number
  percentageChange: number
  
  // Distribución
  morningProduction: number
  afternoonProduction: number
  nightProduction: number
  
  // Top performers
  topProducers: Array<{
    animalId: string
    animalIdentifier: string
    totalLiters: number
    averageDaily: number
  }>
  
  // Alertas
  activeAlerts: number
  criticalAlerts: number
}

/**
 * Tendencia de producción
 */
export interface ProductionTrend {
  date: string
  totalLiters: number
  animalsCount: number
  averagePerAnimal: number
}

/**
 * Eficiencia individual
 */
export interface AnimalEfficiency {
  animalId: string
  animalIdentifier: string
  
  currentDailyAverage: number
  last30DaysAverage: number
  lifetimeAverage: number
  
  daysInMilk: number
  lactationNumber: number
  
  peakProduction: number
  currentPercentageOfPeak: number
  
  trend: 'increasing' | 'stable' | 'decreasing'
  
  alerts: number
  healthConcerns: boolean
}

// ============================================
// DTOs (Data Transfer Objects)
// ============================================

/**
 * DTO para crear registro de ordeño
 */
export interface CreateMilkRecordDTO {
  animalId: string
  milkingSession: MilkingSession
  eventDate: string
  eventTime: string
  liters: number
  quality?: MilkQuality
  abnormalities?: string[]
  notes?: string
}

/**
 * DTO para actualizar registro de ordeño
 */
export interface UpdateMilkRecordDTO {
  liters?: number
  quality?: MilkQuality
  abnormalities?: string[]
  notes?: string
}

/**
 * DTO para crear/actualizar meta de producción
 */
export interface ProductionGoalDTO {
  dailyTargetTotal: number
  targetPerAnimal: number
  dropThreshold: number
  minAcceptable: number
  pricePerLiter: number
  currency: string
}

/**
 * Filtros para consultas de registros
 */
export interface MilkRecordFilters {
  animalId?: string
  startDate?: string
  endDate?: string
  milkingSession?: MilkingSession
  quality?: MilkQuality
  hasAbnormalities?: boolean
}

/**
 * Filtros para consultas de producción diaria
 */
export interface DailyProductionFilters {
  animalId?: string
  startDate?: string
  endDate?: string
  minLiters?: number
  maxLiters?: number
  hasAbnormalities?: boolean
  qualityIssue?: boolean
}

/**
 * Filtros para alertas
 */
export interface AlertFilters {
  animalId?: string
  type?: AlertType
  severity?: AlertSeverity
  acknowledged?: boolean
  resolved?: boolean
}

// ============================================
// Form Data
// ============================================

/**
 * Datos del formulario de registro rápido
 */
export interface QuickRecordFormData {
  animalId: string
  liters: number
  notes?: string
}

/**
 * Datos del formulario completo de ordeño
 */
export interface FullRecordFormData {
  animalId: string
  milkingSession: MilkingSession
  eventDate: string
  eventTime: string
  liters: number
  quality?: MilkQuality
  abnormalities: string[]
  notes?: string
}

// ============================================
// UI Types
// ============================================

/**
 * Opción de período para filtros
 */
export type PeriodOption = 'today' | 'week' | 'month' | 'year' | 'custom'

/**
 * Configuración de vista de lista
 */
export interface ListViewConfig {
  sortBy: 'date' | 'liters' | 'animal'
  sortOrder: 'asc' | 'desc'
  groupBy?: 'animal' | 'session' | 'date'
}

// ============================================
// Labels & Constants
// ============================================

export const MILKING_SESSION_LABELS: Record<MilkingSession, string> = {
  [MilkingSession.MORNING]: 'Mañana',
  [MilkingSession.AFTERNOON]: 'Tarde',
  [MilkingSession.NIGHT]: 'Noche',
}

export const LACTATION_STATUS_LABELS: Record<LactationStatus, string> = {
  [LactationStatus.DRY]: 'Seca',
  [LactationStatus.FRESH]: 'Recién Parida',
  [LactationStatus.LACTATING]: 'Lactando',
}

export const MILK_QUALITY_LABELS: Record<MilkQuality, string> = {
  [MilkQuality.GOOD]: 'Buena',
  [MilkQuality.REGULAR]: 'Regular',
  [MilkQuality.POOR]: 'Mala',
}

export const ALERT_TYPE_LABELS: Record<AlertType, string> = {
  [AlertType.PRODUCTION_DROP]: 'Caída de Producción',
  [AlertType.MASTITIS_SUSPECTED]: 'Mastitis Sospechada',
  [AlertType.DRY_DATE_APPROACHING]: 'Próximo a Secar',
  [AlertType.QUALITY_ISSUE]: 'Problema de Calidad',
}

export const ALERT_SEVERITY_LABELS: Record<AlertSeverity, string> = {
  [AlertSeverity.INFO]: 'Información',
  [AlertSeverity.WARNING]: 'Advertencia',
  [AlertSeverity.CRITICAL]: 'Crítico',
}

// Colores para UI
export const LACTATION_STATUS_COLORS: Record<LactationStatus, 'gray' | 'blue' | 'green'> = {
  [LactationStatus.DRY]: 'gray',
  [LactationStatus.FRESH]: 'blue',
  [LactationStatus.LACTATING]: 'green',
}

export const MILK_QUALITY_COLORS: Record<MilkQuality, 'green' | 'amber' | 'red'> = {
  [MilkQuality.GOOD]: 'green',
  [MilkQuality.REGULAR]: 'amber',
  [MilkQuality.POOR]: 'red',
}

export const ALERT_SEVERITY_COLORS: Record<AlertSeverity, 'blue' | 'amber' | 'red'> = {
  [AlertSeverity.INFO]: 'blue',
  [AlertSeverity.WARNING]: 'amber',
  [AlertSeverity.CRITICAL]: 'red',
}

// ============================================
// Business Constants
// ============================================

export const LACTATION_DURATION_DAYS = 305 // Duración típica de lactancia
export const DRY_PERIOD_DAYS = 60 // Período seco recomendado
export const EXPECTED_DRY_DATE_DAYS = 280 // Días post-parto para secar
export const FRESH_PERIOD_DAYS = 7 // Días considerados "recién parida"
export const PEAK_LACTATION_DAY = 70 // Día típico del pico de producción

export const MIN_LITERS_PER_SESSION = 0.1
export const MAX_LITERS_PER_SESSION = 50
export const DEFAULT_DROP_THRESHOLD = 20 // Porcentaje

export const ABNORMALITY_FLAGS = [
  'watery',
  'bloody',
  'clots',
  'yellowish',
  'mastitis_suspected',
] as const

export type AbnormalityFlag = typeof ABNORMALITY_FLAGS[number]

export const ABNORMALITY_LABELS: Record<AbnormalityFlag, string> = {
  watery: 'Aguada',
  bloody: 'Con Sangre',
  clots: 'Con Grumos',
  yellowish: 'Amarillenta',
  mastitis_suspected: 'Mastitis Sospechada',
}
