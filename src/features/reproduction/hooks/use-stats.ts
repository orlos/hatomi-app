/**
 * Reproduction Module - Statistics Hooks
 * 
 * React Query hooks for reproductive statistics and analytics
 */

import { useQuery, type UseQueryOptions } from '@tanstack/react-query'
import { useCompany } from '@/features/auth/hooks/use-company'
import type { 
  ReproductiveStatistics, 
  CalvingPrediction, 
  ReproductiveEfficiency 
} from '../types'
import {
  getReproductiveStatistics,
  getCalvingPredictions,
  getReproductiveEfficiency,
  getReproductiveKPIs,
  getReproductiveAlerts,
  getServiceTrend,
  getBirthTrend,
} from '../services'
import { reproductionKeys } from './query-keys'

// ============================================
// Dashboard Statistics
// ============================================

/**
 * Hook para obtener estadísticas reproductivas completas
 * Usado en el dashboard principal
 */
export function useReproductiveStats(
  options?: Omit<UseQueryOptions<ReproductiveStatistics>, 'queryKey' | 'queryFn'>
) {
  const { currentCompanyId } = useCompany()

  return useQuery({
    queryKey: reproductionKeys.reproductiveStats(),
    queryFn: () => getReproductiveStatistics(currentCompanyId!),
    enabled: !!currentCompanyId,
    staleTime: 1000 * 60 * 5, // 5 minutos
    ...options,
  })
}

/**
 * Hook para obtener predicciones de parto
 * Alertas de hembras próximas a parir
 */
export function useCalvingPredictions(
  daysThreshold: number = 30,
  options?: Omit<UseQueryOptions<CalvingPrediction[]>, 'queryKey' | 'queryFn'>
) {
  const { currentCompanyId } = useCompany()

  return useQuery({
    queryKey: reproductionKeys.calvingPredictions(daysThreshold),
    queryFn: () => getCalvingPredictions(currentCompanyId!, daysThreshold),
    enabled: !!currentCompanyId,
    staleTime: 1000 * 60 * 10, // 10 minutos
    ...options,
  })
}

/**
 * Hook para obtener eficiencia reproductiva por hembra
 */
export function useReproductiveEfficiency(
  animalIds?: string[],
  options?: Omit<UseQueryOptions<ReproductiveEfficiency[]>, 'queryKey' | 'queryFn'>
) {
  const { currentCompanyId } = useCompany()

  return useQuery({
    queryKey: reproductionKeys.reproductiveEfficiency(animalIds),
    queryFn: () => getReproductiveEfficiency(currentCompanyId!, animalIds),
    enabled: !!currentCompanyId,
    staleTime: 1000 * 60 * 15, // 15 minutos
    ...options,
  })
}

/**
 * Hook para obtener KPIs reproductivos
 * Métricas clave de eficiencia
 */
export function useReproductiveKPIs(
  options?: Omit<UseQueryOptions<{
    conceptionRate: number
    calvingRate: number
    calfMortalityRate: number
    averageCalvingInterval: number
    averageDaysOpen: number
    servicesPerConception: number
  }>, 'queryKey' | 'queryFn'>
) {
  const { currentCompanyId } = useCompany()

  return useQuery({
    queryKey: reproductionKeys.reproductiveKPIs(),
    queryFn: () => getReproductiveKPIs(currentCompanyId!),
    enabled: !!currentCompanyId,
    staleTime: 1000 * 60 * 30, // 30 minutos
    ...options,
  })
}

/**
 * Hook para obtener alertas reproductivas activas
 */
export function useReproductiveAlerts(
  options?: Omit<UseQueryOptions<{
    critical: number
    warning: number
    info: number
    alerts: Array<{
      type: 'critical' | 'warning' | 'info'
      category: 'calving' | 'diagnosis' | 'service'
      message: string
      animalId?: string
      actionRequired?: string
    }>
  }>, 'queryKey' | 'queryFn'>
) {
  const { currentCompanyId } = useCompany()

  return useQuery({
    queryKey: reproductionKeys.reproductiveAlerts(),
    queryFn: () => getReproductiveAlerts(currentCompanyId!),
    enabled: !!currentCompanyId,
    staleTime: 1000 * 60 * 5, // 5 minutos
    refetchInterval: 1000 * 60 * 10, // Refetch cada 10 minutos
    ...options,
  })
}

// ============================================
// Trends & Analytics
// ============================================

/**
 * Hook para obtener tendencia de servicios (últimos 12 meses)
 */
export function useServiceTrend(
  options?: Omit<UseQueryOptions<Array<{
    month: string
    year: number
    count: number
  }>>, 'queryKey' | 'queryFn'>
) {
  const { currentCompanyId } = useCompany()

  return useQuery({
    queryKey: reproductionKeys.serviceTrend(),
    queryFn: () => getServiceTrend(currentCompanyId!),
    enabled: !!currentCompanyId,
    staleTime: 1000 * 60 * 60, // 1 hora
    ...options,
  })
}

/**
 * Hook para obtener tendencia de nacimientos (últimos 12 meses)
 */
export function useBirthTrend(
  options?: Omit<UseQueryOptions<Array<{
    month: string
    year: number
    count: number
  }>>, 'queryKey' | 'queryFn'>
) {
  const { currentCompanyId } = useCompany()

  return useQuery({
    queryKey: reproductionKeys.birthTrend(),
    queryFn: () => getBirthTrend(currentCompanyId!),
    enabled: !!currentCompanyId,
    staleTime: 1000 * 60 * 60, // 1 hora
    ...options,
  })
}
