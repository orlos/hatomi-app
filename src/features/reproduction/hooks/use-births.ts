/**
 * Reproduction Module - Birth Hooks
 * 
 * React Query hooks for managing births
 * Implements RN-11 (auto-create calf animals)
 */

import { useMutation, useQuery, useQueryClient, type UseQueryOptions } from '@tanstack/react-query'
import { useCompany } from '@/features/auth/hooks/use-company'
import { useUser } from '@/features/auth/hooks/use-user'
import type { Birth, CreateBirthDTO, UpdateBirthDTO, BirthFilters } from '../types'
import {
  getBirths,
  getBirthById,
  getLastBirthByAnimalId,
  getBirthsByAnimalId,
  createBirth,
  updateBirth,
  deleteBirth,
  getRecentBirths,
  getBirthsWithComplications,
} from '../services'
import { reproductionKeys } from './query-keys'
import { toast } from 'sonner'

// ============================================
// Query Hooks
// ============================================

/**
 * Hook para obtener lista de partos
 */
export function useBirths(
  filters?: BirthFilters,
  options?: Omit<UseQueryOptions<Birth[]>, 'queryKey' | 'queryFn'>
) {
  const { currentCompanyId } = useCompany()

  return useQuery({
    queryKey: reproductionKeys.birthsList(filters),
    queryFn: () => getBirths(currentCompanyId!, filters),
    enabled: !!currentCompanyId,
    ...options,
  })
}

/**
 * Hook para obtener un parto por ID
 */
export function useBirth(
  birthId: string | undefined,
  options?: Omit<UseQueryOptions<Birth | null>, 'queryKey' | 'queryFn'>
) {
  const { currentCompanyId } = useCompany()

  return useQuery({
    queryKey: reproductionKeys.birth(birthId!),
    queryFn: () => getBirthById(currentCompanyId!, birthId!),
    enabled: !!currentCompanyId && !!birthId,
    ...options,
  })
}

/**
 * Hook para obtener el último parto de un animal
 */
export function useLastBirth(
  animalId: string | undefined,
  options?: Omit<UseQueryOptions<Birth | null>, 'queryKey' | 'queryFn'>
) {
  const { currentCompanyId } = useCompany()

  return useQuery({
    queryKey: reproductionKeys.lastBirth(animalId!),
    queryFn: () => getLastBirthByAnimalId(currentCompanyId!, animalId!),
    enabled: !!currentCompanyId && !!animalId,
    ...options,
  })
}

/**
 * Hook para obtener todos los partos de un animal (historial)
 */
export function useBirthsByAnimal(
  animalId: string | undefined,
  options?: Omit<UseQueryOptions<Birth[]>, 'queryKey' | 'queryFn'>
) {
  const { currentCompanyId } = useCompany()

  return useQuery({
    queryKey: reproductionKeys.birthsByAnimal(animalId!),
    queryFn: () => getBirthsByAnimalId(currentCompanyId!, animalId!),
    enabled: !!currentCompanyId && !!animalId,
    ...options,
  })
}

/**
 * Hook para obtener partos recientes (últimos N días)
 */
export function useRecentBirths(
  days: number = 30,
  options?: Omit<UseQueryOptions<Birth[]>, 'queryKey' | 'queryFn'>
) {
  const { currentCompanyId } = useCompany()

  return useQuery({
    queryKey: reproductionKeys.recentBirths(days),
    queryFn: () => getRecentBirths(currentCompanyId!, days),
    enabled: !!currentCompanyId,
    ...options,
  })
}

/**
 * Hook para obtener partos con complicaciones
 */
export function useBirthsWithComplications(
  options?: Omit<UseQueryOptions<Birth[]>, 'queryKey' | 'queryFn'>
) {
  const { currentCompanyId } = useCompany()

  return useQuery({
    queryKey: reproductionKeys.birthsWithComplications(),
    queryFn: () => getBirthsWithComplications(currentCompanyId!),
    enabled: !!currentCompanyId,
    ...options,
  })
}

// ============================================
// Mutation Hooks
// ============================================

/**
 * Hook para crear un nuevo parto
 * Implementa RN-11: Auto-creación de crías con genealogía completa
 */
export function useCreateBirth() {
  const queryClient = useQueryClient()
  const { currentCompanyId } = useCompany()
  const { currentUser } = useUser()

  return useMutation({
    mutationFn: (data: CreateBirthDTO) =>
      createBirth(currentCompanyId!, data, currentUser!.id),
    
    onSuccess: (newBirth: Birth) => {
      // Invalidar queries de partos
      queryClient.invalidateQueries({ queryKey: reproductionKeys.births() })
      queryClient.invalidateQueries({ 
        queryKey: reproductionKeys.lastBirth(newBirth.animalId) 
      })
      queryClient.invalidateQueries({ 
        queryKey: reproductionKeys.birthsByAnimal(newBirth.animalId) 
      })
      
      // Invalidar diagnósticos (para actualizar estado de preñada → abierta)
      queryClient.invalidateQueries({ queryKey: reproductionKeys.diagnoses() })
      
      // Invalidar estadísticas
      queryClient.invalidateQueries({ queryKey: reproductionKeys.stats() })
      
      // TODO: Invalidar queries del Animal (para actualizar estado reproductivo)
      // TODO: Invalidar queries de Animals (para mostrar las crías recién creadas)
      
      const calfCount = newBirth.calves.length
      const message = calfCount === 1 
        ? 'Parto registrado exitosamente. Cría creada automáticamente.'
        : `Parto registrado exitosamente. ${calfCount} crías creadas automáticamente.`
      
      toast.success(message)
    },
    
    onError: (error: Error) => {
      console.error('Error creating birth:', error)
      toast.error('Error al registrar parto')
    },
  })
}

/**
 * Hook para actualizar un parto
 * Nota: No permite actualizar las crías (eso se hace en Animal Service)
 */
export function useUpdateBirth() {
  const queryClient = useQueryClient()
  const { currentCompanyId } = useCompany()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateBirthDTO }) =>
      updateBirth(currentCompanyId!, id, data),
    
    onSuccess: (updatedBirth: Birth | null, variables: { id: string; data: UpdateBirthDTO }) => {
      // Invalidar queries relacionadas
      queryClient.invalidateQueries({ queryKey: reproductionKeys.births() })
      queryClient.invalidateQueries({ queryKey: reproductionKeys.birth(variables.id) })
      
      if (updatedBirth) {
        queryClient.invalidateQueries({
          queryKey: reproductionKeys.lastBirth(updatedBirth.animalId),
        })
        queryClient.invalidateQueries({
          queryKey: reproductionKeys.birthsByAnimal(updatedBirth.animalId),
        })
      }
      
      toast.success('Parto actualizado')
    },
    
    onError: (error: Error) => {
      console.error('Error updating birth:', error)
      toast.error('Error al actualizar parto')
    },
  })
}

/**
 * Hook para eliminar un parto
 * ADVERTENCIA: Esto NO elimina los animales hijos creados
 */
export function useDeleteBirth() {
  const queryClient = useQueryClient()
  const { currentCompanyId } = useCompany()

  return useMutation({
    mutationFn: (birthId: string) =>
      deleteBirth(currentCompanyId!, birthId),
    
    onSuccess: () => {
      // Invalidar todas las queries de partos
      queryClient.invalidateQueries({ queryKey: reproductionKeys.births() })
      queryClient.invalidateQueries({ queryKey: reproductionKeys.stats() })
      
      toast.success('Parto eliminado')
      toast.info('Las crías no fueron eliminadas automáticamente')
    },
    
    onError: (error: Error) => {
      console.error('Error deleting birth:', error)
      toast.error('Error al eliminar parto')
    },
  })
}
