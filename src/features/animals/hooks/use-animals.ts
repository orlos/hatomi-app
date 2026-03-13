/**
 * Animals Module - React Query Hooks
 * 
 * Custom hooks for fetching animals data with React Query.
 */

import { useQuery, UseQueryOptions } from '@tanstack/react-query'
import type { Animal, AnimalFilters, AnimalSort, AnimalListResponse } from '../types'
import * as animalService from '../services/animal-service'

// ============================================
// Query Keys
// ============================================

export const animalKeys = {
  all: ['animals'] as const,
  lists: () => [...animalKeys.all, 'list'] as const,
  list: (filters?: AnimalFilters, sort?: AnimalSort) =>
    [...animalKeys.lists(), { filters, sort }] as const,
  details: () => [...animalKeys.all, 'detail'] as const,
  detail: (id: string) => [...animalKeys.details(), id] as const,
  search: (term: string) => [...animalKeys.all, 'search', term] as const,
  stats: () => [...animalKeys.all, 'stats'] as const,
}

// ============================================
// useAnimals - Get list of animals
// ============================================

export interface UseAnimalsOptions {
  filters?: AnimalFilters
  sort?: AnimalSort
  limit?: number
  enabled?: boolean
}

export function useAnimals(options: UseAnimalsOptions = {}) {
  const { filters, sort, limit = 50, enabled = true } = options

  return useQuery({
    queryKey: animalKeys.list(filters, sort),
    queryFn: () => animalService.getAnimals(filters, sort, limit),
    enabled,
    staleTime: 30_000, // 30 seconds
    gcTime: 5 * 60_000, // 5 minutes
  })
}

// ============================================
// useAnimal - Get single animal by ID
// ============================================

export interface UseAnimalOptions {
  id: string
  enabled?: boolean
}

export function useAnimal(options: UseAnimalOptions) {
  const { id, enabled = true } = options

  return useQuery({
    queryKey: animalKeys.detail(id),
    queryFn: () => animalService.getAnimalById(id),
    enabled: enabled && !!id,
    staleTime: 60_000, // 1 minute
    gcTime: 10 * 60_000, // 10 minutes
  })
}

// ============================================
// useAnimalByIdentifier - Get animal by identifier
// ============================================

export interface UseAnimalByIdentifierOptions {
  identifier: string
  companyId: string
  enabled?: boolean
}

export function useAnimalByIdentifier(options: UseAnimalByIdentifierOptions) {
  const { identifier, companyId, enabled = true } = options

  return useQuery({
    queryKey: [...animalKeys.all, 'identifier', identifier],
    queryFn: () => animalService.getAnimalByIdentifier(identifier, companyId),
    enabled: enabled && !!identifier && !!companyId,
    staleTime: 60_000,
  })
}

// ============================================
// useSearchAnimals - Search animals
// ============================================

export interface UseSearchAnimalsOptions {
  searchTerm: string
  companyId: string
  enabled?: boolean
  limit?: number
}

export function useSearchAnimals(options: UseSearchAnimalsOptions) {
  const { searchTerm, companyId, enabled = true, limit = 20 } = options

  return useQuery({
    queryKey: animalKeys.search(searchTerm),
    queryFn: () => animalService.searchAnimals(searchTerm, companyId, limit),
    enabled: enabled && searchTerm.length >= 2,
    staleTime: 15_000, // 15 seconds
  })
}

// ============================================
// useAnimalStatistics - Get statistics
// ============================================

export interface UseAnimalStatisticsOptions {
  companyId: string
  enabled?: boolean
}

export function useAnimalStatistics(options: UseAnimalStatisticsOptions) {
  const { companyId, enabled = true } = options

  return useQuery({
    queryKey: animalKeys.stats(),
    queryFn: () => animalService.getAnimalStatistics(companyId),
    enabled: enabled && !!companyId,
    staleTime: 60_000, // 1 minute
  })
}
