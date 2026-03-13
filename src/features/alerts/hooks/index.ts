/**
 * Alerts Hooks
 * 
 * React Query hooks para gestión de alertas
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { AlertFilters } from '../types'
import {
  getAlerts,
  getAlertById,
  getActiveAlerts,
  getCriticalAlerts,
  getAlertStats,
  acknowledgeAlert,
  resolveAlert,
  dismissAlert,
  deleteAlert,
} from '../services/alert-service'
import { alertKeys } from './query-keys'

// ============================================
// Query Hooks
// ============================================

/**
 * Hook para obtener lista de alertas con filtros
 */
export function useAlerts(companyId: string, filters?: AlertFilters) {
  return useQuery({
    queryKey: alertKeys.list(companyId, filters),
    queryFn: () => getAlerts(companyId, filters),
    enabled: !!companyId,
    refetchInterval: 60000, // Refetch cada minuto
    refetchOnWindowFocus: true,
  })
}

/**
 * Hook para obtener una alerta por ID
 */
export function useAlert(id: string, companyId: string) {
  return useQuery({
    queryKey: alertKeys.detail(id, companyId),
    queryFn: () => getAlertById(id, companyId),
    enabled: !!id && !!companyId,
  })
}

/**
 * Hook para obtener alertas activas
 */
export function useActiveAlerts(companyId: string) {
  return useQuery({
    queryKey: alertKeys.actives(companyId),
    queryFn: () => getActiveAlerts(companyId),
    enabled: !!companyId,
    refetchInterval: 30000, // Refetch cada 30 segundos (más frecuente)
    refetchOnWindowFocus: true,
  })
}

/**
 * Hook para obtener alertas críticas
 */
export function useCriticalAlerts(companyId: string) {
  return useQuery({
    queryKey: alertKeys.criticals(companyId),
    queryFn: () => getCriticalAlerts(companyId),
    enabled: !!companyId,
    refetchInterval: 30000,
    refetchOnWindowFocus: true,
  })
}

/**
 * Hook para obtener estadísticas
 */
export function useAlertStats(companyId: string) {
  return useQuery({
    queryKey: alertKeys.stats(companyId),
    queryFn: () => getAlertStats(companyId),
    enabled: !!companyId,
    refetchInterval: 60000,
  })
}

// ============================================
// Mutation Hooks
// ============================================

/**
 * Hook para marcar alerta como vista (acknowledge)
 */
export function useAcknowledgeAlert() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({
      id,
      companyId,
      userId,
    }: {
      id: string
      companyId: string
      userId: string
    }) => acknowledgeAlert(id, companyId, userId),
    onSuccess: (_data: unknown, variables: { id: string; companyId: string; userId: string }) => {
      // Invalidar queries relacionadas
      queryClient.invalidateQueries({ queryKey: alertKeys.lists() })
      queryClient.invalidateQueries({ queryKey: alertKeys.actives(variables.companyId) })
      queryClient.invalidateQueries({ queryKey: alertKeys.detail(variables.id, variables.companyId) })
      queryClient.invalidateQueries({ queryKey: alertKeys.stats(variables.companyId) })
    },
  })
}

/**
 * Hook para resolver alerta
 */
export function useResolveAlert() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({
      id,
      resolution,
      companyId,
      userId,
      createRelatedEvent = false,
    }: {
      id: string
      resolution: string
      companyId: string
      userId: string
      createRelatedEvent?: boolean
    }) => resolveAlert(id, { resolution, createRelatedEvent }, companyId, userId),
    onSuccess: (alert: any, variables: {
      id: string
      resolution: string
      companyId: string
      userId: string
      createRelatedEvent?: boolean
    }) => {
      // Invalidar queries
      queryClient.invalidateQueries({ queryKey: alertKeys.lists() })
      queryClient.invalidateQueries({ queryKey: alertKeys.actives(variables.companyId) })
      queryClient.invalidateQueries({ queryKey: alertKeys.criticals(variables.companyId) })
      queryClient.invalidateQueries({ queryKey: alertKeys.detail(variables.id, variables.companyId) })
      queryClient.invalidateQueries({ queryKey: alertKeys.stats(variables.companyId) })
      
      // Si tiene entidad relacionada, invalidar también esas queries
      if (alert.relatedEntityId && alert.relatedEntityType) {
        // Invalidar queries del animal/item relacionado
        switch (alert.relatedEntityType) {
          case 'animal':
            queryClient.invalidateQueries({ queryKey: ['animals', 'detail', alert.relatedEntityId] })
            break
          case 'inventory_item':
            queryClient.invalidateQueries({ queryKey: ['inventory', 'items', 'detail', alert.relatedEntityId] })
            break
        }
      }
    },
  })
}

/**
 * Hook para ignorar alerta
 */
export function useDismissAlert() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({
      id,
      dismissalReason,
      companyId,
      userId,
    }: {
      id: string
      dismissalReason: string
      companyId: string
      userId: string
    }) => dismissAlert(id, { dismissalReason }, companyId, userId),
    onSuccess: (_data: unknown, variables: { id: string; dismissalReason: string; companyId: string; userId: string }) => {
      queryClient.invalidateQueries({ queryKey: alertKeys.lists() })
      queryClient.invalidateQueries({ queryKey: alertKeys.actives(variables.companyId) })
      queryClient.invalidateQueries({ queryKey: alertKeys.detail(variables.id, variables.companyId) })
      queryClient.invalidateQueries({ queryKey: alertKeys.stats(variables.companyId) })
    },
  })
}

/**
 * Hook para eliminar alerta
 */
export function useDeleteAlert() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ id, companyId }: { id: string; companyId: string }) =>
      deleteAlert(id, companyId),
    onSuccess: (_data: unknown, variables: { id: string; companyId: string }) => {
      queryClient.invalidateQueries({ queryKey: alertKeys.lists() })
      queryClient.invalidateQueries({ queryKey: alertKeys.actives(variables.companyId) })
      queryClient.invalidateQueries({ queryKey: alertKeys.stats(variables.companyId) })
    },
  })
}
