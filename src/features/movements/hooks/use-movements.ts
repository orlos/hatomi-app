/**
 * Movements Hooks
 * 
 * React Query hooks para gestión de movimientos
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import {
  getMovements,
  getMovementById,
  createMovement,
  updateMovement,
  reverseMovement,
  getAnimalMovements,
  getFarmMovements,
  getMovementStats,
} from '../services/movement-service'
import type {
  Movement,
  CreateMovementDTO,
  UpdateMovementDTO,
  ReverseMovementDTO,
  MovementFilters,
} from '../types'

// ============================================
// QUERY KEYS
// ============================================

export const movementKeys = {
  all: ['movements'] as const,
  lists: () => [...movementKeys.all, 'list'] as const,
  list: (filters?: MovementFilters) => [...movementKeys.lists(), filters] as const,
  details: () => [...movementKeys.all, 'detail'] as const,
  detail: (id: string) => [...movementKeys.details(), id] as const,
  animal: (animalId: string) => [...movementKeys.all, 'animal', animalId] as const,
  farm: (farmId: string) => [...movementKeys.all, 'farm', farmId] as const,
  stats: () => [...movementKeys.all, 'stats'] as const,
}

// ============================================
// QUERIES
// ============================================

/**
 * Hook para obtener lista de movimientos
 */
export function useMovements(filters?: MovementFilters) {
  return useQuery({
    queryKey: movementKeys.list(filters),
    queryFn: () => getMovements(filters),
    staleTime: 30000, // 30 segundos
  })
}

/**
 * Hook para obtener un movimiento por ID
 */
export function useMovement(id: string) {
  return useQuery({
    queryKey: movementKeys.detail(id),
    queryFn: () => getMovementById(id),
    enabled: !!id,
    staleTime: 60000, // 1 minuto
  })
}

/**
 * Hook para obtener movimientos de un animal
 */
export function useAnimalMovements(animalId: string) {
  return useQuery({
    queryKey: movementKeys.animal(animalId),
    queryFn: () => getAnimalMovements(animalId),
    enabled: !!animalId,
    staleTime: 60000,
  })
}

/**
 * Hook para obtener movimientos de una finca
 */
export function useFarmMovements(farmId: string) {
  return useQuery({
    queryKey: movementKeys.farm(farmId),
    queryFn: () => getFarmMovements(farmId),
    enabled: !!farmId,
    staleTime: 30000,
  })
}

/**
 * Hook para obtener estadísticas de movimientos
 */
export function useMovementStats() {
  return useQuery({
    queryKey: movementKeys.stats(),
    queryFn: getMovementStats,
    staleTime: 60000,
  })
}

// ============================================
// MUTATIONS
// ============================================

/**
 * Hook para crear movimiento
 */
export function useCreateMovement() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateMovementDTO) => createMovement(data),
    onMutate: async (newMovement) => {
      // Cancelar queries en progreso
      await queryClient.cancelQueries({ queryKey: movementKeys.lists() })

      // Snapshot del estado anterior (para rollback)
      const previousMovements = queryClient.getQueryData(movementKeys.lists())

      // TODO: Optimistic update si se desea
      // queryClient.setQueryData(movementKeys.lists(), ...)

      return { previousMovements }
    },
    onError: (error, newMovement, context) => {
      // Rollback en caso de error
      if (context?.previousMovements) {
        queryClient.setQueryData(movementKeys.lists(), context.previousMovements)
      }

      toast.error('Error al crear movimiento', {
        description: error instanceof Error ? error.message : 'Intenta nuevamente',
      })
    },
    onSuccess: (data) => {
      // Invalidar queries relacionadas
      queryClient.invalidateQueries({ queryKey: movementKeys.lists() })
      queryClient.invalidateQueries({ queryKey: movementKeys.stats() })
      
      // Invalidar también queries de animales y fincas
      // TODO: Invalidar queries específicas de los animales movidos
      
      toast.success('Movimiento registrado exitosamente', {
        description: `${data.animalCount} ${data.animalCount === 1 ? 'animal movido' : 'animales movidos'}`,
      })
    },
  })
}

/**
 * Hook para actualizar movimiento
 */
export function useUpdateMovement() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateMovementDTO }) =>
      updateMovement(id, data),
    onMutate: async ({ id, data }) => {
      // Cancelar queries del movimiento
      await queryClient.cancelQueries({ queryKey: movementKeys.detail(id) })

      // Snapshot del estado anterior
      const previousMovement = queryClient.getQueryData(movementKeys.detail(id))

      // Optimistic update
      if (previousMovement) {
        queryClient.setQueryData(movementKeys.detail(id), {
          ...previousMovement,
          ...data,
        })
      }

      return { previousMovement }
    },
    onError: (error, { id }, context) => {
      // Rollback
      if (context?.previousMovement) {
        queryClient.setQueryData(movementKeys.detail(id), context.previousMovement)
      }

      toast.error('Error al actualizar movimiento', {
        description: error instanceof Error ? error.message : 'Intenta nuevamente',
      })
    },
    onSuccess: (data, { id }) => {
      // Actualizar en cache
      queryClient.setQueryData(movementKeys.detail(id), data)
      
      // Invalidar listas
      queryClient.invalidateQueries({ queryKey: movementKeys.lists() })

      toast.success('Movimiento actualizado')
    },
  })
}

/**
 * Hook para reversar movimiento
 */
export function useReverseMovement() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: ReverseMovementDTO }) =>
      reverseMovement(id, data),
    onError: (error) => {
      toast.error('Error al reversar movimiento', {
        description: error instanceof Error ? error.message : 'Intenta nuevamente',
      })
    },
    onSuccess: (data, { id }) => {
      // Invalidar todas las queries relacionadas
      queryClient.invalidateQueries({ queryKey: movementKeys.all })
      queryClient.invalidateQueries({ queryKey: movementKeys.stats() })

      toast.success('Movimiento revertido exitosamente', {
        description: 'Se ha creado un movimiento inverso',
      })
    },
  })
}

// ============================================
// HELPERS
// ============================================

/**
 * Hook para pre-cargar un movimiento (útil para hover/prefetch)
 */
export function usePrefetchMovement() {
  const queryClient = useQueryClient()

  return (id: string) => {
    queryClient.prefetchQuery({
      queryKey: movementKeys.detail(id),
      queryFn: () => getMovementById(id),
      staleTime: 60000,
    })
  }
}
