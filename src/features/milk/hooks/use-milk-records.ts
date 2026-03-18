/**
 * Milk Records Hooks
 * 
 * React Query hooks for milk record operations
 */

import { useQuery, useMutation, useQueryClient, type UseQueryOptions } from '@tanstack/react-query'
import { useUser } from '@/features/auth/hooks/use-user'
import { useCompany } from '@/features/auth/hooks/use-company'
import { milkQueryKeys } from './query-keys'
import type { MilkRecord, CreateMilkRecordDTO, UpdateMilkRecordDTO, MilkRecordFilters, MilkingSession } from '../types'
import {
  getMilkRecords,
  getMilkRecordById,
  getMilkRecordsByAnimal,
  getMilkRecordsBySession,
  createMilkRecord,
  createQuickRecord,
  updateMilkRecord,
  deleteMilkRecord,
  getLastMilkRecord,
  hasRecordForSession,
} from '../services'
import { generateAlertsForAnimal } from '../services'

// ============================================
// Queries
// ============================================

/**
 * Hook para obtener todos los registros con filtros
 */
export function useMilkRecords(
  filters?: MilkRecordFilters,
  options?: Omit<UseQueryOptions<MilkRecord[], Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: milkQueryKeys.recordList(company?.id || '', filters),
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return getMilkRecords(company.id, filters)
    },
    enabled: !!company?.id,
    ...options,
  })
}

/**
 * Hook para obtener un registro específico
 */
export function useMilkRecord(
  id: string,
  options?: Omit<UseQueryOptions<MilkRecord | null, Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: milkQueryKeys.recordDetail(id, company?.id || ''),
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return getMilkRecordById(id, company.id)
    },
    enabled: !!company?.id && !!id,
    ...options,
  })
}

/**
 * Hook para obtener registros de un animal
 */
export function useMilkRecordsByAnimal(
  animalId: string,
  startDate?: string,
  endDate?: string,
  options?: Omit<UseQueryOptions<MilkRecord[], Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: milkQueryKeys.recordsByAnimal(animalId, company?.id || '', startDate, endDate),
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return getMilkRecordsByAnimal(animalId, company.id, startDate, endDate)
    },
    enabled: !!company?.id && !!animalId,
    ...options,
  })
}

/**
 * Hook para obtener registros de una sesión
 */
export function useMilkRecordsBySession(
  session: MilkingSession,
  date?: string,
  options?: Omit<UseQueryOptions<MilkRecord[], Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: milkQueryKeys.recordsBySession(session, company?.id || '', date),
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return getMilkRecordsBySession(session, company.id, date)
    },
    enabled: !!company?.id,
    ...options,
  })
}

/**
 * Hook para obtener el último registro de un animal
 */
export function useLastMilkRecord(
  animalId: string,
  options?: Omit<UseQueryOptions<MilkRecord | null, Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: milkQueryKeys.lastRecord(animalId, company?.id || ''),
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return getLastMilkRecord(animalId, company.id)
    },
    enabled: !!company?.id && !!animalId,
    ...options,
  })
}

/**
 * Hook para verificar si ya existe registro para una sesión
 */
export function useHasRecordForSession(animalId: string, date: string, session: MilkingSession) {
  const { company } = useCompany()

  return useQuery({
    queryKey: [...milkQueryKeys.records(), 'has-record', company?.id, animalId, date, session],
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return hasRecordForSession(animalId, date, session, company.id)
    },
    enabled: !!company?.id && !!animalId && !!date && !!session,
    staleTime: 1000 * 60, // 1 minute
  })
}

// ============================================
// Mutations
// ============================================

/**
 * Hook para crear un nuevo registro
 */
export function useCreateMilkRecord() {
  const queryClient = useQueryClient()
  const { user } = useUser()
  const { company } = useCompany()

  return useMutation({
    mutationFn: (data: CreateMilkRecordDTO) => {
      if (!company?.id || !user?.id) throw new Error('Missing required context')
      return createMilkRecord(data, company.id, user.id)
    },
    onSuccess: async (newRecord) => {
      // Invalidar queries relacionadas
      await queryClient.invalidateQueries({ queryKey: milkQueryKeys.records() })
      await queryClient.invalidateQueries({ queryKey: milkQueryKeys.dailyProduction() })
      await queryClient.invalidateQueries({ queryKey: milkQueryKeys.stats() })

      // Generar alertas automáticas
      if (company?.id && user?.id) {
        await generateAlertsForAnimal(newRecord.animalId, company.id, user.id)
        await queryClient.invalidateQueries({ queryKey: milkQueryKeys.alerts() })
      }
    },
  })
}

/**
 * Hook para registro rápido (versión simplificada)
 * RUX-01: Registro ultra-rápido
 */
export function useQuickRecord() {
  const queryClient = useQueryClient()
  const { user } = useUser()
  const { company } = useCompany()

  return useMutation({
    mutationFn: ({
      animalId,
      liters,
      notes,
    }: {
      animalId: string
      liters: number
      notes?: string
    }) => {
      if (!company?.id || !user?.id) throw new Error('Missing required context')
      return createQuickRecord(animalId, liters, company.id, user.id, notes)
    },
    onSuccess: async (newRecord) => {
      // Invalidar queries
      await queryClient.invalidateQueries({ queryKey: milkQueryKeys.records() })
      await queryClient.invalidateQueries({ queryKey: milkQueryKeys.dailyProduction() })
      await queryClient.invalidateQueries({ queryKey: milkQueryKeys.stats() })

      // Generar alertas
      if (company?.id && user?.id) {
        await generateAlertsForAnimal(newRecord.animalId, company.id, user.id)
        await queryClient.invalidateQueries({ queryKey: milkQueryKeys.alerts() })
      }
    },
  })
}

/**
 * Hook para actualizar un registro
 */
export function useUpdateMilkRecord() {
  const queryClient = useQueryClient()
  const { company } = useCompany()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateMilkRecordDTO }) => {
      if (!company?.id) throw new Error('No company selected')
      return updateMilkRecord(id, data, company.id)
    },
    onSuccess: (updatedRecord) => {
      // Invalidar queries
      queryClient.invalidateQueries({ queryKey: milkQueryKeys.records() })
      queryClient.invalidateQueries({ queryKey: milkQueryKeys.dailyProduction() })
      queryClient.invalidateQueries({ queryKey: milkQueryKeys.stats() })

      // Actualizar cache del registro específico
      queryClient.setQueryData(
        milkQueryKeys.recordDetail(updatedRecord.id, company?.id || ''),
        updatedRecord
      )
    },
  })
}

/**
 * Hook para eliminar un registro
 */
export function useDeleteMilkRecord() {
  const queryClient = useQueryClient()
  const { company } = useCompany()

  return useMutation({
    mutationFn: (id: string) => {
      if (!company?.id) throw new Error('No company selected')
      return deleteMilkRecord(id, company.id)
    },
    onSuccess: () => {
      // Invalidar queries
      queryClient.invalidateQueries({ queryKey: milkQueryKeys.records() })
      queryClient.invalidateQueries({ queryKey: milkQueryKeys.dailyProduction() })
      queryClient.invalidateQueries({ queryKey: milkQueryKeys.stats() })
    },
  })
}
