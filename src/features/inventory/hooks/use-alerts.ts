/**
 * Inventory Alerts Hooks
 * 
 * React Query hooks para gestión de alertas de inventario
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type {
  AlertFilters,
  InventoryItem,
  InventoryAlertType,
} from '../types'
import {
  generateAlertsForItem,
  generateAllAlerts,
  getInventoryAlerts,
  getAlertById,
  acknowledgeAlert,
  resolveAlert,
  getActiveAlerts,
  getCriticalAlerts,
  getAlertsByType,
  getAlertsByItem,
  getAlertsCountBySeverity,
  getAlertsCountByType,
} from '../services'
import { inventoryKeys } from './query-keys'

// ============================================
// Query Hooks
// ============================================

/**
 * Hook para obtener lista de alertas con filtros
 */
export function useInventoryAlerts(companyId: string, filters?: AlertFilters) {
  return useQuery({
    queryKey: inventoryKeys.alertsList(companyId, filters),
    queryFn: () => getInventoryAlerts(companyId, filters),
    enabled: !!companyId,
  })
}

/**
 * Hook para obtener una alerta por ID
 */
export function useAlert(id: string, companyId: string) {
  return useQuery({
    queryKey: inventoryKeys.alertDetail(id, companyId),
    queryFn: () => getAlertById(id, companyId),
    enabled: !!id && !!companyId,
  })
}

/**
 * Hook para obtener alertas activas (no resueltas)
 */
export function useActiveAlerts(companyId: string) {
  return useQuery({
    queryKey: inventoryKeys.activeAlerts(companyId),
    queryFn: () => getActiveAlerts(companyId),
    enabled: !!companyId,
    // Refetch más frecuente para alertas activas
    refetchInterval: 60000, // 1 minuto
  })
}

/**
 * Hook para obtener alertas críticas
 */
export function useCriticalAlerts(companyId: string) {
  return useQuery({
    queryKey: inventoryKeys.criticalAlerts(companyId),
    queryFn: () => getCriticalAlerts(companyId),
    enabled: !!companyId,
    // Refetch muy frecuente para alertas críticas
    refetchInterval: 30000, // 30 segundos
  })
}

/**
 * Hook para obtener alertas por tipo
 */
export function useAlertsByType(companyId: string, type: InventoryAlertType) {
  return useQuery({
    queryKey: inventoryKeys.alertsByType(companyId, type),
    queryFn: () => getAlertsByType(companyId, type),
    enabled: !!companyId && !!type,
  })
}

/**
 * Hook para obtener alertas de un item
 */
export function useAlertsByItem(itemId: string, companyId: string) {
  return useQuery({
    queryKey: inventoryKeys.alertsByItem(itemId, companyId),
    queryFn: () => getAlertsByItem(itemId, companyId),
    enabled: !!itemId && !!companyId,
  })
}

/**
 * Hook para obtener conteo de alertas por severidad
 */
export function useAlertsCountBySeverity(companyId: string) {
  return useQuery({
    queryKey: inventoryKeys.alertsCountBySeverity(companyId),
    queryFn: () => getAlertsCountBySeverity(companyId),
    enabled: !!companyId,
  })
}

/**
 * Hook para obtener conteo de alertas por tipo
 */
export function useAlertsCountByType(companyId: string) {
  return useQuery({
    queryKey: inventoryKeys.alertsCountByType(companyId),
    queryFn: () => getAlertsCountByType(companyId),
    enabled: !!companyId,
  })
}

// ============================================
// Generation Hooks
// ============================================

/**
 * Hook para generar alertas de un item
 */
export function useGenerateAlertsForItem(companyId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (item: InventoryItem) => generateAlertsForItem(item, companyId),
    onSuccess: () => {
      // Invalidar queries de alertas
      queryClient.invalidateQueries({ queryKey: inventoryKeys.alerts() })
    },
  })
}

/**
 * Hook para generar todas las alertas
 */
export function useGenerateAllAlerts(companyId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (items: InventoryItem[]) => generateAllAlerts(items, companyId),
    onSuccess: () => {
      // Invalidar queries de alertas
      queryClient.invalidateQueries({ queryKey: inventoryKeys.alerts() })
    },
  })
}

// ============================================
// Action Hooks
// ============================================

/**
 * Hook para reconocer una alerta
 */
export function useAcknowledgeAlert(companyId: string, userId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (alertId: string) => acknowledgeAlert(alertId, companyId, userId),
    onSuccess: (updatedAlert: { id: string }) => {
      // Actualizar cache de la alerta específica
      queryClient.setQueryData(
        inventoryKeys.alertDetail(updatedAlert.id, companyId),
        updatedAlert
      )
      
      // Invalidar listas de alertas
      queryClient.invalidateQueries({ queryKey: inventoryKeys.alerts() })
    },
  })
}

/**
 * Hook para resolver una alerta
 */
export function useResolveAlert(companyId: string, userId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ alertId, resolution }: { alertId: string; resolution: string }) =>
      resolveAlert(alertId, resolution, companyId, userId),
    onSuccess: (updatedAlert: { id: string }) => {
      // Actualizar cache de la alerta específica
      queryClient.setQueryData(
        inventoryKeys.alertDetail(updatedAlert.id, companyId),
        updatedAlert
      )
      
      // Invalidar listas de alertas
      queryClient.invalidateQueries({ queryKey: inventoryKeys.alerts() })
      queryClient.invalidateQueries({ queryKey: inventoryKeys.stats() })
    },
  })
}

// ============================================
// Batch Actions
// ============================================

/**
 * Hook para reconocer múltiples alertas
 */
export function useBatchAcknowledgeAlerts(companyId: string, userId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (alertIds: string[]) => {
      const promises = alertIds.map((id) => acknowledgeAlert(id, companyId, userId))
      return Promise.all(promises)
    },
    onSuccess: () => {
      // Invalidar todas las queries de alertas
      queryClient.invalidateQueries({ queryKey: inventoryKeys.alerts() })
    },
  })
}

/**
 * Hook para resolver múltiples alertas
 */
export function useBatchResolveAlerts(companyId: string, userId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: Array<{ alertId: string; resolution: string }>) => {
      const promises = data.map(({ alertId, resolution }) =>
        resolveAlert(alertId, resolution, companyId, userId)
      )
      return Promise.all(promises)
    },
    onSuccess: () => {
      // Invalidar todas las queries de alertas
      queryClient.invalidateQueries({ queryKey: inventoryKeys.alerts() })
      queryClient.invalidateQueries({ queryKey: inventoryKeys.stats() })
    },
  })
}
