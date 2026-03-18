/**
 * Alerts Hooks
 * 
 * React Query hooks for production alerts
 */

import { useQuery, useMutation, useQueryClient, type UseQueryOptions } from '@tanstack/react-query'
import { useUser } from '@/features/auth/hooks/use-user'
import { useCompany } from '@/features/auth/hooks/use-company'
import { milkQueryKeys } from './query-keys'
import type { ProductionAlert, AlertType, AlertSeverity } from '../types'
import {
  getAlerts,
  getActiveAlerts,
  getCriticalAlerts,
  acknowledgeAlert,
  resolveAlert,
  deleteAlert,
  countAlertsByType,
} from '../services'

// ============================================
// Queries
// ============================================

/**
 * Hook para obtener todas las alertas con filtros
 */
export function useAlerts(
  animalId?: string,
  type?: AlertType,
  severity?: AlertSeverity,
  acknowledged?: boolean,
  resolved?: boolean,
  options?: Omit<UseQueryOptions<ProductionAlert[], Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: milkQueryKeys.alertList(company?.id || '', animalId, type, severity, acknowledged, resolved),
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return getAlerts(company.id, animalId, type, severity, acknowledged, resolved)
    },
    enabled: !!company?.id,
    refetchInterval: 1000 * 60 * 5, // Refresh every 5 minutes
    ...options,
  })
}

/**
 * Hook para obtener alertas activas (no resueltas)
 */
export function useActiveAlerts(
  options?: Omit<UseQueryOptions<ProductionAlert[], Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: milkQueryKeys.activeAlerts(company?.id || ''),
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return getActiveAlerts(company.id)
    },
    enabled: !!company?.id,
    refetchInterval: 1000 * 60 * 5, // Refresh every 5 minutes
    ...options,
  })
}

/**
 * Hook para obtener alertas críticas activas
 */
export function useCriticalAlerts(
  options?: Omit<UseQueryOptions<ProductionAlert[], Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: milkQueryKeys.criticalAlerts(company?.id || ''),
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return getCriticalAlerts(company.id)
    },
    enabled: !!company?.id,
    refetchInterval: 1000 * 60 * 3, // Refresh every 3 minutes (more frequent for critical)
    ...options,
  })
}

/**
 * Hook para contar alertas por tipo
 */
export function useAlertCounts(
  options?: Omit<UseQueryOptions<Record<AlertType, number>, Error>, 'queryKey' | 'queryFn'>
) {
  const { company } = useCompany()

  return useQuery({
    queryKey: milkQueryKeys.alertCounts(company?.id || ''),
    queryFn: () => {
      if (!company?.id) throw new Error('No company selected')
      return countAlertsByType(company.id)
    },
    enabled: !!company?.id,
    refetchInterval: 1000 * 60 * 5,
    ...options,
  })
}

// ============================================
// Mutations
// ============================================

/**
 * Hook para reconocer una alerta
 */
export function useAcknowledgeAlert() {
  const queryClient = useQueryClient()
  const { user } = useUser()
  const { company } = useCompany()

  return useMutation({
    mutationFn: (alertId: string) => {
      if (!company?.id || !user?.id) throw new Error('Missing required context')
      return acknowledgeAlert(alertId, company.id, user.id)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: milkQueryKeys.alerts() })
    },
  })
}

/**
 * Hook para resolver una alerta
 */
export function useResolveAlert() {
  const queryClient = useQueryClient()
  const { user } = useUser()
  const { company } = useCompany()

  return useMutation({
    mutationFn: ({ alertId, resolution }: { alertId: string; resolution?: string }) => {
      if (!company?.id || !user?.id) throw new Error('Missing required context')
      return resolveAlert(alertId, company.id, user.id, resolution)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: milkQueryKeys.alerts() })
    },
  })
}

/**
 * Hook para eliminar una alerta
 */
export function useDeleteAlert() {
  const queryClient = useQueryClient()
  const { company } = useCompany()

  return useMutation({
    mutationFn: (alertId: string) => {
      if (!company?.id) throw new Error('No company selected')
      return deleteAlert(alertId, company.id)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: milkQueryKeys.alerts() })
    },
  })
}
