/**
 * Reproduction Module - Diagnosis Hooks
 * 
 * React Query hooks for managing pregnancy diagnoses
 */

import { useMutation, useQuery, useQueryClient, type UseQueryOptions } from '@tanstack/react-query'
import { useCompany } from '@/features/auth/hooks/use-company'
import { useUser } from '@/features/auth/hooks/use-user'
import type { Diagnosis, CreateDiagnosisDTO, UpdateDiagnosisDTO, DiagnosisFilters } from '../types'
import {
  getDiagnoses,
  getDiagnosisById,
  getLastDiagnosisByAnimalId,
  getDiagnosisByServiceId,
  createDiagnosis,
  updateDiagnosis,
  deleteDiagnosis,
  getPregnantNearCalving,
  getOverdueCalvings,
} from '../services'
import { reproductionKeys } from './query-keys'
import { toast } from 'sonner'

// ============================================
// Query Hooks
// ============================================

/**
 * Hook para obtener lista de diagnósticos
 */
export function useDiagnoses(
  filters?: DiagnosisFilters,
  options?: Omit<UseQueryOptions<Diagnosis[]>, 'queryKey' | 'queryFn'>
) {
  const { currentCompanyId } = useCompany()

  return useQuery({
    queryKey: reproductionKeys.diagnosesList(filters),
    queryFn: () => getDiagnoses(currentCompanyId!, filters),
    enabled: !!currentCompanyId,
    ...options,
  })
}

/**
 * Hook para obtener un diagnóstico por ID
 */
export function useDiagnosis(
  diagnosisId: string | undefined,
  options?: Omit<UseQueryOptions<Diagnosis | null>, 'queryKey' | 'queryFn'>
) {
  const { currentCompanyId } = useCompany()

  return useQuery({
    queryKey: reproductionKeys.diagnosis(diagnosisId!),
    queryFn: () => getDiagnosisById(currentCompanyId!, diagnosisId!),
    enabled: !!currentCompanyId && !!diagnosisId,
    ...options,
  })
}

/**
 * Hook para obtener el último diagnóstico de un animal
 */
export function useLastDiagnosis(
  animalId: string | undefined,
  options?: Omit<UseQueryOptions<Diagnosis | null>, 'queryKey' | 'queryFn'>
) {
  const { currentCompanyId } = useCompany()

  return useQuery({
    queryKey: reproductionKeys.lastDiagnosis(animalId!),
    queryFn: () => getLastDiagnosisByAnimalId(currentCompanyId!, animalId!),
    enabled: !!currentCompanyId && !!animalId,
    ...options,
  })
}

/**
 * Hook para obtener diagnóstico de un servicio específico
 */
export function useDiagnosisByService(
  serviceId: string | undefined,
  options?: Omit<UseQueryOptions<Diagnosis | null>, 'queryKey' | 'queryFn'>
) {
  const { currentCompanyId } = useCompany()

  return useQuery({
    queryKey: reproductionKeys.diagnosisByService(serviceId!),
    queryFn: () => getDiagnosisByServiceId(currentCompanyId!, serviceId!),
    enabled: !!currentCompanyId && !!serviceId,
    ...options,
  })
}

/**
 * Hook para obtener hembras preñadas próximas a parir
 */
export function usePregnantNearCalving(
  daysThreshold: number = 30,
  options?: Omit<UseQueryOptions<Diagnosis[]>, 'queryKey' | 'queryFn'>
) {
  const { currentCompanyId } = useCompany()

  return useQuery({
    queryKey: reproductionKeys.pregnantNearCalving(daysThreshold),
    queryFn: () => getPregnantNearCalving(currentCompanyId!, daysThreshold),
    enabled: !!currentCompanyId,
    ...options,
  })
}

/**
 * Hook para obtener hembras con parto atrasado
 */
export function useOverdueCalvings(
  options?: Omit<UseQueryOptions<Diagnosis[]>, 'queryKey' | 'queryFn'>
) {
  const { currentCompanyId } = useCompany()

  return useQuery({
    queryKey: reproductionKeys.overdueCalvings(),
    queryFn: () => getOverdueCalvings(currentCompanyId!),
    enabled: !!currentCompanyId,
    ...options,
  })
}

// ============================================
// Mutation Hooks
// ============================================

/**
 * Hook para crear un nuevo diagnóstico
 * Implementa RN-05 (auto-cálculo FPP) y RN-08 (actualizar estado reproductivo)
 */
export function useCreateDiagnosis() {
  const queryClient = useQueryClient()
  const { currentCompanyId } = useCompany()
  const { currentUser } = useUser()

  return useMutation({
    mutationFn: (data: CreateDiagnosisDTO) =>
      createDiagnosis(currentCompanyId!, data, currentUser!.id),
    
    onSuccess: (newDiagnosis: Diagnosis) => {
      // Invalidar queries de diagnósticos
      queryClient.invalidateQueries({ queryKey: reproductionKeys.diagnoses() })
      queryClient.invalidateQueries({ 
        queryKey: reproductionKeys.lastDiagnosis(newDiagnosis.animalId) 
      })
      queryClient.invalidateQueries({ 
        queryKey: reproductionKeys.diagnosisByService(newDiagnosis.serviceId) 
      })
      
      // Invalidar servicios (para actualizar pendientes de diagnóstico)
      queryClient.invalidateQueries({ queryKey: reproductionKeys.services() })
      
      // Invalidar estadísticas
      queryClient.invalidateQueries({ queryKey: reproductionKeys.stats() })
      
      // TODO: Invalidar queries del Animal (para actualizar estado reproductivo)
      
      toast.success('Diagnóstico registrado exitosamente')
    },
    
    onError: (error: Error) => {
      console.error('Error creating diagnosis:', error)
      toast.error('Error al registrar diagnóstico')
    },
  })
}

/**
 * Hook para actualizar un diagnóstico
 */
export function useUpdateDiagnosis() {
  const queryClient = useQueryClient()
  const { currentCompanyId } = useCompany()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateDiagnosisDTO }) =>
      updateDiagnosis(currentCompanyId!, id, data),
    
    onSuccess: (updatedDiagnosis: Diagnosis | null, variables: { id: string; data: UpdateDiagnosisDTO }) => {
      // Invalidar queries relacionadas
      queryClient.invalidateQueries({ queryKey: reproductionKeys.diagnoses() })
      queryClient.invalidateQueries({ queryKey: reproductionKeys.diagnosis(variables.id) })
      
      if (updatedDiagnosis) {
        queryClient.invalidateQueries({
          queryKey: reproductionKeys.lastDiagnosis(updatedDiagnosis.animalId),
        })
        queryClient.invalidateQueries({
          queryKey: reproductionKeys.diagnosisByService(updatedDiagnosis.serviceId),
        })
      }
      
      toast.success('Diagnóstico actualizado')
    },
    
    onError: (error: Error) => {
      console.error('Error updating diagnosis:', error)
      toast.error('Error al actualizar diagnóstico')
    },
  })
}

/**
 * Hook para eliminar un diagnóstico
 */
export function useDeleteDiagnosis() {
  const queryClient = useQueryClient()
  const { currentCompanyId } = useCompany()

  return useMutation({
    mutationFn: (diagnosisId: string) =>
      deleteDiagnosis(currentCompanyId!, diagnosisId),
    
    onSuccess: () => {
      // Invalidar todas las queries de diagnósticos
      queryClient.invalidateQueries({ queryKey: reproductionKeys.diagnoses() })
      queryClient.invalidateQueries({ queryKey: reproductionKeys.services() })
      queryClient.invalidateQueries({ queryKey: reproductionKeys.stats() })
      
      toast.success('Diagnóstico eliminado')
    },
    
    onError: (error: Error) => {
      console.error('Error deleting diagnosis:', error)
      toast.error('Error al eliminar diagnóstico')
    },
  })
}
