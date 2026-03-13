/**
 * Reproduction Module - Statistics Service
 * 
 * Calculates reproductive statistics for dashboard and reports
 */

import {
  type ReproductiveStatistics,
  type CalvingPrediction,
  type ReproductiveEfficiency,
  DiagnosisResult,
  ServiceType,
} from '../types'
import {
  calculateDaysUntil,
  calculateConceptionRate,
  isCalvingSoon,
} from '../utils'
import { getServiceCount } from './service-service'
import {
  getDiagnoses,
  getPregnantNearCalving,
  getOverdueCalvings,
  getPregnantCount,
} from './diagnosis-service'
import { getBirthCount, getCalfMortalityRate } from './birth-service'

// ============================================
// Dashboard Statistics
// ============================================

/**
 * Calcula estadísticas reproductivas completas para el dashboard
 */
export async function getReproductiveStatistics(
  companyId: string
): Promise<ReproductiveStatistics> {
  // TODO: Integrar con Animal Service para obtener conteos reales por estado
  // Por ahora, usar valores mock
  
  // Obtener primer día del mes
  const firstDayOfMonth = new Date()
  firstDayOfMonth.setDate(1)
  firstDayOfMonth.setHours(0, 0, 0, 0)
  const monthStart = firstDayOfMonth.toISOString()

  // Conteos de actividad
  const servicesThisMonth = await getServiceCount(companyId, monthStart)
  const diagnosesThisMonth = (await getDiagnoses(companyId, { dateFrom: monthStart })).length
  const birthsThisMonth = await getBirthCount(companyId, monthStart)

  // Mock counts por estado (TODO: integrar con Animal Service)
  const totalFemales = 150
  const openFemales = 45
  const servicedFemales = 20
  const pregnantFemales = 60
  const calvingSoonFemales = 15

  // Métricas de eficiencia
  const totalServices = await getServiceCount(companyId)
  const confirmedPregnant = await getPregnantCount(companyId)
  const totalBirths = await getBirthCount(companyId)

  const conceptionRate = calculateConceptionRate(totalServices, confirmedPregnant)
  const pregnancyRate = totalFemales > 0 ? Math.round((pregnantFemales / totalFemales) * 100) : 0

  // TODO: Calcular desde datos reales
  const avgDaysOpen = 85
  const avgCalvingInterval = 395 // ~13 meses

  return {
    // Totales
    totalServices,
    totalDiagnoses: diagnosesThisMonth, // TODO: Cambiar a total histórico
    totalBirths,

    // Este mes
    servicesThisMonth,
    diagnosesThisMonth,
    birthsThisMonth,

    // Estados
    pregnantFemales,
    emptyFemales: openFemales, // Usar openFemales como emptyFemales
    awaitingDiagnosis: servicedFemales,
    calvingSoon: calvingSoonFemales,

    // Alertas (TODO: calcular desde datos reales)
    overdueDiagnosis: 5,
    criticalDaysOpen: 12,

    // Métricas de eficiencia
    conceptionRate,
    pregnancyRate,
    avgDaysOpen,
    avgCalvingInterval,

    // Por tipo de servicio (TODO: implementar)
    servicesByType: {
      [ServiceType.NATURAL]: Math.floor(totalServices * 0.6),
      [ServiceType.AI]: Math.floor(totalServices * 0.4),
    },

    // Resultado de diagnósticos (TODO: implementar)
    diagnosisByResult: {
      [DiagnosisResult.PREGNANT]: confirmedPregnant,
      [DiagnosisResult.EMPTY]: Math.floor(totalServices * 0.3),
      [DiagnosisResult.DOUBTFUL]: Math.floor(totalServices * 0.1),
    },
  }
}

// ============================================
// Calving Predictions
// ============================================

/**
 * Obtiene predicciones de parto (hembras próximas a parir)
 */
export async function getCalvingPredictions(
  companyId: string,
  daysThreshold: number = 30
): Promise<CalvingPrediction[]> {
  const pregnantNearCalving = await getPregnantNearCalving(companyId, daysThreshold)
  const overdueCalvings = await getOverdueCalvings(companyId)

  const predictions: CalvingPrediction[] = []

  // Procesar hembras próximas a parir
  for (const diagnosis of pregnantNearCalving) {
    if (!diagnosis.expectedBirthDate) continue

    const daysUntilCalving = calculateDaysUntil(diagnosis.expectedBirthDate)
    const { alert } = isCalvingSoon(diagnosis.expectedBirthDate)

    // TODO: Obtener datos del animal (identifier, name) desde Animal Service
    predictions.push({
      animalId: diagnosis.animalId,
      animalIdentifier: `Animal-${diagnosis.animalId}`, // Mock
      animalName: undefined,
      estimatedCalvingDate: diagnosis.expectedBirthDate,
      daysUntilCalving,
      alert: alert === 'critical' ? 'upcoming_7' : 'upcoming_30',
      serviceDate: '', // TODO: Obtener desde serviceId
      diagnosisDate: diagnosis.eventDate,
    })
  }

  // Procesar partos atrasados
  for (const diagnosis of overdueCalvings) {
    if (!diagnosis.expectedBirthDate) continue

    const daysUntilCalving = calculateDaysUntil(diagnosis.expectedBirthDate)

    predictions.push({
      animalId: diagnosis.animalId,
      animalIdentifier: `Animal-${diagnosis.animalId}`, // Mock
      animalName: undefined,
      estimatedCalvingDate: diagnosis.expectedBirthDate,
      daysUntilCalving,
      alert: 'overdue',
      serviceDate: '', // TODO
      diagnosisDate: diagnosis.eventDate,
    })
  }

  // Ordenar por urgencia (atrasados primero, luego por días hasta parto)
  predictions.sort((a, b) => {
    if (a.alert === 'overdue' && b.alert !== 'overdue') return -1
    if (a.alert !== 'overdue' && b.alert === 'overdue') return 1
    return a.daysUntilCalving - b.daysUntilCalving
  })

  return predictions
}

// ============================================
// Reproductive Efficiency
// ============================================

/**
 * Obtiene eficiencia reproductiva por hembra
 */
export async function getReproductiveEfficiency(
  companyId: string,
  animalIds?: string[]
): Promise<ReproductiveEfficiency[]> {
  // TODO: Integrar con Animal Service para obtener datos completos
  // Por ahora, retornar array vacío
  
  // Evitar warning de parámetro no usado
  void companyId
  
  // Ejemplo de estructura esperada:
  const mockEfficiency: ReproductiveEfficiency[] = [
    {
      animalId: 'animal-3',
      animalIdentifier: '001',
      animalName: 'Rosa',
      totalCalvings: 3,
      averageCalvingInterval: 380, // días
      daysOpen: 75, // actual
      lastCalvingDate: '2024-01-15',
      conceptionRate: 85, // porcentaje
    },
  ]

  return animalIds ? mockEfficiency.filter((e) => animalIds.includes(e.animalId)) : mockEfficiency
}

// ============================================
// KPI Calculations
// ============================================

/**
 * Calcula KPIs reproductivos principales
 */
export async function getReproductiveKPIs(companyId: string): Promise<{
  conceptionRate: number
  calvingRate: number
  calfMortalityRate: number
  averageCalvingInterval: number
  averageDaysOpen: number
  servicesPerConception: number
}> {
  // Obtener datos de los últimos 12 meses
  const twelveMonthsAgo = new Date()
  twelveMonthsAgo.setMonth(twelveMonthsAgo.getMonth() - 12)
  const dateFrom = twelveMonthsAgo.toISOString()

  const totalServices = await getServiceCount(companyId, dateFrom)
  const confirmedPregnant = await getPregnantCount(companyId, dateFrom)
  const totalBirths = await getBirthCount(companyId, dateFrom)
  const calfMortalityRate = await getCalfMortalityRate(companyId, dateFrom)

  const conceptionRate = calculateConceptionRate(totalServices, confirmedPregnant)
  
  // Calcular tasa de parición
  const calvingRate = confirmedPregnant > 0 ? Math.round((totalBirths / confirmedPregnant) * 100) : 0
  
  // Servicios por concepción (inverso de tasa de concepción)
  const servicesPerConception = conceptionRate > 0 ? Math.round(100 / conceptionRate * 10) / 10 : 0

  return {
    conceptionRate,
    calvingRate,
    calfMortalityRate,
    averageCalvingInterval: 395, // Mock: ~13 meses
    averageDaysOpen: 85, // Mock
    servicesPerConception,
  }
}

// ============================================
// Alerts & Notifications
// ============================================

/**
 * Obtiene alertas reproductivas activas
 */
export async function getReproductiveAlerts(companyId: string): Promise<{
  critical: number
  warning: number
  info: number
  alerts: Array<{
    type: 'critical' | 'warning' | 'info'
    category: 'calving' | 'diagnosis' | 'service'
    message: string
    animalId?: string
    actionRequired?: string
  }>
}> {
  const alerts: Array<{
    type: 'critical' | 'warning' | 'info'
    category: 'calving' | 'diagnosis' | 'service'
    message: string
    animalId?: string
    actionRequired?: string
  }> = []

  // Alertas de partos atrasados
  const overdueCalvings = await getOverdueCalvings(companyId)
  for (const diagnosis of overdueCalvings) {
    alerts.push({
      type: 'critical',
      category: 'calving',
      message: `Parto atrasado: Animal ${diagnosis.animalId}`,
      animalId: diagnosis.animalId,
      actionRequired: 'Revisar hembra inmediatamente',
    })
  }

  // Alertas de partos próximos (7 días)
  const calvingsSoon = await getPregnantNearCalving(companyId, 7)
  for (const diagnosis of calvingsSoon) {
    alerts.push({
      type: 'warning',
      category: 'calving',
      message: `Parto próximo: Animal ${diagnosis.animalId}`,
      animalId: diagnosis.animalId,
      actionRequired: 'Preparar área de parto',
    })
  }

  // TODO: Agregar más alertas:
  // - Servicios sin diagnóstico (>45 días)
  // - Hembras abiertas por mucho tiempo (>120 días)
  // - Diagnósticos dudosos pendientes

  const critical = alerts.filter((a) => a.type === 'critical').length
  const warning = alerts.filter((a) => a.type === 'warning').length
  const info = alerts.filter((a) => a.type === 'info').length

  return { critical, warning, info, alerts }
}

// ============================================
// Trends & Analytics
// ============================================

/**
 * Obtiene tendencia de servicios por mes (últimos 12 meses)
 */
export async function getServiceTrend(companyId: string): Promise<
  Array<{
    month: string
    year: number
    count: number
  }>
> {
  const trend: Array<{ month: string; year: number; count: number }> = []

  for (let i = 11; i >= 0; i--) {
    const date = new Date()
    date.setMonth(date.getMonth() - i)
    
    const monthStart = new Date(date.getFullYear(), date.getMonth(), 1).toISOString()
    const monthEnd = new Date(date.getFullYear(), date.getMonth() + 1, 0).toISOString()

    const count = await getServiceCount(companyId, monthStart, monthEnd)

    trend.push({
      month: date.toLocaleString('es', { month: 'short' }),
      year: date.getFullYear(),
      count,
    })
  }

  return trend
}

/**
 * Obtiene tendencia de nacimientos por mes (últimos 12 meses)
 */
export async function getBirthTrend(companyId: string): Promise<
  Array<{
    month: string
    year: number
    count: number
  }>
> {
  const trend: Array<{ month: string; year: number; count: number }> = []

  for (let i = 11; i >= 0; i--) {
    const date = new Date()
    date.setMonth(date.getMonth() - i)
    
    const monthStart = new Date(date.getFullYear(), date.getMonth(), 1).toISOString()
    const monthEnd = new Date(date.getFullYear(), date.getMonth() + 1, 0).toISOString()

    const count = await getBirthCount(companyId, monthStart, monthEnd)

    trend.push({
      month: date.toLocaleString('es', { month: 'short' }),
      year: date.getFullYear(),
      count,
    })
  }

  return trend
}
