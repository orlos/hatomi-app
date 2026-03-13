/**
 * Inventory Snapshots Hooks
 * 
 * React Query hooks para snapshots diarios de inventario
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  createDailySnapshot,
  createHistoricalSnapshots,
  getSnapshots,
  getLatestSnapshot,
  getSnapshotByDate,
  getRecentSnapshots,
  getValueTrend,
  comparePeriodsValue,
  getLowStockDays,
} from '../services'
import { inventoryKeys } from './query-keys'

// ============================================
// Query Hooks
// ============================================

/**
 * Hook para obtener snapshots en un rango de fechas
 */
export function useSnapshots(
  companyId: string,
  startDate?: string,
  endDate?: string
) {
  return useQuery({
    queryKey: inventoryKeys.snapshotsList(companyId, startDate, endDate),
    queryFn: () => getSnapshots(companyId, startDate, endDate),
    enabled: !!companyId,
  })
}

/**
 * Hook para obtener el snapshot más reciente
 */
export function useLatestSnapshot(companyId: string) {
  return useQuery({
    queryKey: inventoryKeys.latestSnapshot(companyId),
    queryFn: () => getLatestSnapshot(companyId),
    enabled: !!companyId,
    // Refetch cada hora
    refetchInterval: 3600000,
  })
}

/**
 * Hook para obtener snapshot de una fecha específica
 */
export function useSnapshotByDate(companyId: string, date: string) {
  return useQuery({
    queryKey: inventoryKeys.snapshotByDate(companyId, date),
    queryFn: () => getSnapshotByDate(companyId, date),
    enabled: !!companyId && !!date,
  })
}

/**
 * Hook para obtener snapshots recientes
 */
export function useRecentSnapshots(companyId: string, days: number = 30) {
  return useQuery({
    queryKey: inventoryKeys.recentSnapshots(companyId, days),
    queryFn: () => getRecentSnapshots(companyId, days),
    enabled: !!companyId,
  })
}

/**
 * Hook para obtener tendencia de valor
 */
export function useValueTrend(companyId: string, days: number = 30) {
  return useQuery({
    queryKey: inventoryKeys.valueTrend(companyId, days),
    queryFn: () => getValueTrend(companyId, days),
    enabled: !!companyId,
  })
}

/**
 * Hook para comparar períodos
 */
export function useComparePeriodsValue(
  companyId: string,
  period1Days: number = 30,
  period2Days: number = 30
) {
  return useQuery({
    queryKey: inventoryKeys.comparePeriodsValue(companyId, period1Days, period2Days),
    queryFn: () => comparePeriodsValue(companyId, period1Days, period2Days),
    enabled: !!companyId,
  })
}

/**
 * Hook para obtener días con stock bajo
 */
export function useLowStockDays(companyId: string, days: number = 30) {
  return useQuery({
    queryKey: inventoryKeys.lowStockDays(companyId, days),
    queryFn: () => getLowStockDays(companyId, days),
    enabled: !!companyId,
  })
}

// ============================================
// Mutation Hooks
// ============================================

/**
 * Hook para crear un snapshot diario
 */
export function useCreateDailySnapshot(companyId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (date?: string) => createDailySnapshot(companyId, date),
    onSuccess: () => {
      // Invalidar queries de snapshots
      queryClient.invalidateQueries({ queryKey: inventoryKeys.snapshots() })
    },
  })
}

/**
 * Hook para crear snapshots históricos
 */
export function useCreateHistoricalSnapshots(companyId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ startDate, endDate }: { startDate: string; endDate: string }) =>
      createHistoricalSnapshots(companyId, startDate, endDate),
    onSuccess: () => {
      // Invalidar queries de snapshots
      queryClient.invalidateQueries({ queryKey: inventoryKeys.snapshots() })
    },
  })
}

// ============================================
// Composite Hooks
// ============================================

/**
 * Hook para obtener análisis completo de tendencias
 */
export function useTrendAnalysis(companyId: string, days: number = 30) {
  const snapshots = useRecentSnapshots(companyId, days)
  const valueTrend = useValueTrend(companyId, days)
  const lowStockDays = useLowStockDays(companyId, days)

  return {
    snapshots,
    valueTrend,
    lowStockDays,
    isLoading:
      snapshots.isLoading || valueTrend.isLoading || lowStockDays.isLoading,
    isError: snapshots.isError || valueTrend.isError || lowStockDays.isError,
  }
}

/**
 * Hook para obtener comparación de períodos
 */
export function usePeriodComparison(companyId: string) {
  // Comparar últimos 30 días vs 30 días anteriores
  const comparison = useComparePeriodsValue(companyId, 30, 30)
  const currentTrend = useValueTrend(companyId, 30)

  return {
    comparison,
    currentTrend,
    isLoading: comparison.isLoading || currentTrend.isLoading,
    isError: comparison.isError || currentTrend.isError,
  }
}
