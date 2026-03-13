/**
 * Reproduction Module - Query Keys Factory
 * 
 * Query key factory pattern for React Query
 * Ensures consistent cache management across hooks
 */

import type { ServiceFilters, DiagnosisFilters, BirthFilters } from '../types'

export const reproductionKeys = {
  // Base keys
  all: ['reproduction'] as const,
  
  // Services
  services: () => [...reproductionKeys.all, 'services'] as const,
  servicesList: (filters?: ServiceFilters) =>
    [...reproductionKeys.services(), 'list', filters] as const,
  service: (id: string) => [...reproductionKeys.services(), 'detail', id] as const,
  lastService: (animalId: string) =>
    [...reproductionKeys.services(), 'last', animalId] as const,
  servicesPendingDiagnosis: () =>
    [...reproductionKeys.services(), 'pending-diagnosis'] as const,
  servicesByBull: (bullId: string) =>
    [...reproductionKeys.services(), 'by-bull', bullId] as const,
  
  // Diagnoses
  diagnoses: () => [...reproductionKeys.all, 'diagnoses'] as const,
  diagnosesList: (filters?: DiagnosisFilters) =>
    [...reproductionKeys.diagnoses(), 'list', filters] as const,
  diagnosis: (id: string) => [...reproductionKeys.diagnoses(), 'detail', id] as const,
  lastDiagnosis: (animalId: string) =>
    [...reproductionKeys.diagnoses(), 'last', animalId] as const,
  diagnosisByService: (serviceId: string) =>
    [...reproductionKeys.diagnoses(), 'by-service', serviceId] as const,
  pregnantNearCalving: (days: number) =>
    [...reproductionKeys.diagnoses(), 'near-calving', days] as const,
  overdueCalvings: () =>
    [...reproductionKeys.diagnoses(), 'overdue-calvings'] as const,
  
  // Births
  births: () => [...reproductionKeys.all, 'births'] as const,
  birthsList: (filters?: BirthFilters) =>
    [...reproductionKeys.births(), 'list', filters] as const,
  birth: (id: string) => [...reproductionKeys.births(), 'detail', id] as const,
  lastBirth: (animalId: string) =>
    [...reproductionKeys.births(), 'last', animalId] as const,
  birthsByAnimal: (animalId: string) =>
    [...reproductionKeys.births(), 'by-animal', animalId] as const,
  recentBirths: (days: number) =>
    [...reproductionKeys.births(), 'recent', days] as const,
  birthsWithComplications: () =>
    [...reproductionKeys.births(), 'with-complications'] as const,
  
  // Statistics
  stats: () => [...reproductionKeys.all, 'stats'] as const,
  reproductiveStats: () =>
    [...reproductionKeys.stats(), 'reproductive'] as const,
  calvingPredictions: (days: number) =>
    [...reproductionKeys.stats(), 'calving-predictions', days] as const,
  reproductiveEfficiency: (animalIds?: string[]) =>
    [...reproductionKeys.stats(), 'efficiency', animalIds] as const,
  reproductiveKPIs: () =>
    [...reproductionKeys.stats(), 'kpis'] as const,
  reproductiveAlerts: () =>
    [...reproductionKeys.stats(), 'alerts'] as const,
  serviceTrend: () =>
    [...reproductionKeys.stats(), 'service-trend'] as const,
  birthTrend: () =>
    [...reproductionKeys.stats(), 'birth-trend'] as const,
}
