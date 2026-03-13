/**
 * React Query Keys Factory
 * 
 * Centralized query key management for cache invalidation
 */

import type {
  MilkingSession,
  LactationStatus,
  AlertType,
  AlertSeverity,
} from '../types'

/**
 * Query Keys Factory
 * Organized by domain entity
 */
export const milkQueryKeys = {
  // Milk Records
  all: ['milk'] as const,
  records: () => [...milkQueryKeys.all, 'records'] as const,
  recordList: (companyId: string, filters?: Record<string, unknown>) =>
    [...milkQueryKeys.records(), companyId, filters] as const,
  recordDetail: (id: string, companyId: string) =>
    [...milkQueryKeys.records(), companyId, id] as const,
  recordsByAnimal: (animalId: string, companyId: string, startDate?: string, endDate?: string) =>
    [...milkQueryKeys.records(), 'animal', companyId, animalId, { startDate, endDate }] as const,
  recordsBySession: (session: MilkingSession, companyId: string, date?: string) =>
    [...milkQueryKeys.records(), 'session', companyId, session, date] as const,
  lastRecord: (animalId: string, companyId: string) =>
    [...milkQueryKeys.records(), 'last', companyId, animalId] as const,

  // Daily Production
  dailyProduction: () => [...milkQueryKeys.all, 'daily-production'] as const,
  dailyProductionList: (companyId: string, filters?: Record<string, unknown>) =>
    [...milkQueryKeys.dailyProduction(), companyId, filters] as const,
  dailyProductionByAnimal: (animalId: string, companyId: string, startDate?: string, endDate?: string) =>
    [...milkQueryKeys.dailyProduction(), 'animal', companyId, animalId, { startDate, endDate }] as const,
  dailyProductionByDate: (date: string, companyId: string) =>
    [...milkQueryKeys.dailyProduction(), 'date', companyId, date] as const,
  recentProduction: (companyId: string, days: number, animalId?: string) =>
    [...milkQueryKeys.dailyProduction(), 'recent', companyId, days, animalId] as const,

  // Lactation Cycles
  lactationCycles: () => [...milkQueryKeys.all, 'lactation-cycles'] as const,
  cycleList: (companyId: string, animalId?: string, status?: LactationStatus) =>
    [...milkQueryKeys.lactationCycles(), companyId, { animalId, status }] as const,
  cycleDetail: (id: string, companyId: string) =>
    [...milkQueryKeys.lactationCycles(), companyId, id] as const,
  currentCycle: (animalId: string, companyId: string) =>
    [...milkQueryKeys.lactationCycles(), 'current', companyId, animalId] as const,
  cycleHistory: (animalId: string, companyId: string) =>
    [...milkQueryKeys.lactationCycles(), 'history', companyId, animalId] as const,
  cycleComparison: (animalId: string, companyId: string) =>
    [...milkQueryKeys.lactationCycles(), 'comparison', companyId, animalId] as const,
  cyclesWithMastitis: (companyId: string) =>
    [...milkQueryKeys.lactationCycles(), 'mastitis', companyId] as const,
  cyclesNearDryDate: (companyId: string, daysThreshold: number) =>
    [...milkQueryKeys.lactationCycles(), 'near-dry', companyId, daysThreshold] as const,

  // Alerts
  alerts: () => [...milkQueryKeys.all, 'alerts'] as const,
  alertList: (
    companyId: string,
    animalId?: string,
    type?: AlertType,
    severity?: AlertSeverity,
    acknowledged?: boolean,
    resolved?: boolean
  ) => [...milkQueryKeys.alerts(), companyId, { animalId, type, severity, acknowledged, resolved }] as const,
  activeAlerts: (companyId: string) =>
    [...milkQueryKeys.alerts(), 'active', companyId] as const,
  criticalAlerts: (companyId: string) =>
    [...milkQueryKeys.alerts(), 'critical', companyId] as const,
  alertCounts: (companyId: string) =>
    [...milkQueryKeys.alerts(), 'counts', companyId] as const,

  // Statistics
  stats: () => [...milkQueryKeys.all, 'stats'] as const,
  productionStats: (companyId: string, startDate?: string, endDate?: string) =>
    [...milkQueryKeys.stats(), 'production', companyId, { startDate, endDate }] as const,
  productionTrend: (companyId: string, days: number) =>
    [...milkQueryKeys.stats(), 'trend', companyId, days] as const,
  animalsEfficiency: (companyId: string) =>
    [...milkQueryKeys.stats(), 'efficiency', companyId] as const,
  milkingAnimals: (companyId: string) =>
    [...milkQueryKeys.stats(), 'milking-animals', companyId] as const,
  economicAnalysis: (companyId: string, pricePerLiter: number, startDate?: string, endDate?: string) =>
    [...milkQueryKeys.stats(), 'economic', companyId, pricePerLiter, { startDate, endDate }] as const,
  healthAnalysis: (companyId: string) =>
    [...milkQueryKeys.stats(), 'health', companyId] as const,
} as const

/**
 * Helper para invalidar todas las queries de un animal
 */
export function getAnimalQueryKeys(animalId: string, companyId: string) {
  return {
    records: milkQueryKeys.recordsByAnimal(animalId, companyId),
    dailyProduction: milkQueryKeys.dailyProductionByAnimal(animalId, companyId),
    currentCycle: milkQueryKeys.currentCycle(animalId, companyId),
    cycleHistory: milkQueryKeys.cycleHistory(animalId, companyId),
    alerts: milkQueryKeys.alertList(companyId, animalId),
  }
}
