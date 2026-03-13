/**
 * Scheduled Events & Protocols Hooks
 * 
 * React Query hooks para gestión de eventos programados y protocolos
 */

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type {
  ScheduledEvent,
  CreateScheduledEventDTO,
  CompleteScheduledEventDTO,
  RescheduleEventDTO,
  ScheduledEventFilters,
  HealthProtocol,
  CreateHealthProtocolDTO,
  UpdateHealthProtocolDTO,
  ApplyProtocolDTO,
  HealthProtocolFilters,
  HealthCategory,
} from '../types'
import {
  getScheduledEvents,
  getScheduledEventById,
  getUpcomingEvents,
  getOverdueEvents,
  getAnimalScheduledEvents,
  createScheduledEvent,
  completeScheduledEvent,
  rescheduleEvent,
  cancelScheduledEvent,
  getProtocols,
  getProtocolById,
  createProtocol,
  updateProtocol,
  deleteProtocol,
  applyProtocol,
  getProtocolsByCategory,
  getActiveProtocols,
  cloneProtocol,
} from '../services'

// ============================================
// Scheduled Events Query Keys
// ============================================

export const scheduledEventKeys = {
  all: ['scheduled-events'] as const,
  lists: () => [...scheduledEventKeys.all, 'list'] as const,
  list: (filters?: ScheduledEventFilters) =>
    [...scheduledEventKeys.lists(), filters] as const,
  details: () => [...scheduledEventKeys.all, 'detail'] as const,
  detail: (id: string) => [...scheduledEventKeys.details(), id] as const,
  upcoming: (days: number) =>
    [...scheduledEventKeys.all, 'upcoming', days] as const,
  overdue: () => [...scheduledEventKeys.all, 'overdue'] as const,
  animalEvents: (animalId: string) =>
    [...scheduledEventKeys.all, 'animal', animalId] as const,
}

// ============================================
// Protocols Query Keys
// ============================================

export const protocolKeys = {
  all: ['protocols'] as const,
  lists: () => [...protocolKeys.all, 'list'] as const,
  list: (filters?: HealthProtocolFilters) =>
    [...protocolKeys.lists(), filters] as const,
  details: () => [...protocolKeys.all, 'detail'] as const,
  detail: (id: string) => [...protocolKeys.details(), id] as const,
  byCategory: (category: HealthCategory) =>
    [...protocolKeys.all, 'by-category', category] as const,
  active: () => [...protocolKeys.all, 'active'] as const,
}

// ============================================
// Scheduled Events Query Hooks
// ============================================

/**
 * Get all scheduled events with optional filters
 */
export function useScheduledEvents(filters?: ScheduledEventFilters) {
  return useQuery({
    queryKey: scheduledEventKeys.list(filters),
    queryFn: () => getScheduledEvents(filters),
  })
}

/**
 * Get single scheduled event by ID
 */
export function useScheduledEvent(id: string) {
  return useQuery({
    queryKey: scheduledEventKeys.detail(id),
    queryFn: () => getScheduledEventById(id),
    enabled: !!id,
  })
}

/**
 * Get upcoming scheduled events
 */
export function useUpcomingEvents(days: number = 7) {
  return useQuery({
    queryKey: scheduledEventKeys.upcoming(days),
    queryFn: () => getUpcomingEvents(days),
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

/**
 * Get overdue scheduled events
 */
export function useOverdueEvents() {
  return useQuery({
    queryKey: scheduledEventKeys.overdue(),
    queryFn: () => getOverdueEvents(),
    staleTime: 2 * 60 * 1000, // 2 minutes
  })
}

/**
 * Get scheduled events for a specific animal
 */
export function useAnimalScheduledEvents(animalId: string) {
  return useQuery({
    queryKey: scheduledEventKeys.animalEvents(animalId),
    queryFn: () => getAnimalScheduledEvents(animalId),
    enabled: !!animalId,
  })
}

// ============================================
// Scheduled Events Mutation Hooks
// ============================================

/**
 * Create scheduled event
 */
export function useCreateScheduledEvent() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateScheduledEventDTO) =>
      createScheduledEvent(data),
    onSuccess: (newEvent) => {
      // Invalidate all lists
      queryClient.invalidateQueries({ queryKey: scheduledEventKeys.lists() })
      queryClient.invalidateQueries({ queryKey: scheduledEventKeys.upcoming(7) })

      // Invalidate animal-specific events
      queryClient.invalidateQueries({
        queryKey: scheduledEventKeys.animalEvents(newEvent.animalId),
      })

      // Add to cache
      queryClient.setQueryData(
        scheduledEventKeys.detail(newEvent.id),
        newEvent
      )
    },
  })
}

/**
 * Complete scheduled event (creates health event)
 */
export function useCompleteScheduledEvent() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string
      data: CompleteScheduledEventDTO
    }) => completeScheduledEvent(id, data),
    onSuccess: (healthEvent, { id }) => {
      // Invalidate scheduled event queries
      queryClient.invalidateQueries({ queryKey: scheduledEventKeys.lists() })
      queryClient.invalidateQueries({ queryKey: scheduledEventKeys.upcoming(7) })
      queryClient.invalidateQueries({ queryKey: scheduledEventKeys.overdue() })

      // Invalidate health event queries (new event created)
      queryClient.invalidateQueries({ queryKey: ['health-events'] })

      // Invalidate animal queries
      queryClient.invalidateQueries({
        queryKey: scheduledEventKeys.animalEvents(healthEvent.animalId),
      })

      // Remove completed event from cache
      queryClient.removeQueries({ queryKey: scheduledEventKeys.detail(id) })
    },
  })
}

/**
 * Reschedule event
 */
export function useRescheduleEvent() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: RescheduleEventDTO }) =>
      rescheduleEvent(id, data),
    onSuccess: (updatedEvent) => {
      // Update cache
      queryClient.setQueryData(
        scheduledEventKeys.detail(updatedEvent.id),
        updatedEvent
      )

      // Invalidate lists
      queryClient.invalidateQueries({ queryKey: scheduledEventKeys.lists() })
      queryClient.invalidateQueries({ queryKey: scheduledEventKeys.upcoming(7) })
      queryClient.invalidateQueries({ queryKey: scheduledEventKeys.overdue() })
    },
  })
}

/**
 * Cancel scheduled event
 */
export function useCancelScheduledEvent() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, reason }: { id: string; reason: string }) =>
      cancelScheduledEvent(id, reason),
    onSuccess: (_, { id }) => {
      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: scheduledEventKeys.lists() })
      queryClient.invalidateQueries({ queryKey: scheduledEventKeys.upcoming(7) })

      // Remove from cache
      queryClient.removeQueries({ queryKey: scheduledEventKeys.detail(id) })
    },
  })
}

// ============================================
// Protocols Query Hooks
// ============================================

/**
 * Get all protocols with optional filters
 */
export function useProtocols(filters?: HealthProtocolFilters) {
  return useQuery({
    queryKey: protocolKeys.list(filters),
    queryFn: () => getProtocols(filters),
  })
}

/**
 * Get single protocol by ID
 */
export function useProtocol(id: string) {
  return useQuery({
    queryKey: protocolKeys.detail(id),
    queryFn: () => getProtocolById(id),
    enabled: !!id,
  })
}

/**
 * Get protocols by category
 */
export function useProtocolsByCategory(category: HealthCategory) {
  return useQuery({
    queryKey: protocolKeys.byCategory(category),
    queryFn: () => getProtocolsByCategory(category),
    enabled: !!category,
  })
}

/**
 * Get active protocols
 */
export function useActiveProtocols() {
  return useQuery({
    queryKey: protocolKeys.active(),
    queryFn: () => getActiveProtocols(),
  })
}

// ============================================
// Protocols Mutation Hooks
// ============================================

/**
 * Create protocol
 */
export function useCreateProtocol() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateHealthProtocolDTO) => createProtocol(data),
    onSuccess: (newProtocol) => {
      // Invalidate lists
      queryClient.invalidateQueries({ queryKey: protocolKeys.lists() })
      queryClient.invalidateQueries({ queryKey: protocolKeys.active() })

      // Add to cache
      queryClient.setQueryData(
        protocolKeys.detail(newProtocol.id),
        newProtocol
      )
    },
  })
}

/**
 * Update protocol
 */
export function useUpdateProtocol() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string
      data: UpdateHealthProtocolDTO
    }) => updateProtocol(id, data),
    onSuccess: (updatedProtocol) => {
      // Update cache
      queryClient.setQueryData(
        protocolKeys.detail(updatedProtocol.id),
        updatedProtocol
      )

      // Invalidate lists
      queryClient.invalidateQueries({ queryKey: protocolKeys.lists() })
      queryClient.invalidateQueries({ queryKey: protocolKeys.active() })
    },
  })
}

/**
 * Delete protocol
 */
export function useDeleteProtocol() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => deleteProtocol(id),
    onSuccess: (_, id) => {
      // Remove from cache
      queryClient.removeQueries({ queryKey: protocolKeys.detail(id) })

      // Invalidate lists
      queryClient.invalidateQueries({ queryKey: protocolKeys.lists() })
      queryClient.invalidateQueries({ queryKey: protocolKeys.active() })
    },
  })
}

/**
 * Apply protocol to animals (creates scheduled events)
 */
export function useApplyProtocol() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: ApplyProtocolDTO) => applyProtocol(data),
    onSuccess: () => {
      // Invalidate scheduled events (many created)
      queryClient.invalidateQueries({ queryKey: scheduledEventKeys.all })

      // Invalidate statistics
      queryClient.invalidateQueries({ queryKey: ['health-events', 'statistics'] })
    },
  })
}

/**
 * Clone protocol
 */
export function useCloneProtocol() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, newName }: { id: string; newName: string }) =>
      cloneProtocol(id, newName),
    onSuccess: (newProtocol) => {
      // Invalidate lists
      queryClient.invalidateQueries({ queryKey: protocolKeys.lists() })
      queryClient.invalidateQueries({ queryKey: protocolKeys.active() })

      // Add to cache
      queryClient.setQueryData(
        protocolKeys.detail(newProtocol.id),
        newProtocol
      )
    },
  })
}

// ============================================
// Prefetch Helpers
// ============================================

/**
 * Prefetch protocol details
 */
export async function prefetchProtocol(
  queryClient: ReturnType<typeof useQueryClient>,
  id: string
) {
  await queryClient.prefetchQuery({
    queryKey: protocolKeys.detail(id),
    queryFn: () => getProtocolById(id),
  })
}

/**
 * Prefetch upcoming events
 */
export async function prefetchUpcomingEvents(
  queryClient: ReturnType<typeof useQueryClient>,
  days: number = 7
) {
  await queryClient.prefetchQuery({
    queryKey: scheduledEventKeys.upcoming(days),
    queryFn: () => getUpcomingEvents(days),
  })
}
