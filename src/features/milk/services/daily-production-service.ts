/**
 * Daily Production Service
 * 
 * Gestión de agregaciones diarias de producción
 * TODO: Migrar a Amplify Gen 2 GraphQL con procesamiento serverless
 */

import type { DailyProduction, DailyProductionFilters } from '../types'
import { getMilkRecords } from './milk-record-service'
import { aggregateByDate, calculateTotalProduction, calculateAverageDaily } from '../utils'

// ============================================
// Mock Data Store
// ============================================

let mockDailyProduction: DailyProduction[] = []

// ============================================
// Aggregation Operations
// ============================================

/**
 * Agrega registros de ordeño a producción diaria
 * RN-02: Auto-agregación al crear registro
 */
export async function aggregateDailyProduction(
  companyId: string,
  startDate?: string,
  endDate?: string
): Promise<DailyProduction[]> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  // Obtener registros del período
  const records = await getMilkRecords(companyId, { startDate, endDate })

  // Agrupar por animal y fecha
  const aggregated = aggregateByDate(records)

  // Actualizar mock store
  aggregated.forEach((daily) => {
    const existingIndex = mockDailyProduction.findIndex(
      (d) => d.animalId === daily.animalId && d.date === daily.date && d.companyId === companyId
    )

    if (existingIndex >= 0) {
      mockDailyProduction[existingIndex] = daily
    } else {
      mockDailyProduction.push(daily)
    }
  })

  return aggregated
}

/**
 * Obtiene producción diaria con filtros
 */
export async function getDailyProduction(
  companyId: string,
  filters?: DailyProductionFilters
): Promise<DailyProduction[]> {
  await new Promise((resolve) => setTimeout(resolve, 50))

  // Asegurar que tenemos datos agregados
  if (mockDailyProduction.length === 0) {
    await aggregateDailyProduction(companyId)
  }

  let filtered = mockDailyProduction.filter((d) => d.companyId === companyId)

  // Aplicar filtros
  if (filters?.animalId) {
    filtered = filtered.filter((d) => d.animalId === filters.animalId)
  }

  if (filters?.startDate) {
    filtered = filtered.filter((d) => d.date >= filters.startDate!)
  }

  if (filters?.endDate) {
    filtered = filtered.filter((d) => d.date <= filters.endDate!)
  }

  if (filters?.minLiters !== undefined) {
    filtered = filtered.filter((d) => d.totalLiters >= filters.minLiters!)
  }

  if (filters?.maxLiters !== undefined) {
    filtered = filtered.filter((d) => d.totalLiters <= filters.maxLiters!)
  }

  if (filters?.hasAbnormalities !== undefined) {
    filtered = filtered.filter((d) => d.hasAbnormalities === filters.hasAbnormalities)
  }

  if (filters?.qualityIssue !== undefined) {
    filtered = filtered.filter((d) => d.qualityIssue === filters.qualityIssue)
  }

  // Ordenar por fecha descendente
  return filtered.sort((a, b) => b.date.localeCompare(a.date))
}

/**
 * Obtiene producción diaria de un animal
 */
export async function getDailyProductionByAnimal(
  animalId: string,
  companyId: string,
  startDate?: string,
  endDate?: string
): Promise<DailyProduction[]> {
  return getDailyProduction(companyId, { animalId, startDate, endDate })
}

/**
 * Obtiene producción de una fecha específica
 */
export async function getDailyProductionByDate(
  date: string,
  companyId: string
): Promise<DailyProduction[]> {
  return getDailyProduction(companyId, { startDate: date, endDate: date })
}

// ============================================
// Calculation Operations
// ============================================

/**
 * Calcula total de producción en un período
 */
export async function getTotalProduction(
  companyId: string,
  startDate?: string,
  endDate?: string,
  animalId?: string
): Promise<number> {
  const daily = await getDailyProduction(companyId, { startDate, endDate, animalId })
  return calculateTotalProduction(daily)
}

/**
 * Calcula promedio diario en un período
 * RN-05: Solo días con registro
 */
export async function getAverageDaily(
  companyId: string,
  startDate?: string,
  endDate?: string,
  animalId?: string
): Promise<number> {
  const daily = await getDailyProduction(companyId, { startDate, endDate, animalId })
  return calculateAverageDaily(daily)
}

/**
 * Obtiene producción por sesión en un período
 */
export async function getProductionBySession(
  companyId: string,
  startDate?: string,
  endDate?: string
): Promise<{
  morning: number
  afternoon: number
  night: number
}> {
  const daily = await getDailyProduction(companyId, { startDate, endDate })

  return {
    morning: daily.reduce((sum, d) => sum + d.morningLiters, 0),
    afternoon: daily.reduce((sum, d) => sum + d.afternoonLiters, 0),
    night: daily.reduce((sum, d) => sum + d.nightLiters, 0),
  }
}

/**
 * Obtiene días con producción baja
 */
export async function getLowProductionDays(
  companyId: string,
  threshold: number,
  startDate?: string,
  endDate?: string,
  animalId?: string
): Promise<DailyProduction[]> {
  const daily = await getDailyProduction(companyId, { startDate, endDate, animalId })
  return daily.filter((d) => d.totalLiters < threshold)
}

/**
 * Obtiene días con anormalidades
 */
export async function getDaysWithAbnormalities(
  companyId: string,
  startDate?: string,
  endDate?: string,
  animalId?: string
): Promise<DailyProduction[]> {
  return getDailyProduction(companyId, {
    startDate,
    endDate,
    animalId,
    hasAbnormalities: true,
  })
}

// ============================================
// Comparison Operations
// ============================================

/**
 * Compara producción de dos períodos
 */
export async function compareProduction(
  companyId: string,
  period1Start: string,
  period1End: string,
  period2Start: string,
  period2End: string,
  animalId?: string
): Promise<{
  period1Total: number
  period2Total: number
  difference: number
  percentageChange: number
}> {
  const period1Total = await getTotalProduction(companyId, period1Start, period1End, animalId)
  const period2Total = await getTotalProduction(companyId, period2Start, period2End, animalId)

  const difference = period2Total - period1Total
  const percentageChange = period1Total > 0 ? (difference / period1Total) * 100 : 0

  return {
    period1Total,
    period2Total,
    difference,
    percentageChange,
  }
}

/**
 * Obtiene producción del último período (últimos N días)
 */
export async function getRecentProduction(
  companyId: string,
  days: number = 7,
  animalId?: string
): Promise<{
  daily: DailyProduction[]
  total: number
  average: number
}> {
  const endDate = new Date().toISOString().split('T')[0]
  const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000)
    .toISOString()
    .split('T')[0]

  const daily = await getDailyProduction(companyId, { startDate, endDate, animalId })
  const total = calculateTotalProduction(daily)
  const average = calculateAverageDaily(daily)

  return { daily, total, average }
}

// ============================================
// Test Helpers
// ============================================

/**
 * Resetea datos mock (solo para testing)
 */
export function resetMockDailyProduction(): void {
  mockDailyProduction = []
}

/**
 * Agrega datos mock (solo para testing)
 */
export function addMockDailyProduction(records: DailyProduction[]): void {
  mockDailyProduction.push(...records)
}
