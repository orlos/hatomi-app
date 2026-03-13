/**
 * Inventory Statistics Hooks
 * 
 * React Query hooks para estadísticas y análisis de inventario
 */

import { useQuery } from '@tanstack/react-query'
import {
  getInventoryStatistics,
  calculateItemConsumption,
  getStockValueTrend,
  getDailyMovementSummary,
  getTopConsumedItems,
  getMovementValueByType,
  getItemsNeedingReorder,
  predictStockout,
} from '../services'
import { inventoryKeys } from './query-keys'

// ============================================
// Dashboard Statistics
// ============================================

/**
 * Hook para obtener estadísticas completas del inventario
 */
export function useInventoryStatistics(companyId: string) {
  return useQuery({
    queryKey: inventoryKeys.inventoryStats(companyId),
    queryFn: () => getInventoryStatistics(companyId),
    enabled: !!companyId,
    // Refetch cada 5 minutos
    refetchInterval: 300000,
  })
}

/**
 * Hook para obtener análisis de consumo de un item
 */
export function useItemConsumption(itemId: string, companyId: string, days: number = 30) {
  return useQuery({
    queryKey: inventoryKeys.itemConsumption(itemId, companyId, days),
    queryFn: () => calculateItemConsumption(itemId, companyId, days),
    enabled: !!itemId && !!companyId,
  })
}

/**
 * Hook para obtener tendencia de valor del inventario
 */
export function useStockValueTrend(companyId: string, days: number = 30) {
  return useQuery({
    queryKey: inventoryKeys.stockValueTrend(companyId, days),
    queryFn: () => getStockValueTrend(companyId, days),
    enabled: !!companyId,
  })
}

/**
 * Hook para obtener resumen diario de movimientos
 */
export function useDailyMovementSummary(companyId: string, days: number = 30) {
  return useQuery({
    queryKey: inventoryKeys.dailyMovementSummary(companyId, days),
    queryFn: () => getDailyMovementSummary(companyId, days),
    enabled: !!companyId,
  })
}

/**
 * Hook para obtener items más consumidos
 */
export function useTopConsumedItems(
  companyId: string,
  days: number = 30,
  limit: number = 10
) {
  return useQuery({
    queryKey: inventoryKeys.topConsumedItems(companyId, days, limit),
    queryFn: () => getTopConsumedItems(companyId, days, limit),
    enabled: !!companyId,
  })
}

/**
 * Hook para obtener valor de movimientos por tipo
 */
export function useMovementValueByType(companyId: string, days: number = 30) {
  return useQuery({
    queryKey: inventoryKeys.movementValueByType(companyId, days),
    queryFn: () => getMovementValueByType(companyId, days),
    enabled: !!companyId,
  })
}

/**
 * Hook para obtener items que necesitan reorden
 */
export function useItemsNeedingReorder(companyId: string, urgentOnly: boolean = false) {
  return useQuery({
    queryKey: inventoryKeys.itemsNeedingReorder(companyId, urgentOnly),
    queryFn: () => getItemsNeedingReorder(companyId, urgentOnly),
    enabled: !!companyId,
    // Refetch cada 10 minutos
    refetchInterval: 600000,
  })
}

/**
 * Hook para obtener predicción de stockout de un item
 */
export function useStockoutPrediction(itemId: string, companyId: string) {
  return useQuery({
    queryKey: inventoryKeys.stockoutPrediction(itemId, companyId),
    queryFn: () => predictStockout(itemId, companyId),
    enabled: !!itemId && !!companyId,
  })
}

// ============================================
// Composite Hooks
// ============================================

/**
 * Hook para obtener datos completos del dashboard
 */
export function useDashboardData(companyId: string) {
  const stats = useInventoryStatistics(companyId)
  const valueTrend = useStockValueTrend(companyId, 30)
  const topConsumed = useTopConsumedItems(companyId, 30, 5)
  const needsReorder = useItemsNeedingReorder(companyId, true)

  return {
    stats,
    valueTrend,
    topConsumed,
    needsReorder,
    isLoading:
      stats.isLoading ||
      valueTrend.isLoading ||
      topConsumed.isLoading ||
      needsReorder.isLoading,
    isError:
      stats.isError ||
      valueTrend.isError ||
      topConsumed.isError ||
      needsReorder.isError,
  }
}

/**
 * Hook para obtener análisis completo de un item
 */
export function useItemAnalysis(itemId: string, companyId: string) {
  const consumption = useItemConsumption(itemId, companyId, 30)
  const prediction = useStockoutPrediction(itemId, companyId)

  return {
    consumption,
    prediction,
    isLoading: consumption.isLoading || prediction.isLoading,
    isError: consumption.isError || prediction.isError,
  }
}
