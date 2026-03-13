/**
 * Milk Module - Utilities & Helpers
 * 
 * Funciones auxiliares para cálculos y formateo
 */

import { format, parseISO, differenceInDays, addDays, subDays, startOfDay } from 'date-fns'
import { es } from 'date-fns/locale'
import type {
  MilkRecord,
  DailyProduction,
  MilkingSession,
  LactationStatus,
  ProductionTrend,
} from '../types'
import {
  EXPECTED_DRY_DATE_DAYS,
  FRESH_PERIOD_DAYS,
  DEFAULT_DROP_THRESHOLD,
} from '../types'

// ============================================
// Date Calculations
// ============================================

/**
 * Calcula días en lactancia (DIM - Days In Milk)
 * RN-02: DIM = Días transcurridos desde el último parto
 */
export function calculateDaysInMilk(birthDate: string): number {
  const birth = parseISO(birthDate)
  const today = startOfDay(new Date())
  return differenceInDays(today, birth)
}

/**
 * Calcula fecha esperada de secado
 * RN-04: Fecha Secado = Fecha de Parto + 280 días
 */
export function calculateExpectedDryDate(birthDate: string): string {
  const birth = parseISO(birthDate)
  const dryDate = addDays(birth, EXPECTED_DRY_DATE_DAYS)
  return format(dryDate, 'yyyy-MM-dd')
}

/**
 * Calcula días hasta el secado
 */
export function calculateDaysUntilDry(birthDate: string): number {
  const expectedDryDate = calculateExpectedDryDate(birthDate)
  const dry = parseISO(expectedDryDate)
  const today = startOfDay(new Date())
  const days = differenceInDays(dry, today)
  return days > 0 ? days : 0
}

/**
 * Determina el estado de lactancia basado en días desde el parto
 */
export function determineLactationStatus(daysInMilk: number): LactationStatus {
  if (daysInMilk <= FRESH_PERIOD_DAYS) {
    return 'fresh' as LactationStatus
  }
  if (daysInMilk <= EXPECTED_DRY_DATE_DAYS) {
    return 'lactating' as LactationStatus
  }
  return 'dry' as LactationStatus
}

/**
 * Auto-selecciona sesión de ordeño basada en hora actual
 * RUX-01: Registro Ultra-Rápido
 */
export function getDefaultMilkingSession(time?: string): MilkingSession {
  const now = time ? parseISO(`2000-01-01T${time}`) : new Date()
  const hour = now.getHours()

  if (hour >= 4 && hour < 11) {
    return 'morning' as MilkingSession
  }
  if (hour >= 11 && hour < 17) {
    return 'afternoon' as MilkingSession
  }
  return 'night' as MilkingSession
}

// ============================================
// Production Calculations
// ============================================

/**
 * Calcula promedio diario de producción
 * RN-05: Solo contar días donde hubo registro
 */
export function calculateAverageDaily(
  records: MilkRecord[] | DailyProduction[]
): number {
  if (records.length === 0) return 0

  // Si son MilkRecords, agrupar por fecha primero
  if ('milkingSession' in records[0]) {
    const dailyTotals = aggregateByDate(records as MilkRecord[])
    const totalLiters = dailyTotals.reduce((sum, day) => sum + day.totalLiters, 0)
    return totalLiters / dailyTotals.length
  }

  // Si ya son DailyProduction
  const dailyRecords = records as DailyProduction[]
  const totalLiters = dailyRecords.reduce((sum, day) => sum + day.totalLiters, 0)
  return dailyRecords.length > 0 ? totalLiters / dailyRecords.length : 0
}

/**
 * Agrupa registros de ordeño por fecha
 */
export function aggregateByDate(records: MilkRecord[]): DailyProduction[] {
  const dailyMap = new Map<string, DailyProduction>()

  records.forEach((record) => {
    const existing = dailyMap.get(record.eventDate)

    if (!existing) {
      dailyMap.set(record.eventDate, {
        id: `daily-${record.eventDate}-${record.animalId}`,
        companyId: record.companyId,
        animalId: record.animalId,
        date: record.eventDate,
        morningLiters: record.milkingSession === 'morning' ? record.liters : 0,
        afternoonLiters: record.milkingSession === 'afternoon' ? record.liters : 0,
        nightLiters: record.milkingSession === 'night' ? record.liters : 0,
        totalLiters: record.liters,
        sessionsCount: 1,
        hasAbnormalities: !!record.abnormalities && record.abnormalities.length > 0,
        qualityIssue: record.quality === 'poor',
        createdAt: record.createdAt,
        updatedAt: record.updatedAt,
      })
    } else {
      if (record.milkingSession === 'morning') {
        existing.morningLiters += record.liters
      } else if (record.milkingSession === 'afternoon') {
        existing.afternoonLiters += record.liters
      } else {
        existing.nightLiters += record.liters
      }
      existing.totalLiters += record.liters
      existing.sessionsCount += 1
      existing.hasAbnormalities = existing.hasAbnormalities || (!!record.abnormalities && record.abnormalities.length > 0)
      existing.qualityIssue = existing.qualityIssue || record.quality === 'poor'
    }
  })

  return Array.from(dailyMap.values())
}

/**
 * Calcula el total de producción de un período
 */
export function calculateTotalProduction(
  records: MilkRecord[] | DailyProduction[]
): number {
  if (records.length === 0) return 0

  if ('milkingSession' in records[0]) {
    return (records as MilkRecord[]).reduce((sum, r) => sum + r.liters, 0)
  }

  return (records as DailyProduction[]).reduce((sum, r) => sum + r.totalLiters, 0)
}

/**
 * Calcula cambio porcentual entre dos valores
 */
export function calculatePercentageChange(current: number, previous: number): number {
  if (previous === 0) return current > 0 ? 100 : 0
  return ((current - previous) / previous) * 100
}

/**
 * Detecta caída de producción
 * RN-03: Alerta si producción < (Promedio × 0.8)
 */
export function detectProductionDrop(
  currentLiters: number,
  averageLast7Days: number,
  threshold: number = DEFAULT_DROP_THRESHOLD
): boolean {
  if (averageLast7Days === 0) return false
  const percentageDrop = ((averageLast7Days - currentLiters) / averageLast7Days) * 100
  return percentageDrop >= threshold
}

/**
 * Calcula tendencia de producción
 */
export function calculateTrend(records: DailyProduction[]): 'increasing' | 'stable' | 'decreasing' {
  if (records.length < 3) return 'stable'

  // Ordenar por fecha
  const sorted = [...records].sort((a, b) => a.date.localeCompare(b.date))

  // Dividir en dos mitades
  const midPoint = Math.floor(sorted.length / 2)
  const firstHalf = sorted.slice(0, midPoint)
  const secondHalf = sorted.slice(midPoint)

  const avgFirst = calculateAverageDaily(firstHalf)
  const avgSecond = calculateAverageDaily(secondHalf)

  const percentChange = calculatePercentageChange(avgSecond, avgFirst)

  if (percentChange > 5) return 'increasing'
  if (percentChange < -5) return 'decreasing'
  return 'stable'
}

/**
 * Proyecta producción total del ciclo de lactancia
 * RN-08: Proyección con factor de declive
 */
export function projectTotalLactation(
  currentTotal: number,
  daysInMilk: number,
  currentDailyAverage: number,
  targetDays: number = EXPECTED_DRY_DATE_DAYS
): number {
  const daysRemaining = Math.max(0, targetDays - daysInMilk)
  const decliFactor = 0.85 // Asume 15% reducción en segunda mitad
  const projectedAdditional = currentDailyAverage * daysRemaining * decliFactor
  return currentTotal + projectedAdditional
}

// ============================================
// Formatting
// ============================================

/**
 * Formatea litros con 1 decimal
 */
export function formatLiters(liters: number): string {
  return liters.toFixed(1)
}

/**
 * Formatea fecha en español
 */
export function formatDate(date: string | Date, formatStr: string = 'PPP'): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date
  return format(dateObj, formatStr, { locale: es })
}

/**
 * Formatea fecha relativa (ej: "hace 2 días")
 */
export function formatRelativeDate(date: string | Date): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date
  const today = startOfDay(new Date())
  const targetDate = startOfDay(dateObj)
  const days = differenceInDays(today, targetDate)

  if (days === 0) return 'Hoy'
  if (days === 1) return 'Ayer'
  if (days === 2) return 'Anteayer'
  if (days <= 7) return `Hace ${days} días`
  if (days <= 30) return `Hace ${Math.floor(days / 7)} semanas`

  return formatDate(dateObj, 'PP')
}

/**
 * Formatea porcentaje
 */
export function formatPercentage(value: number, decimals: number = 1): string {
  return `${value >= 0 ? '+' : ''}${value.toFixed(decimals)}%`
}

/**
 * Formatea días en lactancia
 */
export function formatDaysInMilk(days: number): string {
  if (days === 0) return 'Recién nacida'
  if (days === 1) return '1 día'
  if (days < 7) return `${days} días`
  if (days < 30) return `${Math.floor(days / 7)} semanas`
  return `${Math.floor(days / 30)} meses`
}

/**
 * Formatea dinero
 */
export function formatCurrency(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('es', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
  }).format(amount)
}

// ============================================
// Data Transformation
// ============================================

/**
 * Filtra registros por rango de fechas
 */
export function filterByDateRange(
  records: Array<{ eventDate?: string; date?: string }>,
  startDate?: string,
  endDate?: string
): Array<{ eventDate?: string; date?: string }> {
  let filtered = [...records]

  if (startDate) {
    filtered = filtered.filter((r) => {
      const date = r.eventDate || r.date
      return date && date >= startDate
    })
  }

  if (endDate) {
    filtered = filtered.filter((r) => {
      const date = r.eventDate || r.date
      return date && date <= endDate
    })
  }

  return filtered
}

/**
 * Genera datos de tendencia para gráfica
 */
export function generateTrendData(
  records: DailyProduction[],
  days: number = 30
): ProductionTrend[] {
  const endDate = startOfDay(new Date())
  const startDate = subDays(endDate, days - 1)

  const dailyMap = new Map<string, { total: number; count: number }>()

  // Inicializar todos los días con 0
  for (let i = 0; i < days; i++) {
    const date = format(addDays(startDate, i), 'yyyy-MM-dd')
    dailyMap.set(date, { total: 0, count: 0 })
  }

  // Agregar datos reales
  records.forEach((record) => {
    if (record.date >= format(startDate, 'yyyy-MM-dd') && record.date <= format(endDate, 'yyyy-MM-dd')) {
      const existing = dailyMap.get(record.date)
      if (existing) {
        existing.total += record.totalLiters
        existing.count += 1
      }
    }
  })

  // Convertir a array de tendencia
  return Array.from(dailyMap.entries())
    .map(([date, data]) => ({
      date,
      totalLiters: data.total,
      animalsCount: data.count,
      averagePerAnimal: data.count > 0 ? data.total / data.count : 0,
    }))
    .sort((a, b) => a.date.localeCompare(b.date))
}

/**
 * Obtiene los top N productores
 */
export function getTopProducers<T extends { animalId: string; totalLiters?: number }>(
  records: T[],
  limit: number = 5
): T[] {
  return [...records]
    .sort((a, b) => (b.totalLiters || 0) - (a.totalLiters || 0))
    .slice(0, limit)
}

// ============================================
// Validation Helpers
// ============================================

/**
 * Verifica si un valor está fuera del rango normal
 */
export function isOutlier(value: number, average: number, threshold: number = 2): boolean {
  if (average === 0) return false
  const deviation = Math.abs(value - average) / average
  return deviation > threshold
}

/**
 * Calcula score de salud basado en múltiples factores
 */
export function calculateHealthScore(
  currentProduction: number,
  averageProduction: number,
  hasAbnormalities: boolean,
  qualityIssue: boolean
): number {
  let score = 100

  // Penalizar si producción es baja
  if (currentProduction < averageProduction * 0.8) {
    score -= 20
  } else if (currentProduction < averageProduction * 0.9) {
    score -= 10
  }

  // Penalizar por anormalidades
  if (hasAbnormalities) {
    score -= 30
  }

  // Penalizar por problemas de calidad
  if (qualityIssue) {
    score -= 20
  }

  return Math.max(0, score)
}

// ============================================
// Economic Calculations
// ============================================

/**
 * Calcula ingresos proyectados
 */
export function calculateProjectedRevenue(
  totalLiters: number,
  pricePerLiter: number
): number {
  return totalLiters * pricePerLiter
}

/**
 * Calcula costo por litro (si se conocen costos)
 */
export function calculateCostPerLiter(
  totalCosts: number,
  totalLiters: number
): number {
  if (totalLiters === 0) return 0
  return totalCosts / totalLiters
}

/**
 * Calcula rentabilidad
 */
export function calculateProfitability(
  revenue: number,
  costs: number
): { profit: number; margin: number } {
  const profit = revenue - costs
  const margin = revenue > 0 ? (profit / revenue) * 100 : 0
  return { profit, margin }
}
