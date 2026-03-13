/**
 * Herds Hooks
 * 
 * React Query hooks para gestión de hatos
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import {
  getHerds,
  getHerdById,
  getFarmHerds,
  getHerdsByPurpose,
  getFarmHerdsSummary,
  createHerd,
  updateHerd,
  deleteHerd,
} from '../services/herd-service'
import type {
  Herd,
  CreateHerdDTO,
  UpdateHerdDTO,
  HerdFilters,
  HerdPurpose,
} from '../types'

// ============================================
// QUERY KEYS
// ============================================

export const herdKeys = {
  all: ['herds'] as const,
  lists: () => [...herdKeys.all, 'list'] as const,
  list: (filters?: HerdFilters) => [...herdKeys.lists(), filters] as const,
  details: () => [...herdKeys.all, 'detail'] as const,
  detail: (id: string) => [...herdKeys.details(), id] as const,
  farm: (farmId: string) => [...herdKeys.all, 'farm', farmId] as const,
  purpose: (purpose: HerdPurpose) => [...herdKeys.all, 'purpose', purpose] as const,
  summary: (farmId: string) => [...herdKeys.all, 'summary', farmId] as const,
}

// ============================================
// QUERIES
// ============================================

/**
 * Hook para obtener lista de hatos
 */
export function useHerds(filters?: HerdFilters) {
  return useQuery({
    queryKey: herdKeys.list(filters),
    queryFn: () => getHerds(filters),
    staleTime: 30000,
  })
}

/**
 * Hook para obtener un hato por ID
 */
export function useHerd(id: string) {
  return useQuery({
    queryKey: herdKeys.detail(id),
    queryFn: () => getHerdById(id),
    enabled: !!id,
    staleTime: 60000,
  })
}

/**
 * Hook para obtener hatos de una finca
 */
export function useFarmHerds(farmId: string) {
  return useQuery({
    queryKey: herdKeys.farm(farmId),
    queryFn: () => getFarmHerds(farmId),
    enabled: !!farmId,
    staleTime: 30000,
  })
}

/**
 * Hook para obtener hatos por propósito
 */
export function useHerdsByPurpose(purpose: HerdPurpose) {
  return useQuery({
    queryKey: herdKeys.purpose(purpose),
    queryFn: () => getHerdsByPurpose(purpose),
    staleTime: 30000,
  })
}

/**
 * Hook para obtener resumen de hatos de una finca
 */
export function useFarmHerdsSummary(farmId: string) {
  return useQuery({
    queryKey: herdKeys.summary(farmId),
    queryFn: () => getFarmHerdsSummary(farmId),
    enabled: !!farmId,
    staleTime: 60000,
  })
}

// ============================================
// MUTATIONS
// ============================================

/**
 * Hook para crear hato
 */
export function useCreateHerd() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateHerdDTO) => createHerd(data),
    onError: (error) => {
      toast.error('Error al crear hato', {
        description: error instanceof Error ? error.message : 'Intenta nuevamente',
      })
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: herdKeys.lists() })
      if (data.farmId) {
        queryClient.invalidateQueries({ queryKey: herdKeys.farm(data.farmId) })
      }

      toast.success('Hato creado exitosamente')
    },
  })
}

/**
 * Hook para actualizar hato
 */
export function useUpdateHerd() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateHerdDTO }) =>
      updateHerd(id, data),
    onMutate: async ({ id, data }) => {
      await queryClient.cancelQueries({ queryKey: herdKeys.detail(id) })

      const previousHerd = queryClient.getQueryData(herdKeys.detail(id))

      if (previousHerd) {
        queryClient.setQueryData(herdKeys.detail(id), {
          ...previousHerd,
          ...data,
        })
      }

      return { previousHerd }
    },
    onError: (error, { id }, context) => {
      if (context?.previousHerd) {
        queryClient.setQueryData(herdKeys.detail(id), context.previousHerd)
      }

      toast.error('Error al actualizar hato', {
        description: error instanceof Error ? error.message : 'Intenta nuevamente',
      })
    },
    onSuccess: (data, { id }) => {
      queryClient.setQueryData(herdKeys.detail(id), data)
      queryClient.invalidateQueries({ queryKey: herdKeys.lists() })
      if (data.farmId) {
        queryClient.invalidateQueries({ queryKey: herdKeys.farm(data.farmId) })
      }

      toast.success('Hato actualizado')
    },
  })
}

/**
 * Hook para eliminar hato
 */
export function useDeleteHerd() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => deleteHerd(id),
    onError: (error) => {
      toast.error('Error al eliminar hato', {
        description: error instanceof Error ? error.message : 'Intenta nuevamente',
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: herdKeys.all })

      toast.success('Hato eliminado')
    },
  })
}
