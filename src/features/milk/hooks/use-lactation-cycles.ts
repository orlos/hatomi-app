/**
 * Lactation Cycles Hooks
 * 
 * React Query hooks for lactation cycle management
 */

import { useQuery, useMutation, useQueryClient, type UseQueryOptions } from '@tanstack/react-query'
import { useUser } from '@/features/auth/hooks/use-user'
import { useCompany } from '@/features/auth/hooks/use-company'
import { milkQueryKeys } from './query-keys'
import type { LactationCycle, LactationStatus } from '../types'
import {
  getLactationCycles,
  getCurrentLactationCycle,
  getLactationCycleById,
  createLactationCycle,
  updateLactationCycleStats,
  completeLactationCycle,
  markMastitis,
  getLactationHistory,
  compareAnimalCycles,
  getCyclesWithMastitis,
  getCyclesNearDryDate,
} from '../services'

// ============================================
// Queries
// ============================================

/**
 * Hook para obtener todos los ciclos con filtros
 */
export function useLactationCycles(
  animalId?: string,
  status?: LactationStatus,
  options?: Omit<UseQueryOptions<LactationCycle[], Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: milkQueryKeys.cycleList(company?.id || '', animalId, status),
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return getLactationCycles(company.id, animalId, status)
    },
    enabled: !!company?.id,
    ...options,
  })
}

/**
 * Hook para obtener el ciclo actual de un animal
 */
export function useCurrentLactationCycle(
  animalId: string,
  options?: Omit<UseQueryOptions<LactationCycle | null, Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: milkQueryKeys.currentCycle(animalId, company?.id || ''),
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return getCurrentLactationCycle(animalId, company.id)
    },
    enabled: !!company?.id && !!animalId,
    ...options,
  })
}

/**
 * Hook para obtener un ciclo específico
 */
export function useLactationCycle(
  id: string,
  options?: Omit<UseQueryOptions<LactationCycle | null, Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: milkQueryKeys.cycleDetail(id, company?.id || ''),
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return getLactationCycleById(id, company.id)
    },
    enabled: !!company?.id && !!id,
    ...options,
  })
}

/**
 * Hook para obtener historial de ciclos de un animal
 */
export function useLactationHistory(
  animalId: string,
  options?: Omit<UseQueryOptions<LactationCycle[], Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: milkQueryKeys.cycleHistory(animalId, company?.id || ''),
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return getLactationHistory(animalId, company.id)
    },
    enabled: !!company?.id && !!animalId,
    ...options,
  })
}

/**
 * Hook para comparar ciclos de un animal
 */
export function useCompareAnimalCycles(
  animalId: string,
  options?: Omit<UseQueryOptions<any, Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: milkQueryKeys.cycleComparison(animalId, company?.id || ''),
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return compareAnimalCycles(animalId, company.id)
    },
    enabled: !!company?.id && !!animalId,
    ...options,
  })
}

/**
 * Hook para obtener ciclos con mastitis
 */
export function useCyclesWithMastitis(
  options?: Omit<UseQueryOptions<LactationCycle[], Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: milkQueryKeys.cyclesWithMastitis(company?.id || ''),
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return getCyclesWithMastitis(company.id)
    },
    enabled: !!company?.id,
    ...options,
  })
}

/**
 * Hook para obtener ciclos próximos a secar
 * RN-04: Alert 30 días antes
 */
export function useCyclesNearDryDate(
  daysThreshold: number = 30,
  options?: Omit<UseQueryOptions<LactationCycle[], Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: milkQueryKeys.cyclesNearDryDate(company?.id || '', daysThreshold),
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return getCyclesNearDryDate(company.id, daysThreshold)
    },
    enabled: !!company?.id,
    ...options,
  })
}

// ============================================
// Mutations
// ============================================

/**
 * Hook para crear un nuevo ciclo
 */
export function useCreateLactationCycle() {
  const queryClient = useQueryClient()
  const { company } = useCompany()

  return useMutation({
    mutationFn: ({ animalId, startDate }: { animalId: string; startDate: string }) => {
      if (!company?.id) throw new Error('No company selected')
      return createLactationCycle(animalId, startDate, company.id)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: milkQueryKeys.lactationCycles() })
      queryClient.invalidateQueries({ queryKey: milkQueryKeys.stats() })
    },
  })
}

/**
 * Hook para actualizar estadísticas de un ciclo
 * RN-08: Auto-cálculo de proyección
 */
export function useUpdateLactationCycleStats() {
  const queryClient = useQueryClient()
  const { company } = useCompany()

  return useMutation({
    mutationFn: (cycleId: string) => {
      if (!company?.id) throw new Error('No company selected')
      return updateLactationCycleStats(cycleId, company.id)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: milkQueryKeys.lactationCycles() })
      queryClient.invalidateQueries({ queryKey: milkQueryKeys.stats() })
    },
  })
}

/**
 * Hook para completar un ciclo (secar animal)
 */
export function useCompleteLactationCycle() {
  const queryClient = useQueryClient()
  const { company } = useCompany()

  return useMutation({
    mutationFn: ({ cycleId, endDate }: { cycleId: string; endDate: string }) => {
      if (!company?.id) throw new Error('No company selected')
      return completeLactationCycle(cycleId, endDate, company.id)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: milkQueryKeys.lactationCycles() })
      queryClient.invalidateQueries({ queryKey: milkQueryKeys.stats() })
    },
  })
}

/**
 * Hook para marcar mastitis en un ciclo
 * RN-03: Tracking de problemas de salud
 */
export function useMarkMastitis() {
  const queryClient = useQueryClient()
  const { company } = useCompany()

  return useMutation({
    mutationFn: ({ cycleId, mastitisDate }: { cycleId: string; mastitisDate: string }) => {
      if (!company?.id) throw new Error('No company selected')
      return markMastitis(cycleId, mastitisDate, company.id)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: milkQueryKeys.lactationCycles() })
      queryClient.invalidateQueries({ queryKey: milkQueryKeys.alerts() })
      queryClient.invalidateQueries({ queryKey: milkQueryKeys.stats() })
    },
  })
}
