/**
 * Milk Module Hooks
 * 
 * Central export point for all React Query hooks
 */

// Query Keys
export { milkQueryKeys, getAnimalQueryKeys } from './query-keys'

// Milk Records Hooks
export {
  useMilkRecords,
  useMilkRecord,
  useMilkRecordsByAnimal,
  useMilkRecordsBySession,
  useLastMilkRecord,
  useHasRecordForSession,
  useCreateMilkRecord,
  useQuickRecord,
  useUpdateMilkRecord,
  useDeleteMilkRecord,
} from './use-milk-records'

// Daily Production Hooks
export {
  useDailyProduction,
  useDailyProductionByAnimal,
  useDailyProductionByDate,
  useRecentProduction,
  useTotalProduction,
  useAverageDaily,
  useProductionBySession,
  useLowProductionDays,
  useDaysWithAbnormalities,
  useCompareProduction,
} from './use-daily-production'

// Lactation Cycles Hooks
export {
  useLactationCycles,
  useCurrentLactationCycle,
  useLactationCycle,
  useLactationHistory,
  useCompareAnimalCycles,
  useCyclesWithMastitis,
  useCyclesNearDryDate,
  useCreateLactationCycle,
  useUpdateLactationCycleStats,
  useCompleteLactationCycle,
  useMarkMastitis,
} from './use-lactation-cycles'

// Alerts Hooks
export {
  useAlerts,
  useActiveAlerts,
  useCriticalAlerts,
  useAlertCounts,
  useAcknowledgeAlert,
  useResolveAlert,
  useDeleteAlert,
} from './use-alerts'

// Statistics Hooks
export {
  useProductionStatistics,
  useProductionTrend,
  useAnimalsEfficiency,
  useMilkingAnimals,
  useCompareProductionPeriods,
  useEconomicAnalysis,
  useHealthAnalysis,
} from './use-stats'
