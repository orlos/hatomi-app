/**
 * Inventory Movements Hooks
 * 
 * React Query hooks para gestión de movimientos de inventario
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type {
  MovementFilters,
  CreateMovementDTO,
  UpdateMovementDTO,
  MovementType,
} from '../types'
import {
  getInventoryMovements,
  getMovementById,
  createInventoryMovement,
  updateInventoryMovement,
  correctInventoryMovement,
  getMovementsByItem,
  getRecentMovements,
  getMovementsByType,
  getLastMovementForItem,
  getMovementsCountByType,
} from '../services'
import { inventoryKeys } from './query-keys'

// ============================================
// Query Hooks
// ============================================

/**
 * Hook para obtener lista de movimientos con filtros
 */
export function useInventoryMovements(companyId: string, filters?: MovementFilters) {
  return useQuery({
    queryKey: inventoryKeys.movementsList(companyId, filters),
    queryFn: () => getInventoryMovements(companyId, filters),
    enabled: !!companyId,
  })
}

/**
 * Hook para obtener un movimiento por ID
 */
export function useMovement(id: string, companyId: string) {
  return useQuery({
    queryKey: inventoryKeys.movementDetail(id, companyId),
    queryFn: () => getMovementById(id, companyId),
    enabled: !!id && !!companyId,
  })
}

/**
 * Hook para obtener movimientos de un item
 */
export function useMovementsByItem(itemId: string, companyId: string, limit?: number) {
  return useQuery({
    queryKey: inventoryKeys.movementsByItem(itemId, companyId, limit),
    queryFn: () => getMovementsByItem(itemId, companyId, limit),
    enabled: !!itemId && !!companyId,
  })
}

/**
 * Hook para obtener movimientos recientes
 */
export function useRecentMovements(companyId: string, days: number = 30, limit?: number) {
  return useQuery({
    queryKey: inventoryKeys.recentMovements(companyId, days, limit),
    queryFn: () => getRecentMovements(companyId, days, limit),
    enabled: !!companyId,
  })
}

/**
 * Hook para obtener movimientos por tipo
 */
export function useMovementsByType(companyId: string, type: MovementType, limit?: number) {
  return useQuery({
    queryKey: inventoryKeys.movementsByType(companyId, type, limit),
    queryFn: () => getMovementsByType(companyId, type, limit),
    enabled: !!companyId && !!type,
  })
}

/**
 * Hook para obtener el último movimiento de un item
 */
export function useLastMovementForItem(itemId: string, companyId: string) {
  return useQuery({
    queryKey: inventoryKeys.lastMovementForItem(itemId, companyId),
    queryFn: () => getLastMovementForItem(itemId, companyId),
    enabled: !!itemId && !!companyId,
  })
}

/**
 * Hook para obtener conteo de movimientos por tipo
 */
export function useMovementsCountByType(
  companyId: string,
  startDate?: string,
  endDate?: string
) {
  return useQuery({
    queryKey: inventoryKeys.movementsCountByType(companyId, startDate, endDate),
    queryFn: () => getMovementsCountByType(companyId, startDate, endDate),
    enabled: !!companyId,
  })
}

// ============================================
// Mutation Hooks
// ============================================

/**
 * Hook para crear un movimiento
 */
export function useCreateMovement(companyId: string, userId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (dto: CreateMovementDTO) =>
      createInventoryMovement(dto, companyId, userId),
    onSuccess: (newMovement: { itemId: string }) => {
      // Invalidar queries de movimientos
      queryClient.invalidateQueries({ queryKey: inventoryKeys.movements() })
      
      // Invalidar queries del item afectado
      queryClient.invalidateQueries({
        queryKey: inventoryKeys.itemDetail(newMovement.itemId, companyId),
      })
      queryClient.invalidateQueries({ queryKey: inventoryKeys.items() })
      
      // Invalidar estadísticas y alertas
      queryClient.invalidateQueries({ queryKey: inventoryKeys.stats() })
      queryClient.invalidateQueries({ queryKey: inventoryKeys.alerts() })
    },
  })
}

/**
 * Hook para actualizar un movimiento
 */
export function useUpdateMovement(companyId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: UpdateMovementDTO }) =>
      updateInventoryMovement(id, dto, companyId),
    onSuccess: (updatedMovement: { id: string }) => {
      // Actualizar cache del movimiento específico
      queryClient.setQueryData(
        inventoryKeys.movementDetail(updatedMovement.id, companyId),
        updatedMovement
      )
      
      // Invalidar listas
      queryClient.invalidateQueries({ queryKey: inventoryKeys.movements() })
    },
  })
}

/**
 * Hook para corregir un movimiento
 */
export function useCorrectMovement(companyId: string, userId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ movementId, reason }: { movementId: string; reason: string }) =>
      correctInventoryMovement(movementId, reason, companyId, userId),
    onSuccess: (correctionMovement: { itemId: string }) => {
      // Invalidar queries de movimientos
      queryClient.invalidateQueries({ queryKey: inventoryKeys.movements() })
      
      // Invalidar queries del item afectado
      queryClient.invalidateQueries({
        queryKey: inventoryKeys.itemDetail(correctionMovement.itemId, companyId),
      })
      queryClient.invalidateQueries({ queryKey: inventoryKeys.items() })
      
      // Invalidar estadísticas
      queryClient.invalidateQueries({ queryKey: inventoryKeys.stats() })
    },
  })
}

// ============================================
// Optimistic Updates
// ============================================

/**
 * Hook para crear movimiento con feedback optimista
 */
export function useOptimisticCreateMovement(companyId: string, userId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (dto: CreateMovementDTO) =>
      createInventoryMovement(dto, companyId, userId),
    
    // Optimistic update del item
    onMutate: async (dto: CreateMovementDTO) => {
      // Cancelar queries del item
      await queryClient.cancelQueries({
        queryKey: inventoryKeys.itemDetail(dto.itemId, companyId),
      })

      // Snapshot del item anterior
      const previousItem = queryClient.getQueryData(
        inventoryKeys.itemDetail(dto.itemId, companyId)
      )

      // Aquí podríamos actualizar optimísticamente el stock
      // pero por seguridad esperamos la respuesta del servidor

      return { previousItem, itemId: dto.itemId }
    },

    // Success
    onSuccess: (newMovement: { itemId: string }) => {
      queryClient.invalidateQueries({ queryKey: inventoryKeys.movements() })
      queryClient.invalidateQueries({
        queryKey: inventoryKeys.itemDetail(newMovement.itemId, companyId),
      })
      queryClient.invalidateQueries({ queryKey: inventoryKeys.items() })
      queryClient.invalidateQueries({ queryKey: inventoryKeys.stats() })
      queryClient.invalidateQueries({ queryKey: inventoryKeys.alerts() })
    },

    // Rollback en error
    onError: (_err: unknown, dto: CreateMovementDTO, context?: { previousItem?: unknown }) => {
      if (context?.previousItem) {
        queryClient.setQueryData(
          inventoryKeys.itemDetail(dto.itemId, companyId),
          context.previousItem
        )
      }
    },
  })
}
