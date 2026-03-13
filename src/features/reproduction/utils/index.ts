/**
 * Reproduction Module - Utilities & Helpers
 * 
 * Helper functions for reproductive cycle calculations and formatting
 */

import { addDays, differenceInDays, format, isAfter } from 'date-fns'
import { es } from 'date-fns/locale'
import {
  DiagnosisResult,
  ReproductiveStatus,
  SERVICE_TYPE_LABELS,
  DIAGNOSIS_RESULT_LABELS,
  BIRTH_TYPE_LABELS,
  REPRODUCTIVE_STATUS_LABELS,
  REPRODUCTIVE_STATUS_COLORS,
  GESTATION_DAYS_MIN,
  GESTATION_DAYS_MAX,
  GESTATION_DAYS_DEFAULT,
  MIN_DAYS_FOR_DIAGNOSIS,
  type Service,
  type Diagnosis,
  type ReproductiveStatus as ReproductiveStatusType,
} from '../types'

// ============================================
// Date Calculations
// ============================================

/**
 * RN-05: Calcula la Fecha Probable de Parto (FPP)
 * @param serviceDate Fecha de servicio (ISO string)
 * @param gestationDays Días de gestación (default: 280 para bovinos)
 * @returns Fecha probable de parto (ISO string)
 */
export function calculateExpectedBirthDate(
  serviceDate: string,
  gestationDays: number = GESTATION_DAYS_DEFAULT
): string {
  const service = new Date(serviceDate)
  const expectedDate = addDays(service, gestationDays)
  return expectedDate.toISOString()
}

/**
 * Calcula días desde el servicio hasta hoy
 * @param serviceDate Fecha de servicio (ISO string)
 * @returns Número de días
 */
export function calculateDaysFromService(serviceDate: string): number {
  const service = new Date(serviceDate)
  const today = new Date()
  return differenceInDays(today, service)
}

/**
 * Calcula días entre dos fechas
 * @param startDate Fecha inicio (ISO string)
 * @param endDate Fecha fin (ISO string)
 * @returns Número de días entre fechas
 */
export function calculateDaysBetween(startDate: string, endDate: string): number {
  const start = new Date(startDate)
  const end = new Date(endDate)
  return differenceInDays(end, start)
}

/**
 * Calcula días hasta una fecha futura
 * @param futureDate Fecha futura (ISO string)
 * @returns Número de días hasta la fecha (negativo si pasó)
 */
export function calculateDaysUntil(futureDate: string): number {
  const future = new Date(futureDate)
  const today = new Date()
  return differenceInDays(future, today)
}

/**
 * Calcula días abiertos (días desde último parto sin nuevo servicio)
 * @param lastBirthDate Fecha del último parto (ISO string)
 * @param lastServiceDate Fecha del último servicio (opcional) (ISO string)
 * @returns Número de días abiertos
 */
export function calculateDaysOpen(
  lastBirthDate: string,
  lastServiceDate?: string
): number {
  const birth = new Date(lastBirthDate)
  const today = new Date()
  
  // Si no hay servicio posterior, calcular desde el parto
  if (!lastServiceDate) {
    return differenceInDays(today, birth)
  }
  
  const service = new Date(lastServiceDate)
  
  // Si el servicio es después del parto, considerar 0 días abiertos
  if (isAfter(service, birth)) {
    return 0
  }
  
  // Si el servicio es antes del parto (escenario raro), calcular desde parto
  return differenceInDays(today, birth)
}

/**
 * Calcula intervalo entre partos
 * @param previousBirthDate Fecha del parto anterior (ISO string)
 * @param currentBirthDate Fecha del parto actual (ISO string)
 * @returns Número de días entre partos
 */
export function calculateCalvingInterval(
  previousBirthDate: string,
  currentBirthDate: string
): number {
  return calculateDaysBetween(previousBirthDate, currentBirthDate)
}

// ============================================
// Validations
// ============================================

/**
 * Valida si el período de gestación está en rango normal
 * @param serviceDate Fecha de servicio (ISO string)
 * @param birthDate Fecha de parto (ISO string)
 * @returns { valid, days, message }
 */
export function validateGestationPeriod(
  serviceDate: string,
  birthDate: string
): {
  valid: boolean
  days: number
  message?: string
} {
  const days = calculateDaysBetween(serviceDate, birthDate)
  
  if (days < GESTATION_DAYS_MIN) {
    return {
      valid: false,
      days,
      message: `Parto prematuro (${days} días). Mínimo esperado: ${GESTATION_DAYS_MIN} días.`,
    }
  }
  
  if (days > GESTATION_DAYS_MAX) {
    return {
      valid: false,
      days,
      message: `Gestación prolongada (${days} días). Máximo esperado: ${GESTATION_DAYS_MAX} días.`,
    }
  }
  
  return { valid: true, days }
}

/**
 * Valida si el diagnóstico está en el período correcto post-servicio
 * @param serviceDate Fecha de servicio (ISO string)
 * @param diagnosisDate Fecha de diagnóstico (ISO string)
 * @returns { valid, days, message }
 */
export function validateDiagnosisTiming(
  serviceDate: string,
  diagnosisDate: string
): {
  valid: boolean
  days: number
  message?: string
} {
  const days = calculateDaysBetween(serviceDate, diagnosisDate)
  
  if (days < MIN_DAYS_FOR_DIAGNOSIS) {
    return {
      valid: false,
      days,
      message: `Diagnóstico muy temprano (${days} días post-servicio). Mínimo recomendado: ${MIN_DAYS_FOR_DIAGNOSIS} días.`,
    }
  }
  
  // Warning para diagnósticos tardíos (>90 días) pero no invalida
  if (days > 90) {
    return {
      valid: true,
      days,
      message: `Diagnóstico tardío (${days} días post-servicio). Aumenta riesgo de aborto no detectado.`,
    }
  }
  
  return { valid: true, days }
}

/**
 * Verifica si una fecha de parto está próxima (≤30 días)
 * @param expectedBirthDate Fecha probable de parto (ISO string)
 * @returns { isClose, daysUntil, alert }
 */
export function isCalvingSoon(expectedBirthDate: string): {
  isClose: boolean
  daysUntil: number
  alert?: 'critical' | 'warning' | 'info'
} {
  const daysUntil = calculateDaysUntil(expectedBirthDate)
  
  // Parto atrasado
  if (daysUntil < 0) {
    return { isClose: true, daysUntil, alert: 'critical' }
  }
  
  // Parto inminente (≤7 días)
  if (daysUntil <= 7) {
    return { isClose: true, daysUntil, alert: 'critical' }
  }
  
  // Parto próximo (≤30 días)
  if (daysUntil <= 30) {
    return { isClose: true, daysUntil, alert: 'warning' }
  }
  
  // Parto lejano (>30 días)
  return { isClose: false, daysUntil, alert: 'info' }
}

// ============================================
// Status Calculations
// ============================================

/**
 * RN-08: Determina el estado reproductivo según servicio, diagnóstico y fecha de parto
 * @param lastService Último servicio (null si no hay)
 * @param lastDiagnosis Último diagnóstico (null si no hay)
 * @returns Estado reproductivo
 */
export function calculateReproductiveStatus(
  lastService: Service | null,
  lastDiagnosis: Diagnosis | null
): ReproductiveStatusType {
  // Sin servicio → OPEN
  if (!lastService) {
    return ReproductiveStatus.OPEN
  }
  
  // Con servicio pero sin diagnóstico → SERVICED
  if (!lastDiagnosis) {
    return ReproductiveStatus.SERVICED
  }
  
  // Con diagnóstico según resultado
  switch (lastDiagnosis.result) {
    case DiagnosisResult.EMPTY:
      return ReproductiveStatus.OPEN
      
    case DiagnosisResult.DOUBTFUL:
      return ReproductiveStatus.SERVICED
      
    case DiagnosisResult.PREGNANT:
      // Si está preñada, verificar si está próxima al parto
      if (lastDiagnosis.expectedBirthDate) {
        const { isClose } = isCalvingSoon(lastDiagnosis.expectedBirthDate)
        return isClose
          ? ReproductiveStatus.CALVING_SOON
          : ReproductiveStatus.PREGNANT
      }
      return ReproductiveStatus.PREGNANT
      
    default:
      return ReproductiveStatus.OPEN
  }
}

// ============================================
// Formatting
// ============================================

/**
 * Formatea una fecha en español
 * @param dateString Fecha ISO string
 * @param formatString Formato (default: 'dd/MM/yyyy')
 * @returns Fecha formateada
 */
export function formatDate(
  dateString: string,
  formatString: string = 'dd/MM/yyyy'
): string {
  try {
    const date = new Date(dateString)
    return format(date, formatString, { locale: es })
  } catch {
    return 'Fecha inválida'
  }
}

/**
 * Formatea una fecha de manera relativa (hace X días, en X días)
 * @param dateString Fecha ISO string
 * @returns Texto relativo
 */
export function formatRelativeDate(dateString: string): string {
  try {
    const date = new Date(dateString)
    const today = new Date()
    const diff = differenceInDays(date, today)
    
    if (diff === 0) return 'Hoy'
    if (diff === 1) return 'Mañana'
    if (diff === -1) return 'Ayer'
    if (diff > 0) return `En ${diff} días`
    return `Hace ${Math.abs(diff)} días`
  } catch {
    return 'Fecha inválida'
  }
}

/**
 * Formatea días abiertos con color según rango
 * @param daysOpen Días abiertos
 * @returns { text, color }
 */
export function formatDaysOpen(daysOpen: number): {
  text: string
  color: 'green' | 'yellow' | 'red'
} {
  // Óptimo: 60-85 días abiertos
  if (daysOpen <= 85) {
    return { text: `${daysOpen} días (óptimo)`, color: 'green' }
  }
  
  // Aceptable: 86-120 días
  if (daysOpen <= 120) {
    return { text: `${daysOpen} días (aceptable)`, color: 'yellow' }
  }
  
  // Crítico: >120 días
  return { text: `${daysOpen} días (crítico)`, color: 'red' }
}

/**
 * Formatea intervalo entre partos con color según rango
 * @param calvingInterval Días entre partos
 * @returns { text, color }
 */
export function formatCalvingInterval(calvingInterval: number): {
  text: string
  color: 'green' | 'yellow' | 'red'
} {
  const months = Math.round(calvingInterval / 30)
  
  // Óptimo: 12-13 meses
  if (calvingInterval >= 365 && calvingInterval <= 395) {
    return { text: `${months} meses (óptimo)`, color: 'green' }
  }
  
  // Aceptable: 13-15 meses
  if (calvingInterval < 455) {
    return { text: `${months} meses (aceptable)`, color: 'yellow' }
  }
  
  // Crítico: >15 meses
  return { text: `${months} meses (crítico)`, color: 'red' }
}

// ============================================
// Label Getters
// ============================================

/**
 * Obtiene el label de un ServiceType
 * @param type ServiceType
 * @returns Label en español
 */
export function getServiceTypeLabel(type: string): string {
  return SERVICE_TYPE_LABELS[type as keyof typeof SERVICE_TYPE_LABELS] || type
}

/**
 * Obtiene el label de un DiagnosisResult
 * @param result DiagnosisResult
 * @returns Label en español
 */
export function getDiagnosisResultLabel(result: string): string {
  return DIAGNOSIS_RESULT_LABELS[result as keyof typeof DIAGNOSIS_RESULT_LABELS] || result
}

/**
 * Obtiene el label de un BirthType
 * @param type BirthType
 * @returns Label en español
 */
export function getBirthTypeLabel(type: string): string {
  return BIRTH_TYPE_LABELS[type as keyof typeof BIRTH_TYPE_LABELS] || type
}

/**
 * Obtiene el label de un ReproductiveStatus
 * @param status ReproductiveStatus
 * @returns Label en español
 */
export function getReproductiveStatusLabel(status: string): string {
  return REPRODUCTIVE_STATUS_LABELS[status as keyof typeof REPRODUCTIVE_STATUS_LABELS] || status
}

/**
 * Obtiene el esquema de colores de un ReproductiveStatus
 * @param status ReproductiveStatus
 * @returns { bg, text, border, dot }
 */
export function getReproductiveStatusColors(status: string) {
  return (
    REPRODUCTIVE_STATUS_COLORS[status as keyof typeof REPRODUCTIVE_STATUS_COLORS] || {
      bg: 'bg-gray-100',
      text: 'text-gray-700',
      border: 'border-gray-300',
      dot: 'bg-gray-400',
    }
  )
}

// ============================================
// Statistics Helpers
// ============================================

/**
 * Calcula la tasa de concepción
 * @param totalServices Total de servicios
 * @param confirmedPregnant Hembras confirmadas preñadas
 * @returns Porcentaje de concepción
 */
export function calculateConceptionRate(
  totalServices: number,
  confirmedPregnant: number
): number {
  if (totalServices === 0) return 0
  return Math.round((confirmedPregnant / totalServices) * 100)
}

/**
 * Calcula la tasa de parición
 * @param confirmedPregnant Hembras confirmadas preñadas
 * @param totalBirths Total de partos
 * @returns Porcentaje de parición
 */
export function calculateCalvingRate(
  confirmedPregnant: number,
  totalBirths: number
): number {
  if (confirmedPregnant === 0) return 0
  return Math.round((totalBirths / confirmedPregnant) * 100)
}

/**
 * Calcula el promedio de días abiertos de un conjunto de hembras
 * @param births Array de partos con fechas
 * @returns Promedio de días abiertos
 */
export function calculateAverageDaysOpen(
  births: Array<{ birthDate: string; nextServiceDate?: string }>
): number {
  if (births.length === 0) return 0
  
  const totalDays = births.reduce((sum, birth) => {
    const daysOpen = calculateDaysOpen(birth.birthDate, birth.nextServiceDate)
    return sum + daysOpen
  }, 0)
  
  return Math.round(totalDays / births.length)
}

/**
 * Calcula el promedio de intervalo entre partos
 * @param births Array de partos ordenados por fecha
 * @returns Promedio de días entre partos
 */
export function calculateAverageCalvingInterval(
  births: Array<{ birthDate: string }>
): number {
  if (births.length < 2) return 0
  
  let totalInterval = 0
  let count = 0
  
  for (let i = 1; i < births.length; i++) {
    const interval = calculateCalvingInterval(births[i - 1].birthDate, births[i].birthDate)
    totalInterval += interval
    count++
  }
  
  return count > 0 ? Math.round(totalInterval / count) : 0
}

// ============================================
// ID Generators
// ============================================

/**
 * Genera un identificador único para una cría
 * @param sex Sexo de la cría
 * @returns Identificador único
 */
export function generateCalfIdentifier(sex: 'male' | 'female'): string {
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).substring(2, 5).toUpperCase()
  const sexCode = sex === 'male' ? 'M' : 'F'
  
  return `${timestamp}-${random}-${sexCode}`
}

/**
 * Valida formato de identificador de cría
 * @param identifier Identificador a validar
 * @returns true si es válido
 */
export function isValidCalfIdentifier(identifier: string): boolean {
  // Formato: TIMESTAMP-XXX-M/F (ej: L7Y4K8-ABC-M)
  const pattern = /^[A-Z0-9]+-[A-Z0-9]{3}-[MF]$/
  return pattern.test(identifier)
}
