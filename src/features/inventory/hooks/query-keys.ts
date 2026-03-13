/**
 * Query Keys Factory
 * 
 * Centraliza todas las keys de React Query para el módulo de inventario
 * Facilita la invalidación y gestión de cache
 */

import type { ItemFilters, MovementFilters, AlertFilters } from '../types'

export const inventoryKeys = {
  // Root
  all: ['inventory'] as const,
  
  // Items
  items: () => [...inventoryKeys.all, 'items'] as const,
  itemsList: (companyId: string, filters?: ItemFilters) =>
    [...inventoryKeys.items(), companyId, filters] as const,
  itemDetail: (id: string, companyId: string) =>
    [...inventoryKeys.items(), id, companyId] as const,
  itemsLowStock: (companyId: string) =>
    [...inventoryKeys.items(), companyId, 'low-stock'] as const,
  itemsOutOfStock: (companyId: string) =>
    [...inventoryKeys.items(), companyId, 'out-of-stock'] as const,
  itemsByCategory: (companyId: string, category: string) =>
    [...inventoryKeys.items(), companyId, 'category', category] as const,
  itemsSearch: (companyId: string, term: string) =>
    [...inventoryKeys.items(), companyId, 'search', term] as const,
  itemsCountByStatus: (companyId: string) =>
    [...inventoryKeys.items(), companyId, 'count-by-status'] as const,
  
  // Movements
  movements: () => [...inventoryKeys.all, 'movements'] as const,
  movementsList: (companyId: string, filters?: MovementFilters) =>
    [...inventoryKeys.movements(), companyId, filters] as const,
  movementDetail: (id: string, companyId: string) =>
    [...inventoryKeys.movements(), id, companyId] as const,
  movementsByItem: (itemId: string, companyId: string, limit?: number) =>
    [...inventoryKeys.movements(), 'by-item', itemId, companyId, limit] as const,
  recentMovements: (companyId: string, days: number, limit?: number) =>
    [...inventoryKeys.movements(), 'recent', companyId, days, limit] as const,
  movementsByType: (companyId: string, type: string, limit?: number) =>
    [...inventoryKeys.movements(), 'by-type', companyId, type, limit] as const,
  lastMovementForItem: (itemId: string, companyId: string) =>
    [...inventoryKeys.movements(), 'last', itemId, companyId] as const,
  movementsCountByType: (companyId: string, startDate?: string, endDate?: string) =>
    [...inventoryKeys.movements(), 'count-by-type', companyId, startDate, endDate] as const,
  
  // Alerts
  alerts: () => [...inventoryKeys.all, 'alerts'] as const,
  alertsList: (companyId: string, filters?: AlertFilters) =>
    [...inventoryKeys.alerts(), companyId, filters] as const,
  alertDetail: (id: string, companyId: string) =>
    [...inventoryKeys.alerts(), id, companyId] as const,
  activeAlerts: (companyId: string) =>
    [...inventoryKeys.alerts(), companyId, 'active'] as const,
  criticalAlerts: (companyId: string) =>
    [...inventoryKeys.alerts(), companyId, 'critical'] as const,
  alertsByType: (companyId: string, type: string) =>
    [...inventoryKeys.alerts(), companyId, 'by-type', type] as const,
  alertsByItem: (itemId: string, companyId: string) =>
    [...inventoryKeys.alerts(), 'by-item', itemId, companyId] as const,
  alertsCountBySeverity: (companyId: string) =>
    [...inventoryKeys.alerts(), companyId, 'count-by-severity'] as const,
  alertsCountByType: (companyId: string) =>
    [...inventoryKeys.alerts(), companyId, 'count-by-type'] as const,
  
  // Statistics
  stats: () => [...inventoryKeys.all, 'stats'] as const,
  inventoryStats: (companyId: string) =>
    [...inventoryKeys.stats(), companyId, 'inventory'] as const,
  itemConsumption: (itemId: string, companyId: string, days: number) =>
    [...inventoryKeys.stats(), 'consumption', itemId, companyId, days] as const,
  stockValueTrend: (companyId: string, days: number) =>
    [...inventoryKeys.stats(), 'value-trend', companyId, days] as const,
  dailyMovementSummary: (companyId: string, days: number) =>
    [...inventoryKeys.stats(), 'daily-summary', companyId, days] as const,
  topConsumedItems: (companyId: string, days: number, limit: number) =>
    [...inventoryKeys.stats(), 'top-consumed', companyId, days, limit] as const,
  movementValueByType: (companyId: string, days: number) =>
    [...inventoryKeys.stats(), 'value-by-type', companyId, days] as const,
  itemsNeedingReorder: (companyId: string, urgentOnly: boolean) =>
    [...inventoryKeys.stats(), 'needs-reorder', companyId, urgentOnly] as const,
  stockoutPrediction: (itemId: string, companyId: string) =>
    [...inventoryKeys.stats(), 'stockout-prediction', itemId, companyId] as const,
  
  // Snapshots
  snapshots: () => [...inventoryKeys.all, 'snapshots'] as const,
  snapshotsList: (companyId: string, startDate?: string, endDate?: string) =>
    [...inventoryKeys.snapshots(), companyId, startDate, endDate] as const,
  latestSnapshot: (companyId: string) =>
    [...inventoryKeys.snapshots(), companyId, 'latest'] as const,
  snapshotByDate: (companyId: string, date: string) =>
    [...inventoryKeys.snapshots(), companyId, 'by-date', date] as const,
  recentSnapshots: (companyId: string, days: number) =>
    [...inventoryKeys.snapshots(), companyId, 'recent', days] as const,
  valueTrend: (companyId: string, days: number) =>
    [...inventoryKeys.snapshots(), 'value-trend', companyId, days] as const,
  comparePeriodsValue: (companyId: string, period1Days: number, period2Days: number) =>
    [...inventoryKeys.snapshots(), 'compare-periods', companyId, period1Days, period2Days] as const,
  lowStockDays: (companyId: string, days: number) =>
    [...inventoryKeys.snapshots(), 'low-stock-days', companyId, days] as const,
}
