/**
 * Health Events Hooks
 * 
 * React Query hooks para gestión de eventos de salud
 */

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type {
  HealthEvent,
  CreateHealthEventDTO,
  UpdateHealthEventDTO,
  HealthEventFilters,
  HealthStatistics,
  AnimalHealthSummary,
} from '../types'
import {
  getHealthEvents,
  getHealthEventById,
  getAnimalHealthEvents,
  createHealthEvent,
  updateHealthEvent,
  deleteHealthEvent,
  getHealthStatistics,
  getAnimalHealthSummary,
} from '../services'

// ============================================
// Query Keys
// ============================================

export const healthEventKeys = {
  all: ['health-events'] as const,
  lists: () => [...healthEventKeys.all, 'list'] as const,
  list: (filters?: HealthEventFilters) =>
    [...healthEventKeys.lists(), filters] as const,
  details: () => [...healthEventKeys.all, 'detail'] as const,
  detail: (id: string) => [...healthEventKeys.details(), id] as const,
  animalEvents: (animalId: string) =>
    [...healthEventKeys.all, 'animal', animalId] as const,
  statistics: () => [...healthEventKeys.all, 'statistics'] as const,
  animalSummary: (animalId: string) =>
    [...healthEventKeys.all, 'animal-summary', animalId] as const,
}

// ============================================
// Query Hooks
// ============================================

/**
 * Get all health events with optional filters
 */
export function useHealthEvents(filters?: HealthEventFilters) {
  return useQuery({
    queryKey: healthEventKeys.list(filters),
    queryFn: () => getHealthEvents(filters),
  })
}

/**
 * Get single health event by ID
 */
export function useHealthEvent(id: string) {
  return useQuery({
    queryKey: healthEventKeys.detail(id),
    queryFn: () => getHealthEventById(id),
    enabled: !!id,
  })
}

/**
 * Get health events for a specific animal
 */
export function useAnimalHealthEvents(animalId: string) {
  return useQuery({
    queryKey: healthEventKeys.animalEvents(animalId),
    queryFn: () => getAnimalHealthEvents(animalId),
    enabled: !!animalId,
  })
}

/**
 * Get health statistics
 */
export function useHealthStatistics() {
  return useQuery({
    queryKey: healthEventKeys.statistics(),
    queryFn: () => getHealthStatistics(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

/**
 * Get animal health summary
 */
export function useAnimalHealthSummary(animalId: string) {
  return useQuery({
    queryKey: healthEventKeys.animalSummary(animalId),
    queryFn: () => getAnimalHealthSummary(animalId),
    enabled: !!animalId,
    staleTime: 2 * 60 * 1000, // 2 minutes
  })
}

// ============================================
// Mutation Hooks
// ============================================

/**
 * Create health event
 */
export function useCreateHealthEvent() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateHealthEventDTO) => createHealthEvent(data),
    onSuccess: (newEvent) => {
      // Invalidate lists
      queryClient.invalidateQueries({ queryKey: healthEventKeys.lists() })

      // Invalidate animal-specific events
      queryClient.invalidateQueries({
        queryKey: healthEventKeys.animalEvents(newEvent.animalId),
      })

      // Invalidate statistics
      queryClient.invalidateQueries({ queryKey: healthEventKeys.statistics() })

      // Invalidate animal summary
      queryClient.invalidateQueries({
        queryKey: healthEventKeys.animalSummary(newEvent.animalId),
      })

      // Optimistically add to cache
      queryClient.setQueryData(
        healthEventKeys.detail(newEvent.id),
        newEvent
      )

      // If created from scheduled event, invalidate scheduled events
      queryClient.invalidateQueries({ queryKey: ['scheduled-events'] })
    },
  })
}

/**
 * Update health event
 */
export function useUpdateHealthEvent() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string
      data: UpdateHealthEventDTO
    }) => updateHealthEvent(id, data),
    onSuccess: (updatedEvent) => {
      // Update detail cache
      queryClient.setQueryData(
        healthEventKeys.detail(updatedEvent.id),
        updatedEvent
      )

      // Invalidate lists
      queryClient.invalidateQueries({ queryKey: healthEventKeys.lists() })

      // Invalidate animal-specific events
      queryClient.invalidateQueries({
        queryKey: healthEventKeys.animalEvents(updatedEvent.animalId),
      })

      // Invalidate statistics
      queryClient.invalidateQueries({ queryKey: healthEventKeys.statistics() })

      // Invalidate animal summary
      queryClient.invalidateQueries({
        queryKey: healthEventKeys.animalSummary(updatedEvent.animalId),
      })
    },
  })
}

/**
 * Delete health event
 */
export function useDeleteHealthEvent() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => deleteHealthEvent(id),
    onMutate: async (id) => {
      // Get the event before deletion (for rollback)
      const event = queryClient.getQueryData<HealthEvent>(
        healthEventKeys.detail(id)
      )

      return { event }
    },
    onSuccess: (_, id, context) => {
      // Remove from detail cache
      queryClient.removeQueries({ queryKey: healthEventKeys.detail(id) })

      // Invalidate lists
      queryClient.invalidateQueries({ queryKey: healthEventKeys.lists() })

      // Invalidate animal events if we have the event context
      if (context?.event) {
        queryClient.invalidateQueries({
          queryKey: healthEventKeys.animalEvents(context.event.animalId),
        })

        queryClient.invalidateQueries({
          queryKey: healthEventKeys.animalSummary(context.event.animalId),
        })
      }

      // Invalidate statistics
      queryClient.invalidateQueries({ queryKey: healthEventKeys.statistics() })
    },
  })
}

// ============================================
// Prefetch Helpers
// ============================================

/**
 * Prefetch health event details
 */
export async function prefetchHealthEvent(
  queryClient: ReturnType<typeof useQueryClient>,
  id: string
) {
  await queryClient.prefetchQuery({
    queryKey: healthEventKeys.detail(id),
    queryFn: () => getHealthEventById(id),
  })
}

/**
 * Prefetch animal health events
 */
export async function prefetchAnimalHealthEvents(
  queryClient: ReturnType<typeof useQueryClient>,
  animalId: string
) {
  await queryClient.prefetchQuery({
    queryKey: healthEventKeys.animalEvents(animalId),
    queryFn: () => getAnimalHealthEvents(animalId),
  })
}
