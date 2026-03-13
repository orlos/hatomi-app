/**
 * Dashboard Module - Hooks
 * 
 * React Query hooks para el dashboard
 */

import { useQuery, type UseQueryOptions } from '@tanstack/react-query'
import { dashboardKeys } from './query-keys'
import type {
  DashboardStats,
  ProductionSummary,
  ReproductionSummary,
  HealthSummary,
  InventorySummary,
  MovementsSummary,
  CriticalAlert,
} from '../types'
import {
  getDashboardStats,
  getProductionSummary,
  getReproductionSummary,
  getHealthSummary,
  getInventorySummary,
  getMovementsSummary,
  getCriticalAlerts,
} from '../services/dashboard-service'

// ============================================
// Main Dashboard Stats
// ============================================

/**
 * RN-DASH-03: Hook para obtener estadísticas principales del dashboard
 * Refetch automático cada 5 minutos
 */
export function useDashboardStats(
  companyId: string,
  options?: Omit<UseQueryOptions<DashboardStats, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: dashboardKeys.stats(companyId),
    queryFn: () => getDashboardStats(companyId),
    enabled: !!companyId,
    staleTime: 1000 * 60 * 2, // 2 minutos
    refetchInterval: 1000 * 60 * 5, // 5 minutos
    ...options,
  })
}

// ============================================
// Module Summaries
// ============================================

/**
 * Hook para obtener resumen de producción
 */
export function useProductionSummary(
  companyId: string,
  options?: Omit<UseQueryOptions<ProductionSummary, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: dashboardKeys.production(companyId),
    queryFn: () => getProductionSummary(companyId),
    enabled: !!companyId,
    staleTime: 1000 * 60 * 2,
    ...options,
  })
}

/**
 * Hook para obtener resumen reproductivo
 */
export function useReproductionSummary(
  companyId: string,
  options?: Omit<UseQueryOptions<ReproductionSummary, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: dashboardKeys.reproduction(companyId),
    queryFn: () => getReproductionSummary(companyId),
    enabled: !!companyId,
    staleTime: 1000 * 60 * 5, // 5 minutos (más estable)
    ...options,
  })
}

/**
 * Hook para obtener resumen de salud
 */
export function useHealthSummary(
  companyId: string,
  options?: Omit<UseQueryOptions<HealthSummary, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: dashboardKeys.health(companyId),
    queryFn: () => getHealthSummary(companyId),
    enabled: !!companyId,
    staleTime: 1000 * 60 * 3,
    ...options,
  })
}

/**
 * Hook para obtener resumen de inventario
 */
export function useInventorySummary(
  companyId: string,
  options?: Omit<UseQueryOptions<InventorySummary, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: dashboardKeys.inventory(companyId),
    queryFn: () => getInventorySummary(companyId),
    enabled: !!companyId,
    staleTime: 1000 * 60 * 5,
    ...options,
  })
}

/**
 * Hook para obtener resumen de movimientos
 */
export function useMovementsSummary(
  companyId: string,
  options?: Omit<UseQueryOptions<MovementsSummary, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: dashboardKeys.movements(companyId),
    queryFn: () => getMovementsSummary(companyId),
    enabled: !!companyId,
    staleTime: 1000 * 60 * 3,
    ...options,
  })
}

// ============================================
// Critical Alerts
// ============================================

/**
 * RN-DASH-02: Hook para obtener alertas críticas (top 5)
 */
export function useCriticalAlerts(
  companyId: string,
  options?: Omit<UseQueryOptions<CriticalAlert[], Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: dashboardKeys.criticalAlerts(companyId),
    queryFn: () => getCriticalAlerts(companyId),
    enabled: !!companyId,
    staleTime: 1000 * 60 * 1, // 1 minuto (más crítico)
    refetchInterval: 1000 * 60 * 2, // 2 minutos
    ...options,
  })
}
