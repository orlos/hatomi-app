/**
 * Reproduction Module - Service Hooks
 * 
 * React Query hooks for managing reproductive services
 */

import { useMutation, useQuery, useQueryClient, type UseQueryOptions } from '@tanstack/react-query'
import { useCompany } from '@/features/auth/hooks/use-company'
import { useUser } from '@/features/auth/hooks/use-user'
import type { Service, CreateServiceDTO, UpdateServiceDTO, ServiceFilters } from '../types'
import {
  getServices,
  getServiceById,
  getLastServiceByAnimalId,
  createService,
  updateService,
  deleteService,
  getServicesPendingDiagnosis,
  getServicesByBull,
} from '../services'
import { reproductionKeys } from './query-keys'
import { toast } from 'sonner'

// ============================================
// Query Hooks
// ============================================

/**
 * Hook para obtener lista de servicios
 */
export function useServices(
  filters?: ServiceFilters,
  options?: Omit<UseQueryOptions<Service[]>, 'queryKey' | 'queryFn'>
) {
  const { currentCompanyId } = useCompany()

  return useQuery({
    queryKey: reproductionKeys.servicesList(filters),
    queryFn: () => getServices(currentCompanyId!, filters),
    enabled: !!currentCompanyId,
    ...options,
  })
}

/**
 * Hook para obtener un servicio por ID
 */
export function useService(
  serviceId: string | undefined,
  options?: Omit<UseQueryOptions<Service | null>, 'queryKey' | 'queryFn'>
) {
  const { currentCompanyId } = useCompany()

  return useQuery({
    queryKey: reproductionKeys.service(serviceId!),
    queryFn: () => getServiceById(currentCompanyId!, serviceId!),
    enabled: !!currentCompanyId && !!serviceId,
    ...options,
  })
}

/**
 * Hook para obtener el último servicio de un animal
 */
export function useLastService(
  animalId: string | undefined,
  options?: Omit<UseQueryOptions<Service | null>, 'queryKey' | 'queryFn'>
) {
  const { currentCompanyId } = useCompany()

  return useQuery({
    queryKey: reproductionKeys.lastService(animalId!),
    queryFn: () => getLastServiceByAnimalId(currentCompanyId!, animalId!),
    enabled: !!currentCompanyId && !!animalId,
    ...options,
  })
}

/**
 * Hook para obtener servicios pendientes de diagnóstico
 */
export function useServicesPendingDiagnosis(
  options?: Omit<UseQueryOptions<Service[]>, 'queryKey' | 'queryFn'>
) {
  const { currentCompanyId } = useCompany()

  return useQuery({
    queryKey: reproductionKeys.servicesPendingDiagnosis(),
    queryFn: () => getServicesPendingDiagnosis(currentCompanyId!),
    enabled: !!currentCompanyId,
    ...options,
  })
}

/**
 * Hook para obtener servicios de un toro específico
 */
export function useServicesByBull(
  bullId: string | undefined,
  options?: Omit<UseQueryOptions<Service[]>, 'queryKey' | 'queryFn'>
) {
  const { currentCompanyId } = useCompany()

  return useQuery({
    queryKey: reproductionKeys.servicesByBull(bullId!),
    queryFn: () => getServicesByBull(currentCompanyId!, bullId!),
    enabled: !!currentCompanyId && !!bullId,
    ...options,
  })
}

// ============================================
// Mutation Hooks
// ============================================

/**
 * Hook para crear un nuevo servicio
 */
export function useCreateService() {
  const queryClient = useQueryClient()
  const { currentCompanyId } = useCompany()
  const { currentUser } = useUser()

  return useMutation({
    mutationFn: (data: CreateServiceDTO) =>
      createService(currentCompanyId!, data, currentUser!.id),
    
    onSuccess: (newService: Service) => {
      // Invalidar queries relacionadas
      queryClient.invalidateQueries({ queryKey: reproductionKeys.services() })
      queryClient.invalidateQueries({ queryKey: reproductionKeys.lastService(newService.animalId) })
      
      // Invalidar estadísticas
      queryClient.invalidateQueries({ queryKey: reproductionKeys.stats() })
      
      toast.success('Servicio registrado exitosamente')
    },
    
    onError: (error: Error) => {
      console.error('Error creating service:', error)
      toast.error('Error al registrar servicio')
    },
  })
}

/**
 * Hook para actualizar un servicio
 */
export function useUpdateService() {
  const queryClient = useQueryClient()
  const { currentCompanyId } = useCompany()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateServiceDTO }) =>
      updateService(currentCompanyId!, id, data),
    
    onSuccess: (updatedService: Service | null, variables: { id: string; data: UpdateServiceDTO }) => {
      // Invalidar queries relacionadas
      queryClient.invalidateQueries({ queryKey: reproductionKeys.services() })
      queryClient.invalidateQueries({ queryKey: reproductionKeys.service(variables.id) })
      
      if (updatedService) {
        queryClient.invalidateQueries({
          queryKey: reproductionKeys.lastService(updatedService.animalId),
        })
      }
      
      toast.success('Servicio actualizado')
    },
    
    onError: (error: Error) => {
      console.error('Error updating service:', error)
      toast.error('Error al actualizar servicio')
    },
  })
}

/**
 * Hook para eliminar un servicio
 */
export function useDeleteService() {
  const queryClient = useQueryClient()
  const { currentCompanyId } = useCompany()

  return useMutation({
    mutationFn: (serviceId: string) =>
      deleteService(currentCompanyId!, serviceId),
    
    onSuccess: () => {
      // Invalidar todas las queries de servicios
      queryClient.invalidateQueries({ queryKey: reproductionKeys.services() })
      queryClient.invalidateQueries({ queryKey: reproductionKeys.stats() })
      
      toast.success('Servicio eliminado')
    },
    
    onError: (error: Error) => {
      console.error('Error deleting service:', error)
      toast.error('Error al eliminar servicio')
    },
  })
}
