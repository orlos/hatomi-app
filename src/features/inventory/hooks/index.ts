/**
 * Inventory Hooks
 * 
 * Central export point for all inventory React Query hooks
 */

// Query Keys
export { inventoryKeys } from './query-keys'

// Items Hooks
export {
  useInventoryItems,
  useInventoryItem,
  useLowStockItems,
  useOutOfStockItems,
  useItemsByCategory,
  useSearchItems,
  useItemsCountByStatus,
  useCreateItem,
  useUpdateItem,
  useDeleteItem,
  useOptimisticUpdateItem,
} from './use-inventory-items'

// Movements Hooks
export {
  useInventoryMovements,
  useMovement,
  useMovementsByItem,
  useRecentMovements,
  useMovementsByType,
  useLastMovementForItem,
  useMovementsCountByType,
  useCreateMovement,
  useUpdateMovement,
  useCorrectMovement,
  useOptimisticCreateMovement,
} from './use-movements'

// Alerts Hooks
export {
  useInventoryAlerts,
  useAlert,
  useActiveAlerts,
  useCriticalAlerts,
  useAlertsByType,
  useAlertsByItem,
  useAlertsCountBySeverity,
  useAlertsCountByType,
  useGenerateAlertsForItem,
  useGenerateAllAlerts,
  useAcknowledgeAlert,
  useResolveAlert,
  useBatchAcknowledgeAlerts,
  useBatchResolveAlerts,
} from './use-alerts'

// Statistics Hooks
export {
  useInventoryStatistics,
  useItemConsumption,
  useStockValueTrend,
  useDailyMovementSummary,
  useTopConsumedItems,
  useMovementValueByType,
  useItemsNeedingReorder,
  useStockoutPrediction,
  useDashboardData,
  useItemAnalysis,
} from './use-stats'

// Snapshots Hooks
export {
  useSnapshots,
  useLatestSnapshot,
  useSnapshotByDate,
  useRecentSnapshots,
  useValueTrend,
  useComparePeriodsValue,
  useLowStockDays,
  useCreateDailySnapshot,
  useCreateHistoricalSnapshots,
  useTrendAnalysis,
  usePeriodComparison,
} from './use-snapshots'
