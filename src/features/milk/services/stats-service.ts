/**
 * Statistics Service
 * 
 * Cálculos de estadísticas para dashboard y análisis
 * RN-08: Métricas y proyecciones
 */

import type {
  ProductionStatistics,
  ProductionTrend,
  AnimalEfficiency,
  MilkingAnimal,
} from '../types'
import { getDailyProduction, getRecentProduction } from './daily-production-service'
import { getLactationCycles, getCurrentLactationCycle } from './lactation-cycle-service'
import { getActiveAlerts, getCriticalAlerts } from './alert-service'
import {
  calculateTotalProduction,
  calculateAverageDaily,
  calculatePercentageChange,
  calculateTrend,
  generateTrendData,
  getTopProducers,
  calculateDaysUntilDry,
} from '../utils'

// ============================================
// Dashboard Statistics
// ============================================

/**
 * Obtiene estadísticas generales de producción
 * Para el dashboard principal
 */
export async function getProductionStatistics(
  companyId: string,
  startDate?: string,
  endDate?: string
): Promise<ProductionStatistics> {
  await new Promise((resolve) => setTimeout(resolve, 150))

  // Obtener producción del período actual
  const currentDaily = await getDailyProduction(companyId, { startDate, endDate })

  // Calcular período anterior (mismo rango)
  let previousDaily = []
  if (startDate && endDate) {
    const start = new Date(startDate)
    const end = new Date(endDate)
    const daysDiff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))

    const prevStart = new Date(start.getTime() - daysDiff * 24 * 60 * 60 * 1000)
      .toISOString()
      .split('T')[0]
    const prevEnd = new Date(end.getTime() - daysDiff * 24 * 60 * 60 * 1000)
      .toISOString()
      .split('T')[0]

    previousDaily = await getDailyProduction(companyId, {
      startDate: prevStart,
      endDate: prevEnd,
    })
  }

  // Total de producción
  const totalProduction = calculateTotalProduction(currentDaily)
  const previousPeriodProduction = calculateTotalProduction(previousDaily)
  const percentageChange = calculatePercentageChange(
    totalProduction,
    previousPeriodProduction
  )

  // Animales únicos
  const uniqueAnimals = new Set(currentDaily.map((d) => d.animalId))
  const totalAnimals = uniqueAnimals.size

  // Promedio por animal
  const averagePerAnimal = totalAnimals > 0 ? totalProduction / totalAnimals : 0

  // Producción por sesión
  const morningProduction = currentDaily.reduce((sum, d) => sum + d.morningLiters, 0)
  const afternoonProduction = currentDaily.reduce((sum, d) => sum + d.afternoonLiters, 0)
  const nightProduction = currentDaily.reduce((sum, d) => sum + d.nightLiters, 0)

  // Obtener ciclos activos para contar animales en ordeño
  const activeCycles = await getLactationCycles(companyId, undefined, 'lactating')
  const animalsInMilk = activeCycles.length

  // Top productores
  const animalTotals = Array.from(uniqueAnimals).map((animalId) => {
    const animalRecords = currentDaily.filter((d) => d.animalId === animalId)
    const totalLiters = calculateTotalProduction(animalRecords)
    const averageDaily = calculateAverageDaily(animalRecords)

    return {
      animalId,
      animalIdentifier: `Animal ${animalId.slice(-3)}`, // TODO: Get real animal identifier
      totalLiters,
      averageDaily,
    }
  })

  const topProducers = getTopProducers(animalTotals, 5)

  // Alertas
  const activeAlerts = (await getActiveAlerts(companyId)).length
  const criticalAlerts = (await getCriticalAlerts(companyId)).length

  return {
    totalProduction,
    averagePerAnimal,
    totalAnimals,
    animalsInMilk,
    previousPeriodProduction,
    percentageChange,
    morningProduction,
    afternoonProduction,
    nightProduction,
    topProducers,
    activeAlerts,
    criticalAlerts,
  }
}

/**
 * Obtiene tendencia de producción para gráfica
 */
export async function getProductionTrend(
  companyId: string,
  days: number = 30
): Promise<ProductionTrend[]> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  const endDate = new Date().toISOString().split('T')[0]
  const startDate = new Date(Date.now() - (days - 1) * 24 * 60 * 60 * 1000)
    .toISOString()
    .split('T')[0]

  const daily = await getDailyProduction(companyId, { startDate, endDate })

  return generateTrendData(daily, days)
}

/**
 * Obtiene eficiencia de todos los animales
 */
export async function getAnimalsEfficiency(
  companyId: string
): Promise<AnimalEfficiency[]> {
  await new Promise((resolve) => setTimeout(resolve, 200))

  const activeCycles = await getLactationCycles(companyId, undefined, 'lactating')

  const efficiencies = await Promise.all(
    activeCycles.map(async (cycle) => {
      // Producción reciente
      const { average: currentDailyAverage } = await getRecentProduction(
        companyId,
        7,
        cycle.animalId
      )
      const { average: last30DaysAverage } = await getRecentProduction(
        companyId,
        30,
        cycle.animalId
      )

      // Histórico del animal
      const allCycles = await getLactationCycles(companyId, cycle.animalId)
      const lifetimeAverage =
        allCycles.length > 0
          ? allCycles.reduce((sum, c) => sum + c.averageDaily, 0) / allCycles.length
          : 0

      // Tendencia
      const recentDaily = await getDailyProduction(companyId, {
        animalId: cycle.animalId,
        startDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split('T')[0],
      })
      const trend = calculateTrend(recentDaily)

      // Porcentaje del pico
      const currentPercentageOfPeak =
        cycle.peakProduction > 0
          ? (currentDailyAverage / cycle.peakProduction) * 100
          : 0

      // Alertas
      const alerts = await getActiveAlerts(companyId)
      const animalAlerts = alerts.filter((a) => a.animalId === cycle.animalId)

      return {
        animalId: cycle.animalId,
        animalIdentifier: `Animal ${cycle.animalId.slice(-3)}`, // TODO: Real identifier
        currentDailyAverage,
        last30DaysAverage,
        lifetimeAverage,
        daysInMilk: cycle.daysInMilk,
        lactationNumber: allCycles.length,
        peakProduction: cycle.peakProduction,
        currentPercentageOfPeak,
        trend,
        alerts: animalAlerts.length,
        healthConcerns: animalAlerts.filter((a) => a.type === 'mastitis_suspected').length,
      }
    })
  )

  // Ordenar por producción actual descendente
  return efficiencies.sort((a, b) => b.currentDailyAverage - a.currentDailyAverage)
}

/**
 * Obtiene estado de animales en ordeño
 */
export async function getMilkingAnimals(
  companyId: string
): Promise<MilkingAnimal[]> {
  await new Promise((resolve) => setTimeout(resolve, 150))

  const activeCycles = await getLactationCycles(companyId)

  const animals = await Promise.all(
    activeCycles.map(async (cycle) => {
      // Producción reciente
      const { average: currentDailyAverage } = await getRecentProduction(
        companyId,
        7,
        cycle.animalId
      )
      const { average: last30DaysAverage } = await getRecentProduction(
        companyId,
        30,
        cycle.animalId
      )

      // Producción vitalicia
      const allCycles = await getLactationCycles(companyId, cycle.animalId)
      const lifetimeProduction = allCycles.reduce((sum, c) => c.totalProduction + sum, 0)

      // Alertas
      const alerts = await getActiveAlerts(companyId)
      const hasProductionAlert = alerts.some(
        (a) => a.animalId === cycle.animalId && a.type === 'production_drop'
      )
      const hasHealthConcern = alerts.some(
        (a) => a.animalId === cycle.animalId &&
          (a.type === 'mastitis_suspected' || a.type === 'quality_issue')
      )

      // Días hasta secado
      const daysUntilDry = cycle.expectedDryDate
        ? calculateDaysUntilDry(cycle.startDate)
        : undefined

      return {
        animalId: cycle.animalId,
        lactationStatus: cycle.status,
        currentLactationId: cycle.id,
        lactationNumber: allCycles.length,
        daysInMilk: cycle.daysInMilk,
        currentDailyAverage,
        last30DaysAverage,
        lifetimeProduction,
        lifetimeLactations: allCycles.filter((c) => c.status === 'dry').length,
        productionAlert: hasProductionAlert,
        healthConcern: hasHealthConcern,
        expectedDryDate: cycle.expectedDryDate,
        daysUntilDry,
      }
    })
  )

  return animals.sort((a, b) => b.currentDailyAverage - a.currentDailyAverage)
}

// ============================================
// Period Comparisons
// ============================================

/**
 * Compara producción de dos períodos
 */
export async function compareProductionPeriods(
  companyId: string,
  period1Start: string,
  period1End: string,
  period2Start: string,
  period2End: string
): Promise<{
  period1: ProductionStatistics
  period2: ProductionStatistics
  improvement: {
    totalLiters: number
    totalPercentage: number
    averagePerAnimal: number
    averagePercentage: number
  }
}> {
  const period1Stats = await getProductionStatistics(companyId, period1Start, period1End)
  const period2Stats = await getProductionStatistics(companyId, period2Start, period2End)

  const totalLitersDiff = period2Stats.totalProduction - period1Stats.totalProduction
  const totalPercentage = calculatePercentageChange(
    period2Stats.totalProduction,
    period1Stats.totalProduction
  )

  const avgAnimalDiff = period2Stats.averagePerAnimal - period1Stats.averagePerAnimal
  const avgPercentage = calculatePercentageChange(
    period2Stats.averagePerAnimal,
    period1Stats.averagePerAnimal
  )

  return {
    period1: period1Stats,
    period2: period2Stats,
    improvement: {
      totalLiters: totalLitersDiff,
      totalPercentage,
      averagePerAnimal: avgAnimalDiff,
      averagePercentage: avgPercentage,
    },
  }
}

// ============================================
// Economic Analysis
// ============================================

/**
 * Calcula análisis económico de producción
 */
export async function getEconomicAnalysis(
  companyId: string,
  pricePerLiter: number,
  startDate?: string,
  endDate?: string
): Promise<{
  totalLiters: number
  revenue: number
  averageDaily: number
  dailyRevenue: number
  projectedMonthly: number
  projectedYearly: number
}> {
  const daily = await getDailyProduction(companyId, { startDate, endDate })

  const totalLiters = calculateTotalProduction(daily)
  const revenue = totalLiters * pricePerLiter

  const averageDaily = calculateAverageDaily(daily)
  const dailyRevenue = averageDaily * pricePerLiter

  const projectedMonthly = dailyRevenue * 30
  const projectedYearly = dailyRevenue * 365

  return {
    totalLiters,
    revenue,
    averageDaily,
    dailyRevenue,
    projectedMonthly,
    projectedYearly,
  }
}

// ============================================
// Health Analysis
// ============================================

/**
 * Obtiene análisis de problemas de salud
 */
export async function getHealthAnalysis(
  companyId: string
): Promise<{
  totalAlerts: number
  mastitisCases: number
  qualityIssues: number
  productionDrops: number
  affectedAnimals: number
  healthScore: number
}> {
  const alerts = await getActiveAlerts(companyId)

  const mastitisCases = alerts.filter((a) => a.type === 'mastitis_suspected').length
  const qualityIssues = alerts.filter((a) => a.type === 'quality_issue').length
  const productionDrops = alerts.filter((a) => a.type === 'production_drop').length

  const affectedAnimals = new Set(alerts.map((a) => a.animalId)).size

  const activeCycles = await getLactationCycles(companyId, undefined, 'lactating')
  const totalAnimals = activeCycles.length

  // Score de salud (0-100)
  const healthScore = totalAnimals > 0
    ? Math.max(0, 100 - (affectedAnimals / totalAnimals) * 100)
    : 100

  return {
    totalAlerts: alerts.length,
    mastitisCases,
    qualityIssues,
    productionDrops,
    affectedAnimals,
    healthScore,
  }
}
