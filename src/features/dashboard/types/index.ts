/**
 * Dashboard Module - Types
 * 
 * Interfaces y tipos para el dashboard principal
 */

// ============================================
// Main Dashboard Stats
// ============================================

export type TrendDirection = 'up' | 'down' | 'stable'

export interface DashboardStats {
  companyId: string
  timestamp: string
  
  // Overall Score
  operationScore: number // 0-100 calculado
  scoreBreakdown: {
    alerts: number
    production: number
    health: number
    reproduction: number
  }
  
  // General Counts
  totalAnimals: number
  activeAnimals: number
  criticalAlerts: number
  warningAlerts: number
  pendingTasks: number
  
  // Production
  todayProduction: number // litros
  yesterdayProduction: number
  weekAverage: number
  productionTrend: TrendDirection
  productionChange: number // percentage
  
  // Reproduction
  pregnantCount: number
  upcomingCalvings: number // próximos 30 días
  conceptionRate: number
  servicesThisMonth: number
  
  // Health
  animalsInTreatment: number
  animalsWithWithdrawal: number
  healthScore: number // 0-100
  activeTreatments: number
  
  // Inventory
  lowStockItems: number
  criticalStockItems: number
  totalStockValue: number
  
  // Movements
  recentMovementsCount: number // últimas 24h
  pasturesOverCapacity: number
  pasturesUnderUtilized: number
}

// ============================================
// Module Summary Cards
// ============================================

export interface ProductionSummary {
  todayLiters: number
  weekAverage: number
  monthTotal: number
  trend: TrendDirection
  changePercent: number
  animalsInMilk: number
  topProducers: Array<{
    animalId: string
    identifier: string
    liters: number
  }>
  sparklineData: Array<{ date: string; value: number }>
}

export interface ReproductionSummary {
  pregnantCount: number
  upcomingCalvings: CalvingPreview[]
  conceptionRate: number
  servicesThisMonth: number
  heatDetectionPending: number
  averageDaysOpen: number
}

export interface CalvingPreview {
  animalId: string
  identifier: string
  expectedDate: string
  daysUntil: number
  gestationDay: number
}

export interface HealthSummary {
  animalsInTreatment: number
  animalsWithWithdrawal: number
  healthScore: number
  activeIssues: HealthIssue[]
  upcomingVaccinations: number
  recentDiagnosis: number
}

export interface HealthIssue {
  type: 'treatment' | 'withdrawal' | 'diagnosis' | 'vaccination'
  animalId: string
  identifier: string
  description: string
  daysRemaining?: number
  severity: 'critical' | 'warning' | 'info'
}

export interface InventorySummary {
  lowStockCount: number
  criticalStockCount: number
  totalValue: number
  recentUsage: number
  topLowStockItems: Array<{
    id: string
    name: string
    currentStock: number
    minStock: number
    unit: string
  }>
}

export interface MovementsSummary {
  last24hCount: number
  thisWeekCount: number
  overCapacityCount: number
  underUtilizedCount: number
  recentMovements: MovementPreview[]
  pastureStatus: PastureStatus[]
}

export interface MovementPreview {
  id: string
  type: 'pasture' | 'farm' | 'herd_in' | 'herd_out'
  animalCount: number
  originName: string
  destinationName: string
  executedAt: string
}

export interface PastureStatus {
  id: string
  name: string
  currentLoad: number
  capacity: number
  utilizationPercent: number
  status: 'over' | 'optimal' | 'under'
}

// ============================================
// Alert Summaries
// ============================================

export interface CriticalAlert {
  id: string
  type: string
  severity: 'critical' | 'warning'
  title: string
  description: string
  triggeredAt: string
  hoursAgo: number
  relatedEntityType?: string
  relatedEntityId?: string
  relatedEntityName?: string
  urgencyScore: number
}

// ============================================
// Quick Actions
// ============================================

export interface QuickAction {
  id: string
  label: string
  icon: string // emoji
  route: string
  color: string
  description?: string
}

// ============================================
// Time-based Greetings
// ============================================

export type TimeOfDay = 'morning' | 'afternoon' | 'evening' | 'night'

export interface Greeting {
  message: string
  emoji: string
  timeOfDay: TimeOfDay
}

// ============================================
// Dashboard Sections
// ============================================

export interface DashboardSection {
  id: string
  title: string
  icon: string
  visible: boolean
  order: number
}

// ============================================
// DTOs
// ============================================

export interface GetDashboardStatsDTO {
  companyId: string
  includeProduction?: boolean
  includeReproduction?: boolean
  includeHealth?: boolean
  includeInventory?: boolean
  includeMovements?: boolean
}

export interface RefreshDashboardDTO {
  companyId: string
  forceRefresh?: boolean
}
