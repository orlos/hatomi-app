/**
 * Daily Production Hooks
 * 
 * React Query hooks for daily production aggregations
 */

import { useQuery, type UseQueryOptions } from '@tanstack/react-query'
import { useCompany } from '@/features/auth/hooks/use-company'
import { milkQueryKeys } from './query-keys'
import type { DailyProduction, DailyProductionFilters } from '../types'
import {
  getDailyProduction,
  getDailyProductionByAnimal,
  getDailyProductionByDate,
  getTotalProduction,
  getAverageDaily,
  getProductionBySession,
  getLowProductionDays,
  getDaysWithAbnormalities,
  compareProduction,
  getRecentProduction,
} from '../services'

// ============================================
// Queries
// ============================================

/**
 * Hook para obtener producción diaria con filtros
 */
export function useDailyProduction(
  filters?: DailyProductionFilters,
  options?: Omit<UseQueryOptions<DailyProduction[], Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: milkQueryKeys.dailyProductionList(company?.id || '', filters),
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return getDailyProduction(company.id, filters)
    },
    enabled: !!company?.id,
    ...options,
  })
}

/**
 * Hook para obtener producción diaria de un animal
 */
export function useDailyProductionByAnimal(
  animalId: string,
  startDate?: string,
  endDate?: string,
  options?: Omit<UseQueryOptions<DailyProduction[], Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: milkQueryKeys.dailyProductionByAnimal(animalId, company?.id || '', startDate, endDate),
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return getDailyProductionByAnimal(animalId, company.id, startDate, endDate)
    },
    enabled: !!company?.id && !!animalId,
    ...options,
  })
}

/**
 * Hook para obtener producción de una fecha específica
 */
export function useDailyProductionByDate(
  date: string,
  options?: Omit<UseQueryOptions<DailyProduction[], Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: milkQueryKeys.dailyProductionByDate(date, company?.id || ''),
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return getDailyProductionByDate(date, company.id)
    },
    enabled: !!company?.id && !!date,
    ...options,
  })
}

/**
 * Hook para obtener producción reciente (últimos N días)
 * RN-05: Cálculo de promedio
 */
export function useRecentProduction(
  days: number = 7,
  animalId?: string,
  options?: Omit<UseQueryOptions<any, Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: milkQueryKeys.recentProduction(company?.id || '', days, animalId),
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return getRecentProduction(company.id, days, animalId)
    },
    enabled: !!company?.id,
    staleTime: 1000 * 60 * 5, // 5 minutes
    ...options,
  })
}

/**
 * Hook para obtener total de producción en un período
 */
export function useTotalProduction(
  startDate?: string,
  endDate?: string,
  animalId?: string,
  options?: Omit<UseQueryOptions<number, Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: [...milkQueryKeys.dailyProduction(), 'total', company?.id, { startDate, endDate, animalId }],
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return getTotalProduction(company.id, startDate, endDate, animalId)
    },
    enabled: !!company?.id,
    ...options,
  })
}

/**
 * Hook para obtener promedio diario
 * RN-05: Solo días con registro
 */
export function useAverageDaily(
  startDate?: string,
  endDate?: string,
  animalId?: string,
  options?: Omit<UseQueryOptions<number, Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: [...milkQueryKeys.dailyProduction(), 'average', company?.id, { startDate, endDate, animalId }],
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return getAverageDaily(company.id, startDate, endDate, animalId)
    },
    enabled: !!company?.id,
    ...options,
  })
}

/**
 * Hook para obtener producción por sesión
 */
export function useProductionBySession(
  startDate?: string,
  endDate?: string,
  options?: Omit<UseQueryOptions<any, Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: [...milkQueryKeys.dailyProduction(), 'by-session', company?.id, { startDate, endDate }],
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return getProductionBySession(company.id, startDate, endDate)
    },
    enabled: !!company?.id,
    ...options,
  })
}

/**
 * Hook para obtener días con producción baja
 */
export function useLowProductionDays(
  threshold: number,
  startDate?: string,
  endDate?: string,
  animalId?: string,
  options?: Omit<UseQueryOptions<DailyProduction[], Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: [...milkQueryKeys.dailyProduction(), 'low', company?.id, threshold, { startDate, endDate, animalId }],
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return getLowProductionDays(company.id, threshold, startDate, endDate, animalId)
    },
    enabled: !!company?.id,
    ...options,
  })
}

/**
 * Hook para obtener días con anormalidades
 */
export function useDaysWithAbnormalities(
  startDate?: string,
  endDate?: string,
  animalId?: string,
  options?: Omit<UseQueryOptions<DailyProduction[], Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: [...milkQueryKeys.dailyProduction(), 'abnormalities', company?.id, { startDate, endDate, animalId }],
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return getDaysWithAbnormalities(company.id, startDate, endDate, animalId)
    },
    enabled: !!company?.id,
    ...options,
  })
}

/**
 * Hook para comparar producción de dos períodos
 */
export function useCompareProduction(
  period1Start: string,
  period1End: string,
  period2Start: string,
  period2End: string,
  animalId?: string,
  options?: Omit<UseQueryOptions<any, Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: [
      ...milkQueryKeys.dailyProduction(),
      'compare',
      company?.id,
      { period1Start, period1End, period2Start, period2End, animalId },
    ],
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return compareProduction(company.id, period1Start, period1End, period2Start, period2End, animalId)
    },
    enabled: !!company?.id && !!period1Start && !!period1End && !!period2Start && !!period2End,
    ...options,
  })
}