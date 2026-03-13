/**
 * Reproduction Module - Type Definitions
 * 
 * Complete type system for the Reproduction feature.
 * Manages the entire reproductive cycle: services → diagnosis → birth
 */

// ============================================
// Enums
// ============================================

export enum ReproductiveEventType {
  SERVICE = 'service',       // Servicio (monta/IA)
  DIAGNOSIS = 'diagnosis',   // Diagnóstico preñez
  BIRTH = 'birth',          // Parto
  ABORTION = 'abortion',     // Aborto
  DRY_OFF = 'dry_off',      // Secado (preparación parto)
}

export enum ServiceType {
  NATURAL = 'natural',  // Monta natural con toro
  AI = 'ai',           // Inseminación artificial
}

export enum HeatDetectionMethod {
  VISUAL = 'visual',           // Observación visual
  MOUNT_DETECTOR = 'mount',    // Detector de monta
  SENSOR = 'sensor',           // Sensor de actividad
  MANUAL = 'manual',           // Registro manual sin detección
}

export enum DiagnosisResult {
  PREGNANT = 'pregnant',  // Preñada confirmada
  EMPTY = 'empty',       // Vacía confirmada
  DOUBTFUL = 'doubtful', // Dudosa (repetir)
}

export enum DiagnosisMethod {
  PALPATION = 'palpation',   // Palpación rectal
  ULTRASOUND = 'ultrasound', // Ecografía
  BLOOD_TEST = 'blood',      // Análisis de sangre
  MILK_TEST = 'milk',        // Análisis de leche
}

export enum BirthType {
  NORMAL = 'normal',         // Parto normal
  ASSISTED = 'assisted',     // Asistido (tracción, maniobra)
  CESAREAN = 'cesarean',     // Cesárea
  ABORTION = 'abortion',     // Aborto
  STILLBIRTH = 'stillbirth', // Mortinato
}

export enum AssistanceType {
  MILD = 'mild',         // Asistencia leve
  MODERATE = 'moderate', // Asistencia moderada
  SEVERE = 'severe',     // Asistencia severa
}

export enum DamCondition {
  GOOD = 'good',   // Buen estado
  FAIR = 'fair',   // Regular
  POOR = 'poor',   // Mal estado
  DEAD = 'dead',   // Muerta
}

export enum CalfStatus {
  ALIVE = 'alive', // Vivo y sano
  WEAK = 'weak',   // Débil
  DEAD = 'dead',   // Muerto
}

export enum CalfVigor {
  STRONG = 'strong',     // Fuerte, se para rápido
  MODERATE = 'moderate', // Moderado
  WEAK = 'weak',         // Débil, necesita ayuda
}

export enum ReproductiveStatus {
  OPEN = 'open',                 // Vacía, disponible para servicio
  SERVICED = 'serviced',         // Con servicio, esperando diagnóstico
  PREGNANT = 'pregnant',         // Preñada confirmada
  CALVING_SOON = 'calving_soon', // Próxima a parir (≤30 días)
  DRY = 'dry',                   // Seca (sin ordeñar, preparando parto)
  NOT_BREEDING = 'not_breeding', // No apta para reproducción
}

// ============================================
// Base Event Type
// ============================================

export interface ReproductiveEvent {
  id: string
  companyId: string
  animalId: string // Hembra
  type: ReproductiveEventType
  eventDate: string // ISO date
  notes?: string
  performedBy?: string // Veterinario/Técnico
  createdAt: string
  updatedAt: string
  createdBy: string
}

// ============================================
// Service (Servicio)
// ============================================

export interface Service extends ReproductiveEvent {
  type: ReproductiveEventType.SERVICE

  // Tipo de servicio
  serviceType: ServiceType

  // Padre (uno de los dos es obligatorio según tipo)
  bullId?: string // Si es monta natural
  semenCode?: string // Si es IA (código del semen)
  semenBreed?: string // Raza del semen

  // Opcionales
  heatDetectionMethod?: HeatDetectionMethod
  technicianId?: string
  cost?: number
  currency?: string
}

// ============================================
// Diagnosis (Diagnóstico de Gestación)
// ============================================

export interface Diagnosis extends ReproductiveEvent {
  type: ReproductiveEventType.DIAGNOSIS

  // Servicio relacionado
  serviceId: string

  // Resultado
  result: DiagnosisResult

  // Método
  method: DiagnosisMethod

  // Fecha probable de parto (auto-calculada si preñada)
  expectedBirthDate?: string // ISO date (280 días desde servicio)

  // Detalles técnicos
  gestationDays?: number // Días de gestación estimados
  fetusCount?: number // Número de fetos (gemelos)
  complications?: string
}

// ============================================
// Calf Info (Info de Cría)
// ============================================

export interface CalfInfo {
  sex: 'male' | 'female'
  status: CalfStatus
  weight?: number // kg
  vigor?: CalfVigor
  animalId?: string // ID del animal creado (auto-generado)
}

// ============================================
// Birth (Parto)
// ============================================

export interface Birth extends ReproductiveEvent {
  type: ReproductiveEventType.BIRTH

  // Referencias
  diagnosisId?: string
  serviceId?: string

  // Tipo de parto
  birthType: BirthType

  // Asistencia
  assisted: boolean
  assistanceType?: AssistanceType

  // Crías
  calves: CalfInfo[]

  // Estado de la madre
  damCondition: DamCondition
  complications?: string
}

// ============================================
// DTOs (Data Transfer Objects)
// ============================================

export interface CreateServiceDTO {
  animalId: string
  serviceType: ServiceType
  eventDate: string
  bullId?: string
  semenCode?: string
  semenBreed?: string
  heatDetectionMethod?: HeatDetectionMethod
  technicianId?: string
  cost?: number
  currency?: string
  notes?: string
  performedBy?: string
}

export interface CreateDiagnosisDTO {
  animalId: string
  serviceId: string
  eventDate: string
  result: DiagnosisResult
  method: DiagnosisMethod
  gestationDays?: number
  fetusCount?: number
  complications?: string
  notes?: string
  performedBy?: string
}

export interface CreateBirthDTO {
  animalId: string
  diagnosisId?: string
  serviceId?: string
  eventDate: string
  birthType: BirthType
  assisted: boolean
  assistanceType?: AssistanceType
  calves: Omit<CalfInfo, 'animalId'>[] // animalId se genera automáticamente
  damCondition: DamCondition
  complications?: string
  notes?: string
  performedBy?: string
}

export interface UpdateServiceDTO {
  eventDate?: string
  serviceType?: ServiceType
  bullId?: string
  semenCode?: string
  semenBreed?: string
  cost?: number
  notes?: string
}

export interface UpdateDiagnosisDTO {
  eventDate?: string
  result?: DiagnosisResult
  method?: DiagnosisMethod
  expectedBirthDate?: string
  gestationDays?: number
  fetusCount?: number
  complications?: string
  notes?: string
}

export interface UpdateBirthDTO {
  eventDate?: string
  birthType?: BirthType
  damCondition?: DamCondition
  complications?: string
  notes?: string
}

// ============================================
// Filter Types
// ============================================

export interface ReproductiveEventFilters {
  animalId?: string
  type?: ReproductiveEventType
  fromDate?: string
  toDate?: string
  result?: DiagnosisResult // Para diagnósticos
  serviceType?: ServiceType // Para servicios
  birthType?: BirthType // Para partos
}

export interface FemaleFilters {
  reproductiveStatus?: ReproductiveStatus
  isPregnant?: boolean
  minDaysOpen?: number
  maxDaysOpen?: number
  daysToCalving?: number // Próximas a parir en X días
}

export interface ServiceFilters {
  animalId?: string
  serviceType?: ServiceType
  bullId?: string
  technicianId?: string
  dateFrom?: string
  dateTo?: string
}

export interface DiagnosisFilters {
  animalId?: string
  serviceId?: string
  result?: DiagnosisResult
  method?: DiagnosisMethod
  dateFrom?: string
  dateTo?: string
}

export interface BirthFilters {
  animalId?: string
  birthType?: BirthType
  damCondition?: DamCondition
  dateFrom?: string
  dateTo?: string
}

// ============================================
// Response Types
// ============================================

export interface ReproductiveEventListResponse {
  events: (Service | Diagnosis | Birth)[]
  nextToken?: string
  total: number
}

export interface FemaleWithReproductiveInfo {
  id: string
  identifier: string
  name?: string
  breed?: string
  birthDate: string
  reproductiveStatus: ReproductiveStatus
  isPregnant: boolean
  lastServiceDate?: string
  lastDiagnosisDate?: string
  lastBirthDate?: string
  daysOpen?: number
  expectedBirthDate?: string
  daysToCalving?: number
  totalBirths: number
  currentFarmId: string
}

// ============================================
// Statistics Types
// ============================================

export interface ReproductiveStatistics {
  // Totales
  totalServices: number
  totalDiagnoses: number
  totalBirths: number

  // Este mes
  servicesThisMonth: number
  diagnosesThisMonth: number
  birthsThisMonth: number

  // Estados
  pregnantFemales: number
  emptyFemales: number
  awaitingDiagnosis: number
  calvingSoon: number // ≤30 días

  // Alertas
  overdueDiagnosis: number // >60 días sin diagnosticar
  criticalDaysOpen: number // >120 días abiertos

  // Métricas de eficiencia
  conceptionRate: number // % (preñadas / servicios)
  pregnancyRate: number // % (preñadas / total hembras)
  avgDaysOpen: number
  avgCalvingInterval: number // IEP promedio

  // Por tipo de servicio
  servicesByType: Record<ServiceType, number>

  // Resultado de diagnósticos
  diagnosisByResult: Record<DiagnosisResult, number>
}

export interface IndividualReproductiveMetrics {
  animalId: string
  totalServices: number
  totalDiagnoses: number
  totalBirths: number
  conceptionRate: number // % (diagnosticadas preñadas / servicios)
  avgCalvingInterval?: number // IEP
  currentDaysOpen?: number
  lastServiceDate?: string
  lastDiagnosisDate?: string
  lastBirthDate?: string
}

export interface CalvingPrediction {
  animalId: string
  animalIdentifier: string
  animalName?: string
  estimatedCalvingDate: string
  daysUntilCalving: number
  alert: 'upcoming_7' | 'upcoming_30' | 'overdue'
  serviceDate: string
  diagnosisDate: string
}

export interface ReproductiveEfficiency {
  animalId: string
  animalIdentifier: string
  animalName?: string
  totalCalvings: number
  averageCalvingInterval: number // días
  daysOpen: number // días actuales
  lastCalvingDate?: string
  conceptionRate: number // porcentaje
}

// ============================================
// UI State Types
// ============================================

export interface ServiceFormData {
  animalId: string
  serviceType: ServiceType
  eventDate: string
  bullId?: string
  semenCode?: string
  semenBreed?: string
  heatDetectionMethod?: HeatDetectionMethod
  technicianId?: string
  cost?: number
  currency?: string
  notes?: string
}

export interface DiagnosisFormData {
  serviceId: string
  eventDate: string
  result: DiagnosisResult
  method: DiagnosisMethod
  gestationDays?: number
  fetusCount?: number
  complications?: string
  notes?: string
}

export interface BirthFormData {
  animalId: string
  diagnosisId?: string
  serviceId?: string
  eventDate: string
  eventTime: string
  birthType: BirthType
  assisted: boolean
  assistanceType?: AssistanceType
  calves: CalfInfo[]
  damCondition: DamCondition
  complications?: string
  notes?: string
}

// ============================================
// Labels & Constants
// ============================================

export const REPRODUCTIVE_EVENT_TYPE_LABELS: Record<
  ReproductiveEventType,
  string
> = {
  [ReproductiveEventType.SERVICE]: 'Servicio',
  [ReproductiveEventType.DIAGNOSIS]: 'Diagnóstico',
  [ReproductiveEventType.BIRTH]: 'Parto',
  [ReproductiveEventType.ABORTION]: 'Aborto',
  [ReproductiveEventType.DRY_OFF]: 'Secado',
}

export const SERVICE_TYPE_LABELS: Record<ServiceType, string> = {
  [ServiceType.NATURAL]: 'Monta Natural',
  [ServiceType.AI]: 'Inseminación Artificial',
}

export const DIAGNOSIS_RESULT_LABELS: Record<DiagnosisResult, string> = {
  [DiagnosisResult.PREGNANT]: 'Preñada',
  [DiagnosisResult.EMPTY]: 'Vacía',
  [DiagnosisResult.DOUBTFUL]: 'Dudosa',
}

export const DIAGNOSIS_METHOD_LABELS: Record<DiagnosisMethod, string> = {
  [DiagnosisMethod.PALPATION]: 'Palpación Rectal',
  [DiagnosisMethod.ULTRASOUND]: 'Ecografía',
  [DiagnosisMethod.BLOOD_TEST]: 'Análisis de Sangre',
  [DiagnosisMethod.MILK_TEST]: 'Análisis de Leche',
}

export const BIRTH_TYPE_LABELS: Record<BirthType, string> = {
  [BirthType.NORMAL]: 'Normal',
  [BirthType.ASSISTED]: 'Asistido',
  [BirthType.CESAREAN]: 'Cesárea',
  [BirthType.ABORTION]: 'Aborto',
  [BirthType.STILLBIRTH]: 'Mortinato',
}

export const DAM_CONDITION_LABELS: Record<DamCondition, string> = {
  [DamCondition.GOOD]: 'Buen Estado',
  [DamCondition.FAIR]: 'Regular',
  [DamCondition.POOR]: 'Mal Estado',
  [DamCondition.DEAD]: 'Muerta',
}

export const CALF_STATUS_LABELS: Record<CalfStatus, string> = {
  [CalfStatus.ALIVE]: 'Vivo y Sano',
  [CalfStatus.WEAK]: 'Débil',
  [CalfStatus.DEAD]: 'Muerto',
}

export const REPRODUCTIVE_STATUS_LABELS: Record<ReproductiveStatus, string> = {
  [ReproductiveStatus.OPEN]: 'Vacía',
  [ReproductiveStatus.SERVICED]: 'Serviciada',
  [ReproductiveStatus.PREGNANT]: 'Preñada',
  [ReproductiveStatus.CALVING_SOON]: 'Próxima a Parir',
  [ReproductiveStatus.DRY]: 'Seca',
  [ReproductiveStatus.NOT_BREEDING]: 'No Reproductiva',
}

export const HEAT_DETECTION_METHOD_LABELS: Record<HeatDetectionMethod, string> = {
  [HeatDetectionMethod.VISUAL]: 'Observación Visual',
  [HeatDetectionMethod.MOUNT_DETECTOR]: 'Detector de Monta',
  [HeatDetectionMethod.SENSOR]: 'Sensor de Actividad',
  [HeatDetectionMethod.MANUAL]: 'Registro Manual',
}

// Simplified colors (for badges)
export const REPRODUCTIVE_STATUS_SIMPLE_COLORS: Record<ReproductiveStatus, 'gray' | 'blue' | 'green' | 'amber' | 'red' | 'purple'> = {
  [ReproductiveStatus.OPEN]: 'gray',
  [ReproductiveStatus.SERVICED]: 'blue',
  [ReproductiveStatus.PREGNANT]: 'green',
  [ReproductiveStatus.CALVING_SOON]: 'amber',
  [ReproductiveStatus.DRY]: 'purple',
  [ReproductiveStatus.NOT_BREEDING]: 'gray',
}

export const SERVICE_TYPE_SIMPLE_COLORS: Record<ServiceType, 'blue' | 'green'> = {
  [ServiceType.NATURAL]: 'green',
  [ServiceType.AI]: 'blue',
}

export const DIAGNOSIS_RESULT_SIMPLE_COLORS: Record<DiagnosisResult, 'green' | 'red' | 'amber'> = {
  [DiagnosisResult.PREGNANT]: 'green',
  [DiagnosisResult.EMPTY]: 'red',
  [DiagnosisResult.DOUBTFUL]: 'amber',
}

export const BIRTH_TYPE_SIMPLE_COLORS: Record<BirthType, 'green' | 'amber' | 'red'> = {
  [BirthType.NORMAL]: 'green',
  [BirthType.ASSISTED]: 'amber',
  [BirthType.CESAREAN]: 'amber',
  [BirthType.ABORTION]: 'red',
  [BirthType.STILLBIRTH]: 'red',
}

export const DAM_CONDITION_SIMPLE_COLORS: Record<DamCondition, 'green' | 'amber' | 'red'> = {
  [DamCondition.GOOD]: 'green',
  [DamCondition.FAIR]: 'amber',
  [DamCondition.POOR]: 'red',
  [DamCondition.DEAD]: 'red',
}

// Colores por estado (detailed)
export const REPRODUCTIVE_STATUS_COLORS: Record<
  ReproductiveStatus,
  {
    bg: string
    text: string
    border: string
    icon: string
  }
> = {
  [ReproductiveStatus.OPEN]: {
    bg: 'bg-gray-50',
    text: 'text-gray-700',
    border: 'border-gray-200',
    icon: 'text-gray-500',
  },
  [ReproductiveStatus.SERVICED]: {
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    border: 'border-blue-200',
    icon: 'text-blue-500',
  },
  [ReproductiveStatus.PREGNANT]: {
    bg: 'bg-green-50',
    text: 'text-green-700',
    border: 'border-green-200',
    icon: 'text-green-500',
  },
  [ReproductiveStatus.CALVING_SOON]: {
    bg: 'bg-orange-50',
    text: 'text-orange-700',
    border: 'border-orange-200',
    icon: 'text-orange-500',
  },
  [ReproductiveStatus.DRY]: {
    bg: 'bg-purple-50',
    text: 'text-purple-700',
    border: 'border-purple-200',
    icon: 'text-purple-500',
  },
  [ReproductiveStatus.NOT_BREEDING]: {
    bg: 'bg-gray-100',
    text: 'text-gray-600',
    border: 'border-gray-300',
    icon: 'text-gray-400',
  },
}

// Iconos por tipo de evento
export const EVENT_TYPE_ICONS: Record<ReproductiveEventType, string> = {
  [ReproductiveEventType.SERVICE]: '🐂',
  [ReproductiveEventType.DIAGNOSIS]: '💉',
  [ReproductiveEventType.BIRTH]: '🐄',
  [ReproductiveEventType.ABORTION]: '⚠️',
  [ReproductiveEventType.DRY_OFF]: '🚫',
}

// Constantes de negocio
export const GESTATION_DAYS_DEFAULT = 280
export const GESTATION_DAYS_MIN = 260
export const GESTATION_DAYS_MAX = 300
export const MIN_BREEDING_AGE_DAYS = 365 + 90 // 15 meses
export const MIN_DAYS_FOR_DIAGNOSIS = 25
export const MAX_DAYS_FOR_DIAGNOSIS = 90
export const CALVING_SOON_DAYS = 30
export const CRITICAL_DAYS_OPEN = 120
export const OVERDUE_DIAGNOSIS_DAYS = 60
export const ESTROUS_CYCLE_DAYS = 21

// Período de gestación por raza (días)
export const GESTATION_PERIODS: Record<string, number> = {
  Holstein: 279,
  Jersey: 279,
  Angus: 283,
  Brahman: 292,
  Hereford: 285,
  Simmental: 287,
  DEFAULT: 280,
}
