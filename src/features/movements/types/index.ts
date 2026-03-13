/**
 * Movement Module Types
 * 
 * Tipos para el módulo de gestión de movimientos de animales
 * entre ubicaciones (fincas, potreros, hatos).
 */

// ============================================
// ENUMS
// ============================================

/**
 * Tipos de movimiento
 */
export enum MovementType {
  /** Movimiento entre potreros de la misma finca */
  PASTURE = 'pasture',
  /** Movimiento entre fincas diferentes */
  FARM = 'farm',
  /** Entrada a un hato específico */
  HERD_IN = 'herd_in',
  /** Salida de un hato específico */
  HERD_OUT = 'herd_out',
}

/**
 * Estados del movimiento
 */
export enum MovementStatus {
  /** Movimiento completado exitosamente */
  COMPLETED = 'completed',
  /** Movimiento revertido/deshecho */
  REVERSED = 'reversed',
}

/**
 * Propósito del hato
 */
export enum HerdPurpose {
  /** Hato de reproducción/cría */
  BREEDING = 'breeding',
  /** Hato de engorde */
  FATTENING = 'fattening',
  /** Hato lechero */
  DAIRY = 'dairy',
  /** Hato de reemplazo */
  REPLACEMENT = 'replacement',
  /** Otro propósito */
  OTHER = 'other',
}

/**
 * Estado del potrero
 */
export enum PastureStatus {
  /** Disponible para uso */
  AVAILABLE = 'available',
  /** En descanso/recuperación */
  RESTING = 'resting',
  /** En mantenimiento */
  MAINTENANCE = 'maintenance',
}

/**
 * Motivos comunes de movimiento
 */
export enum MovementReason {
  /** Rotación programada de potrero */
  ROTATION = 'rotation',
  /** Venta del animal */
  SALE = 'sale',
  /** Tratamiento veterinario */
  VETERINARY = 'veterinary',
  /** Separación por edad/sexo */
  SEPARATION = 'separation',
  /** Reproducción */
  BREEDING = 'breeding',
  /** Cuarentena */
  QUARANTINE = 'quarantine',
  /** Otro motivo */
  OTHER = 'other',
}

// ============================================
// INTERFACES - MOVEMENT
// ============================================

/**
 * Ubicación (origen o destino)
 */
export interface Location {
  farmId: string
  farmName?: string
  pastureId?: string
  pastureName?: string
  herdId?: string
  herdName?: string
}

/**
 * Coordenadas GPS (opcional)
 */
export interface GPSCoordinates {
  lat: number
  lng: number
}

/**
 * Registro de movimiento (entidad principal)
 */
export interface Movement {
  // Identificación
  id: string
  companyId: string
  type: MovementType

  // Animales involucrados
  animalIds: string[]
  animalCount: number

  // Origen
  originFarmId: string
  originFarmName?: string
  originPastureId?: string
  originPastureName?: string
  originHerdId?: string
  originHerdName?: string
  originGPS?: GPSCoordinates

  // Destino
  destinationFarmId: string
  destinationFarmName?: string
  destinationPastureId?: string
  destinationPastureName?: string
  destinationHerdId?: string
  destinationHerdName?: string
  destinationGPS?: GPSCoordinates

  // Metadata
  executedAt: string // ISO timestamp
  executedBy: string // userId
  executedByName?: string
  reason?: MovementReason | string
  notes?: string

  // Estado
  status: MovementStatus

  // Reversión (si aplica)
  reversedAt?: string
  reversedBy?: string
  reversedByName?: string
  reversedReason?: string
  originalMovementId?: string // Si este es un movimiento de reversión

  // Auditoría
  createdAt: string
  updatedAt?: string
}

/**
 * DTO para crear movimiento
 */
export interface CreateMovementDTO {
  type: MovementType
  animalIds: string[]

  // Origen (debe coincidir con ubicación actual)
  originFarmId: string
  originPastureId?: string
  originHerdId?: string

  // Destino
  destinationFarmId: string
  destinationPastureId?: string
  destinationHerdId?: string

  // Opcional
  executedAt?: string // Default: now()
  reason?: MovementReason | string
  notes?: string
  originGPS?: GPSCoordinates
  destinationGPS?: GPSCoordinates
}

/**
 * DTO para actualizar movimiento
 */
export interface UpdateMovementDTO {
  reason?: MovementReason | string
  notes?: string
  executedAt?: string // Solo dentro de 24h
}

/**
 * DTO para reversar movimiento
 */
export interface ReverseMovementDTO {
  reversedReason: string // Obligatorio
}

// ============================================
// INTERFACES - PASTURE
// ============================================

/**
 * Potrero (nueva entidad)
 */
export interface Pasture {
  id: string
  companyId: string
  farmId: string
  farmName?: string

  // Información básica
  name: string
  code?: string // Código corto (ej: "P1", "LOT-A")

  // Capacidad
  capacity: number // Número máximo de animales
  currentLoad: number // Animales actuales (calculado)
  area?: number // Hectáreas (opcional)

  // Estado
  status: PastureStatus
  lastRotationDate?: string
  restingSince?: string // Fecha desde que está en descanso

  // Metadata
  description?: string
  notes?: string

  // Auditoría
  createdAt: string
  updatedAt?: string
}

/**
 * DTO para crear potrero
 */
export interface CreatePastureDTO {
  farmId: string
  name: string
  code?: string
  capacity: number
  area?: number
  status?: PastureStatus
  description?: string
  notes?: string
}

/**
 * DTO para actualizar potrero
 */
export interface UpdatePastureDTO {
  name?: string
  code?: string
  capacity?: number
  area?: number
  status?: PastureStatus
  description?: string
  notes?: string
}

// ============================================
// INTERFACES - HERD
// ============================================

/**
 * Hato/Grupo de animales (nueva entidad)
 */
export interface Herd {
  id: string
  companyId: string
  farmId?: string // Puede estar en múltiples fincas

  // Información básica
  name: string
  code?: string
  purpose: HerdPurpose

  // Estadísticas (calculadas)
  animalCount: number
  averageAge?: number
  averageWeight?: number

  // Metadata
  description?: string
  notes?: string

  // Auditoría
  createdAt: string
  updatedAt?: string
}

/**
 * DTO para crear hato
 */
export interface CreateHerdDTO {
  name: string
  code?: string
  purpose: HerdPurpose
  farmId?: string
  description?: string
  notes?: string
}

/**
 * DTO para actualizar hato
 */
export interface UpdateHerdDTO {
  name?: string
  code?: string
  purpose?: HerdPurpose
  farmId?: string
  description?: string
  notes?: string
}

// ============================================
// FILTROS Y BÚSQUEDAS
// ============================================

/**
 * Filtros para búsqueda de movimientos
 */
export interface MovementFilters {
  // Filtros básicos
  type?: MovementType | MovementType[]
  status?: MovementStatus
  animalId?: string // Movimientos de un animal específico

  // Ubicaciones
  originFarmId?: string
  originPastureId?: string
  destinationFarmId?: string
  destinationPastureId?: string

  // Fechas
  fromDate?: string // ISO string
  toDate?: string // ISO string

  // Búsqueda
  search?: string // Buscar en notas, motivos, etc

  // Paginación
  limit?: number
  offset?: number
}

/**
 * Filtros para búsqueda de potreros
 */
export interface PastureFilters {
  farmId?: string
  status?: PastureStatus | PastureStatus[]
  search?: string
  minCapacity?: number
  maxCapacity?: number
  hasAvailableSpace?: boolean // currentLoad < capacity
}

/**
 * Filtros para búsqueda de hatos
 */
export interface HerdFilters {
  farmId?: string
  purpose?: HerdPurpose | HerdPurpose[]
  search?: string
}

// ============================================
// ESTADÍSTICAS
// ============================================

/**
 * Estadísticas de movimientos
 */
export interface MovementStats {
  totalMovements: number
  movementsToday: number
  movementsThisWeek: number
  movementsThisMonth: number
  animalsMoved: number
  mostActiveOrigin?: { farmId: string; farmName: string; count: number }
  mostActiveDestination?: { farmId: string; farmName: string; count: number }
  byType: Record<MovementType, number>
  byReason: Record<string, number>
}

/**
 * Estado de capacidad de un potrero
 */
export interface PastureCapacityStatus {
  pastureId: string
  pastureName: string
  currentLoad: number
  capacity: number
  percentage: number
  level: 'ok' | 'warning' | 'critical' | 'full'
  availableSpace: number
}

/**
 * Estado general de ubicaciones de una finca
 */
export interface LocationStatus {
  farmId: string
  farmName: string
  totalAnimals: number
  totalPastures: number
  pasturesInUse: number
  pasturesResting: number
  averageCapacity: number
  pastures: PastureCapacityStatus[]
}

// ============================================
// VALIDACIONES
// ============================================

/**
 * Resultado de validación de movimiento
 */
export interface MovementValidation {
  valid: boolean
  errors: string[]
  warnings: string[]
}

/**
 * Opciones de validación
 */
export interface ValidationOptions {
  allowOverCapacity?: boolean // Permitir exceder capacidad
  checkOriginMatch?: boolean // Verificar que origen coincida con ubicación actual
  allowFutureDate?: boolean // Permitir fechas futuras
}

// ============================================
// CONSTANTES
// ============================================

/**
 * Labels para tipos de movimiento
 */
export const MOVEMENT_TYPE_LABELS: Record<MovementType, string> = {
  [MovementType.PASTURE]: 'Entre Potreros',
  [MovementType.FARM]: 'Entre Fincas',
  [MovementType.HERD_IN]: 'Entrada a Hato',
  [MovementType.HERD_OUT]: 'Salida de Hato',
}

/**
 * Labels para estados de movimiento
 */
export const MOVEMENT_STATUS_LABELS: Record<MovementStatus, string> = {
  [MovementStatus.COMPLETED]: 'Completado',
  [MovementStatus.REVERSED]: 'Revertido',
}

/**
 * Labels para propósitos de hato
 */
export const HERD_PURPOSE_LABELS: Record<HerdPurpose, string> = {
  [HerdPurpose.BREEDING]: 'Reproducción',
  [HerdPurpose.FATTENING]: 'Engorde',
  [HerdPurpose.DAIRY]: 'Lechería',
  [HerdPurpose.REPLACEMENT]: 'Reemplazo',
  [HerdPurpose.OTHER]: 'Otro',
}

/**
 * Labels para estados de potrero
 */
export const PASTURE_STATUS_LABELS: Record<PastureStatus, string> = {
  [PastureStatus.AVAILABLE]: 'Disponible',
  [PastureStatus.RESTING]: 'En Descanso',
  [PastureStatus.MAINTENANCE]: 'Mantenimiento',
}

/**
 * Labels para motivos de movimiento
 */
export const MOVEMENT_REASON_LABELS: Record<MovementReason, string> = {
  [MovementReason.ROTATION]: 'Rotación de Potrero',
  [MovementReason.SALE]: 'Venta',
  [MovementReason.VETERINARY]: 'Tratamiento Veterinario',
  [MovementReason.SEPARATION]: 'Separación',
  [MovementReason.BREEDING]: 'Reproducción',
  [MovementReason.QUARANTINE]: 'Cuarentena',
  [MovementReason.OTHER]: 'Otro',
}

/**
 * Colores para nivel de capacidad
 */
export const CAPACITY_LEVEL_COLORS = {
  ok: 'text-green-600 bg-green-50',
  warning: 'text-amber-600 bg-amber-50',
  critical: 'text-red-600 bg-red-50',
  full: 'text-red-700 bg-red-100',
}

/**
 * Iconos para tipos de movimiento
 */
export const MOVEMENT_TYPE_ICONS = {
  [MovementType.PASTURE]: '🌾',
  [MovementType.FARM]: '🏡',
  [MovementType.HERD_IN]: '🐮',
  [MovementType.HERD_OUT]: '🐄',
}

/**
 * Límites de configuración
 */
export const MOVEMENT_LIMITS = {
  MAX_ANIMALS_PER_MOVEMENT: 500,
  MAX_NOTES_LENGTH: 500,
  REVERSAL_WINDOW_DAYS: 7,
  EDIT_WINDOW_HOURS: 24,
}
