/**
 * Pastures Hooks
 * 
 * React Query hooks para gestión de potreros
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import {
  getPastures,
  getPastureById,
  getFarmPastures,
  getAvailablePastures,
  getFarmLocationStatus,
  createPasture,
  updatePasture,
  deletePasture,
} from '../services/pasture-service'
import type {
  Pasture,
  CreatePastureDTO,
  UpdatePastureDTO,
  PastureFilters,
} from '../types'

// ============================================
// QUERY KEYS
// ============================================

export const pastureKeys = {
  all: ['pastures'] as const,
  lists: () => [...pastureKeys.all, 'list'] as const,
  list: (filters?: PastureFilters) => [...pastureKeys.lists(), filters] as const,
  details: () => [...pastureKeys.all, 'detail'] as const,
  detail: (id: string) => [...pastureKeys.details(), id] as const,
  farm: (farmId: string) => [...pastureKeys.all, 'farm', farmId] as const,
  available: (farmId?: string) => [...pastureKeys.all, 'available', farmId] as const,
  locationStatus: (farmId: string) => [...pastureKeys.all, 'status', farmId] as const,
}

// ============================================
// QUERIES
// ============================================

/**
 * Hook para obtener lista de potreros
 */
export function usePastures(filters?: PastureFilters) {
  return useQuery({
    queryKey: pastureKeys.list(filters),
    queryFn: () => getPastures(filters),
    staleTime: 30000,
  })
}

/**
 * Hook para obtener un potrero por ID
 */
export function usePasture(id: string) {
  return useQuery({
    queryKey: pastureKeys.detail(id),
    queryFn: () => getPastureById(id),
    enabled: !!id,
    staleTime: 60000,
  })
}

/**
 * Hook para obtener potreros de una finca
 */
export function useFarmPastures(farmId: string) {
  return useQuery({
    queryKey: pastureKeys.farm(farmId),
    queryFn: () => getFarmPastures(farmId),
    enabled: !!farmId,
    staleTime: 30000,
  })
}

/**
 * Hook para obtener potreros disponibles
 */
export function useAvailablePastures(farmId?: string) {
  return useQuery({
    queryKey: pastureKeys.available(farmId),
    queryFn: () => getAvailablePastures(farmId),
    staleTime: 30000,
  })
}

/**
 * Hook para obtener estado de ubicaciones de una finca
 */
export function useFarmLocationStatus(farmId: string) {
  return useQuery({
    queryKey: pastureKeys.locationStatus(farmId),
    queryFn: () => getFarmLocationStatus(farmId),
    enabled: !!farmId,
    staleTime: 30000,
  })
}

// ============================================
// MUTATIONS
// ============================================

/**
 * Hook para crear potrero
 */
export function useCreatePasture() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreatePastureDTO) => createPasture(data),
    onError: (error) => {
      toast.error('Error al crear potrero', {
        description: error instanceof Error ? error.message : 'Intenta nuevamente',
      })
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: pastureKeys.lists() })
      queryClient.invalidateQueries({ queryKey: pastureKeys.farm(data.farmId) })

      toast.success('Potrero creado exitosamente')
    },
  })
}

/**
 * Hook para actualizar potrero
 */
export function useUpdatePasture() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdatePastureDTO }) =>
      updatePasture(id, data),
    onMutate: async ({ id, data }) => {
      await queryClient.cancelQueries({ queryKey: pastureKeys.detail(id) })

      const previousPasture = queryClient.getQueryData(pastureKeys.detail(id))

      if (previousPasture) {
        queryClient.setQueryData(pastureKeys.detail(id), {
          ...previousPasture,
          ...data,
        })
      }

      return { previousPasture }
    },
    onError: (error, { id }, context) => {
      if (context?.previousPasture) {
        queryClient.setQueryData(pastureKeys.detail(id), context.previousPasture)
      }

      toast.error('Error al actualizar potrero', {
        description: error instanceof Error ? error.message : 'Intenta nuevamente',
      })
    },
    onSuccess: (data, { id }) => {
      queryClient.setQueryData(pastureKeys.detail(id), data)
      queryClient.invalidateQueries({ queryKey: pastureKeys.lists() })
      queryClient.invalidateQueries({ queryKey: pastureKeys.farm(data.farmId) })

      toast.success('Potrero actualizado')
    },
  })
}

/**
 * Hook para eliminar potrero
 */
export function useDeletePasture() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => deletePasture(id),
    onError: (error) => {
      toast.error('Error al eliminar potrero', {
        description: error instanceof Error ? error.message : 'Intenta nuevamente',
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: pastureKeys.all })

      toast.success('Potrero eliminado')
    },
  })
}
