/**
 * Statistics Hooks
 * 
 * React Query hooks for production statistics and analysis
 */

import { useQuery, type UseQueryOptions } from '@tanstack/react-query'
import { useCompany } from '@/features/auth/hooks/use-company'
import { milkQueryKeys } from './query-keys'
import type { ProductionStatistics, ProductionTrend, AnimalEfficiency, MilkingAnimal } from '../types'
import {
  getProductionStatistics,
  getProductionTrend,
  getAnimalsEfficiency,
  getMilkingAnimals,
  compareProductionPeriods,
  getEconomicAnalysis,
  getHealthAnalysis,
} from '../services'

// ============================================
// Dashboard Statistics
// ============================================

/**
 * Hook para obtener estadísticas de producción
 * Para el dashboard principal
 */
export function useProductionStatistics(
  startDate?: string,
  endDate?: string,
  options?: Omit<UseQueryOptions<ProductionStatistics, Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: milkQueryKeys.productionStats(company?.id || '', startDate, endDate),
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return getProductionStatistics(company.id, startDate, endDate)
    },
    enabled: !!company?.id,
    staleTime: 1000 * 60 * 2, // 2 minutes
    ...options,
  })
}

/**
 * Hook para obtener tendencia de producción
 * Para gráficas de dashboard
 */
export function useProductionTrend(
  days: number = 30,
  options?: Omit<UseQueryOptions<ProductionTrend[], Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: milkQueryKeys.productionTrend(company?.id || '', days),
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return getProductionTrend(company.id, days)
    },
    enabled: !!company?.id,
    staleTime: 1000 * 60 * 5, // 5 minutes
    ...options,
  })
}

/**
 * Hook para obtener eficiencia de animales
 * Para análisis de rendimiento
 */
export function useAnimalsEfficiency(
  options?: Omit<UseQueryOptions<AnimalEfficiency[], Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: milkQueryKeys.animalsEfficiency(company?.id || ''),
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return getAnimalsEfficiency(company.id)
    },
    enabled: !!company?.id,
    staleTime: 1000 * 60 * 5,
    ...options,
  })
}

/**
 * Hook para obtener estado de animales en ordeño
 */
export function useMilkingAnimals(
  options?: Omit<UseQueryOptions<MilkingAnimal[], Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: milkQueryKeys.milkingAnimals(company?.id || ''),
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return getMilkingAnimals(company.id)
    },
    enabled: !!company?.id,
    staleTime: 1000 * 60 * 5,
    ...options,
  })
}

// ============================================
// Comparisons & Analysis
// ============================================

/**
 * Hook para comparar producción de dos períodos
 */
export function useCompareProductionPeriods(
  period1Start: string,
  period1End: string,
  period2Start: string,
  period2End: string,
  options?: Omit<UseQueryOptions<any, Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: [
      ...milkQueryKeys.stats(),
      'compare-periods',
      company?.id,
      { period1Start, period1End, period2Start, period2End },
    ],
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return compareProductionPeriods(company.id, period1Start, period1End, period2Start, period2End)
    },
    enabled: !!company?.id && !!period1Start && !!period1End && !!period2Start && !!period2End,
    ...options,
  })
}

/**
 * Hook para obtener análisis económico
 * RN-08: Cálculo de ingresos
 */
export function useEconomicAnalysis(
  pricePerLiter: number,
  startDate?: string,
  endDate?: string,
  options?: Omit<UseQueryOptions<any, Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: milkQueryKeys.economicAnalysis(company?.id || '', pricePerLiter, startDate, endDate),
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return getEconomicAnalysis(company.id, pricePerLiter, startDate, endDate)
    },
    enabled: !!company?.id && pricePerLiter > 0,
    staleTime: 1000 * 60 * 10, // 10 minutes
    ...options,
  })
}

/**
 * Hook para obtener análisis de salud del hato
 */
export function useHealthAnalysis(
  options?: Omit<UseQueryOptions<any, Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: milkQueryKeys.healthAnalysis(company?.id || ''),
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return getHealthAnalysis(company.id)
    },
    enabled: !!company?.id,
    staleTime: 1000 * 60 * 5,
    ...options,
  })
}
