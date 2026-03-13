/**
 * Dashboard Service
 * 
 * Servicio principal para agregar datos de todos los módulos
 */

import type {
  DashboardStats,
  ProductionSummary,
  ReproductionSummary,
  HealthSummary,
  InventorySummary,
  MovementsSummary,
  CriticalAlert,
  TrendDirection,
  CalvingPreview,
  HealthIssue,
  MovementPreview,
  PastureStatus,
} from '../types'

// Import services from other modules
import { getAlerts } from '@/features/alerts/services/alert-service'
import { getProductionStatistics, getProductionTrend } from '@/features/milk/services/stats-service'
import { getReproductiveStatistics, getCalvingPredictions } from '@/features/reproduction/services/stats-service'

// ============================================
// Main Dashboard Stats
// ============================================

/**
 * RN-DASH-01: Cálculo de Operation Score
 * Score ponderado basado en múltiples factores
 */
export async function getDashboardStats(companyId: string): Promise<DashboardStats> {
  await new Promise((resolve) => setTimeout(resolve, 300))

  // Obtener datos de todos los módulos en paralelo
  const [
    alerts,
    productionStats,
    reproductionStats,
  ] = await Promise.all([
    getAlerts(companyId, {}), // Sin filtro por status para MVP
    getProductionStatistics(companyId),
    getReproductiveStatistics(companyId),
  ])

  // Contar alertas por severidad
  const criticalAlerts = alerts.filter(a => a.severity === 'critical').length
  const warningAlerts = alerts.filter(a => a.severity === 'warning').length

  // Calcular production score (basado en cumplimiento vs promedio)
  const weekAverage = productionStats.totalProduction / 7
  const productionScore = Math.min(100, (productionStats.totalProduction / (weekAverage * 7 || 1)) * 100)
  
  // Calcular health score (basado en alertas)
  const healthScore = Math.max(0, 100 - (criticalAlerts * 15 + warningAlerts * 5))
  
  // Calcular reproduction score (basado en tasa de concepción)
  const reproductionScore = (reproductionStats.conceptionRate || 0) * 100
  
  // Alert score (penaliza alertas críticas)
  const alertScore = Math.max(0, 100 - (criticalAlerts * 20 + warningAlerts * 5))

  // Operation Score ponderado
  const operationScore = Math.round(
    alertScore * 0.30 +
    productionScore * 0.25 +
    healthScore * 0.25 +
    reproductionScore * 0.20
  )

  // Calcular tendencia de producción
  const productionChange = productionStats.percentageChange || 0
  const productionTrend: TrendDirection = 
    productionChange >= 5 ? 'up' :
    productionChange <= -5 ? 'down' :
    'stable'

  // Mock data for MVP (will be replaced with real data)
  const totalAnimals = 247
  const activeAnimals = 235
  const animalsInTreatment = 3
  const animalsWithWithdrawal = 2

  return {
    companyId,
    timestamp: new Date().toISOString(),
    operationScore,
    scoreBreakdown: {
      alerts: alertScore,
      production: productionScore,
      health: healthScore,
      reproduction: reproductionScore,
    },
    totalAnimals,
    activeAnimals,
    criticalAlerts,
    warningAlerts,
    pendingTasks: criticalAlerts + Math.floor(warningAlerts / 2),
    
    // Production
    todayProduction: productionStats.totalProduction,
    yesterdayProduction: productionStats.previousPeriodProduction,
    weekAverage: productionStats.totalProduction / 7,
    productionTrend,
    productionChange,
    
    // Reproduction
    pregnantCount: reproductionStats.pregnantFemales || 0,
    upcomingCalvings: reproductionStats.calvingSoon || 0,
    conceptionRate: reproductionStats.conceptionRate || 0,
    servicesThisMonth: reproductionStats.servicesThisMonth || 0,
    
    // Health
    animalsInTreatment,
    animalsWithWithdrawal,
    healthScore,
    activeTreatments: animalsInTreatment + animalsWithWithdrawal,
    
    // Inventory
    lowStockItems: 4, // Mock
    criticalStockItems: 1, // Mock
    totalStockValue: 15420, // Mock
    
    // Movements
    recentMovementsCount: 3, // Mock
    pasturesOverCapacity: 1, // Mock
    pasturesUnderUtilized: 2, // Mock
  }
}

// ============================================
// Production Summary
// ============================================

/**
 * Obtiene resumen de producción para el dashboard
 */
export async function getProductionSummary(companyId: string): Promise<ProductionSummary> {
  await new Promise((resolve) => setTimeout(resolve, 200))

  const [stats, trend] = await Promise.all([
    getProductionStatistics(companyId),
    getProductionTrend(companyId, 7),
  ])

  const changePercent = stats.percentageChange || 0
  const trendDirection: TrendDirection = 
    changePercent >= 5 ? 'up' :
    changePercent <= -5 ? 'down' :
    'stable'

  return {
    todayLiters: stats.totalProduction,
    weekAverage: stats.totalProduction / 7,
    monthTotal: stats.totalProduction * 4, // Estimación
    trend: trendDirection,
    changePercent,
    animalsInMilk: stats.animalsInMilk,
    topProducers: stats.topProducers.slice(0, 3).map(p => ({
      animalId: p.animalId,
      identifier: p.animalIdentifier,
      liters: p.totalLiters,
    })),
    sparklineData: trend.map(t => ({
      date: t.date,
      value: t.totalLiters,
    })),
  }
}

// ============================================
// Reproduction Summary
// ============================================

/**
 * Obtiene resumen reproductivo para el dashboard
 */
export async function getReproductionSummary(companyId: string): Promise<ReproductionSummary> {
  await new Promise((resolve) => setTimeout(resolve, 200))

  const [stats, calvings] = await Promise.all([
    getReproductiveStatistics(companyId),
    getCalvingPredictions(companyId, 30),
  ])

  const calvingPreviews: CalvingPreview[] = calvings.slice(0, 5).map(c => {
    return {
      animalId: c.animalId,
      identifier: c.animalIdentifier,
      expectedDate: c.estimatedCalvingDate,
      daysUntil: c.daysUntilCalving,
      gestationDay: 0, // No disponible en la interfaz actual
    }
  })

  return {
    pregnantCount: stats.pregnantFemales || 0,
    upcomingCalvings: calvingPreviews,
    conceptionRate: stats.conceptionRate || 0,
    servicesThisMonth: stats.servicesThisMonth || 0,
    heatDetectionPending: stats.awaitingDiagnosis || 0,
    averageDaysOpen: stats.avgDaysOpen || 0,
  }
}

// ============================================
// Health Summary
// ============================================

/**
 * Obtiene resumen de salud para el dashboard
 */
export async function getHealthSummary(_companyId: string): Promise<HealthSummary> {
  await new Promise((resolve) => setTimeout(resolve, 200))

  // Mock data - implementar con datos reales del módulo de salud
  const activeIssues: HealthIssue[] = [
    {
      type: 'treatment',
      animalId: 'animal-1',
      identifier: 'Vaca #234',
      description: 'Tratamiento antibiótico activo',
      daysRemaining: 3,
      severity: 'warning',
    },
    {
      type: 'withdrawal',
      animalId: 'animal-2',
      identifier: 'Vaca #156',
      description: 'Tiempo de retiro de leche',
      daysRemaining: 2,
      severity: 'critical',
    },
  ]

  const animalsInTreatment = 3
  const animalsWithWithdrawal = 2
  const healthScore = Math.max(0, 100 - (animalsInTreatment * 10 + animalsWithWithdrawal * 15))

  return {
    animalsInTreatment,
    animalsWithWithdrawal,
    healthScore,
    activeIssues,
    upcomingVaccinations: 5,
    recentDiagnosis: 2,
  }
}

// ============================================
// Inventory Summary
// ============================================

/**
 * Obtiene resumen de inventario para el dashboard
 */
export async function getInventorySummary(_companyId: string): Promise<InventorySummary> {
  await new Promise((resolve) => setTimeout(resolve, 150))

  // Mock data - implementar con datos reales del módulo de inventario
  return {
    lowStockCount: 4,
    criticalStockCount: 1,
    totalValue: 15420,
    recentUsage: 320,
    topLowStockItems: [
      {
        id: '1',
        name: 'Antibiótico XYZ',
        currentStock: 2,
        minStock: 10,
        unit: 'frascos',
      },
      {
        id: '2',
        name: 'Vitamina B12',
        currentStock: 5,
        minStock: 15,
        unit: 'ampolletas',
      },
      {
        id: '3',
        name: 'Sales minerales',
        currentStock: 8,
        minStock: 20,
        unit: 'kg',
      },
    ],
  }
}

// ============================================
// Movements Summary
// ============================================

/**
 * Obtiene resumen de movimientos para el dashboard
 */
export async function getMovementsSummary(_companyId: string): Promise<MovementsSummary> {
  await new Promise((resolve) => setTimeout(resolve, 150))

  // Mock data - implementar con datos reales del módulo de movimientos
  const recentMovements: MovementPreview[] = [
    {
      id: '1',
      type: 'pasture',
      animalCount: 12,
      originName: 'Potrero A',
      destinationName: 'Potrero B',
      executedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: '2',
      type: 'herd_in',
      animalCount: 3,
      originName: 'Finca Externa',
      destinationName: 'Finca Principal',
      executedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    },
  ]

  const pastureStatus: PastureStatus[] = [
    {
      id: '1',
      name: 'Potrero A',
      currentLoad: 45,
      capacity: 40,
      utilizationPercent: 112,
      status: 'over',
    },
    {
      id: '2',
      name: 'Potrero B',
      currentLoad: 28,
      capacity: 35,
      utilizationPercent: 80,
      status: 'optimal',
    },
    {
      id: '3',
      name: 'Potrero C',
      currentLoad: 8,
      capacity: 30,
      utilizationPercent: 27,
      status: 'under',
    },
  ]

  return {
    last24hCount: 3,
    thisWeekCount: 18,
    overCapacityCount: 1,
    underUtilizedCount: 2,
    recentMovements,
    pastureStatus,
  }
}

// ============================================
// Critical Alerts
// ============================================

/**
 * RN-DASH-02: Obtiene top 5 alertas críticas ordenadas por prioridad
 */
export async function getCriticalAlerts(companyId: string): Promise<CriticalAlert[]> {
  const alerts = await getAlerts(companyId, {})

  // Filtrar solo críticas y advertencias
  const important = alerts.filter(a => 
    a.severity === 'critical' || a.severity === 'warning'
  )

  // Ordenar por severidad, urgencia y fecha
  const sorted = important.sort((a, b) => {
    // Primero por severidad
    if (a.severity !== b.severity) {
      return a.severity === 'critical' ? -1 : 1
    }
    // Luego por urgencia
    if (a.urgencyScore !== b.urgencyScore) {
      return b.urgencyScore - a.urgencyScore
    }
    // Finalmente por fecha (más reciente primero)
    return new Date(b.triggeredAt).getTime() - new Date(a.triggeredAt).getTime()
  })

  // Top 5
  return sorted.slice(0, 5).map(alert => {
    const triggeredDate = new Date(alert.triggeredAt)
    const now = new Date()
    const hoursAgo = Math.floor((now.getTime() - triggeredDate.getTime()) / (1000 * 60 * 60))

    return {
      id: alert.id,
      type: alert.type,
      severity: alert.severity as 'critical' | 'warning',
      title: alert.title,
      description: alert.message || alert.title, // Usar message como descripción
      triggeredAt: alert.triggeredAt,
      hoursAgo,
      relatedEntityType: alert.relatedEntityType,
      relatedEntityId: alert.relatedEntityId,
      relatedEntityName: alert.relatedEntityName,
      urgencyScore: alert.urgencyScore,
    }
  })
}

// ============================================
// Utility Functions
// ============================================

/**
 * RN-DASH-04: Genera saludo contextual basado en hora del día
 */
export function getGreeting(): { message: string; emoji: string } {
  const hour = new Date().getHours()
  
  if (hour >= 5 && hour < 12) {
    return { message: 'Buenos días', emoji: '🌅' }
  }
  if (hour >= 12 && hour < 19) {
    return { message: 'Buenas tardes', emoji: '☀️' }
  }
  if (hour >= 19 && hour < 22) {
    return { message: 'Buenas noches', emoji: '🌙' }
  }
  return { message: 'Buenas noches', emoji: '⭐' }
}

/**
 * Formatea tiempo relativo (hace X horas/minutos)
 */
export function formatTimeAgo(date: string): string {
  const now = new Date()
  const past = new Date(date)
  const diffMs = now.getTime() - past.getTime()
  const diffMins = Math.floor(diffMs / (1000 * 60))
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffMins < 1) return 'Ahora'
  if (diffMins < 60) return `Hace ${diffMins}m`
  if (diffHours < 24) return `Hace ${diffHours}h`
  if (diffDays === 1) return 'Ayer'
  if (diffDays < 7) return `Hace ${diffDays} días`
  return past.toLocaleDateString('es-ES', { month: 'short', day: 'numeric' })
}
