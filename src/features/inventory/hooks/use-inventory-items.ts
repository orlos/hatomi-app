/**
 * Inventory Items Hooks
 * 
 * React Query hooks para gestión de items de inventario
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type {
  InventoryItem,
  ItemFilters,
  CreateInventoryItemDTO,
  UpdateInventoryItemDTO,
  ItemCategory,
} from '../types'
import {
  getInventoryItems,
  getInventoryItemById,
  createInventoryItem,
  updateInventoryItem,
  deleteInventoryItem,
  getLowStockItems,
  getOutOfStockItems,
  getItemsByCategory,
  searchItems,
  getItemsCountByStatus,
} from '../services'
import { inventoryKeys } from './query-keys'

// ============================================
// Query Hooks
// ============================================

/**
 * Hook para obtener lista de items con filtros
 */
export function useInventoryItems(companyId: string, filters?: ItemFilters) {
  return useQuery({
    queryKey: inventoryKeys.itemsList(companyId, filters),
    queryFn: () => getInventoryItems(companyId, filters),
    enabled: !!companyId,
  })
}

/**
 * Hook para obtener un item por ID
 */
export function useInventoryItem(id: string, companyId: string) {
  return useQuery({
    queryKey: inventoryKeys.itemDetail(id, companyId),
    queryFn: () => getInventoryItemById(id, companyId),
    enabled: !!id && !!companyId,
  })
}

/**
 * Hook para obtener items con stock bajo
 */
export function useLowStockItems(companyId: string) {
  return useQuery({
    queryKey: inventoryKeys.itemsLowStock(companyId),
    queryFn: () => getLowStockItems(companyId),
    enabled: !!companyId,
  })
}

/**
 * Hook para obtener items sin stock
 */
export function useOutOfStockItems(companyId: string) {
  return useQuery({
    queryKey: inventoryKeys.itemsOutOfStock(companyId),
    queryFn: () => getOutOfStockItems(companyId),
    enabled: !!companyId,
  })
}

/**
 * Hook para obtener items por categoría
 */
export function useItemsByCategory(companyId: string, category: ItemCategory) {
  return useQuery({
    queryKey: inventoryKeys.itemsByCategory(companyId, category),
    queryFn: () => getItemsByCategory(companyId, category),
    enabled: !!companyId && !!category,
  })
}

/**
 * Hook para buscar items
 */
export function useSearchItems(companyId: string, term: string) {
  return useQuery({
    queryKey: inventoryKeys.itemsSearch(companyId, term),
    queryFn: () => searchItems(companyId, term),
    enabled: !!companyId && term.length >= 2, // Mínimo 2 caracteres
  })
}

/**
 * Hook para obtener conteo de items por estado
 */
export function useItemsCountByStatus(companyId: string) {
  return useQuery({
    queryKey: inventoryKeys.itemsCountByStatus(companyId),
    queryFn: () => getItemsCountByStatus(companyId),
    enabled: !!companyId,
  })
}

// ============================================
// Mutation Hooks
// ============================================

/**
 * Hook para crear un item
 */
export function useCreateItem(companyId: string, userId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (dto: CreateInventoryItemDTO) =>
      createInventoryItem(dto, companyId, userId),
    onSuccess: () => {
      // Invalidar queries relacionadas con items
      queryClient.invalidateQueries({ queryKey: inventoryKeys.items() })
      queryClient.invalidateQueries({ queryKey: inventoryKeys.stats() })
    },
  })
}

/**
 * Hook para actualizar un item
 */
export function useUpdateItem(companyId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: UpdateInventoryItemDTO }) =>
      updateInventoryItem(id, dto, companyId),
    onSuccess: (updatedItem: InventoryItem) => {
      // Actualizar cache del item específico
      queryClient.setQueryData(
        inventoryKeys.itemDetail(updatedItem.id, companyId),
        updatedItem
      )
      
      // Invalidar listas de items
      queryClient.invalidateQueries({ queryKey: inventoryKeys.items() })
      queryClient.invalidateQueries({ queryKey: inventoryKeys.stats() })
    },
  })
}

/**
 * Hook para eliminar un item (soft delete)
 */
export function useDeleteItem(companyId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => deleteInventoryItem(id, companyId),
    onSuccess: () => {
      // Invalidar todas las queries de items
      queryClient.invalidateQueries({ queryKey: inventoryKeys.items() })
      queryClient.invalidateQueries({ queryKey: inventoryKeys.stats() })
    },
  })
}

// ============================================
// Optimistic Updates
// ============================================

/**
 * Hook para actualizar item con optimistic update
 */
export function useOptimisticUpdateItem(companyId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: UpdateInventoryItemDTO }) =>
      updateInventoryItem(id, dto, companyId),
    
    // Optimistic update
    onMutate: async ({ id, dto }: { id: string; dto: UpdateInventoryItemDTO }) => {
      // Cancelar queries en curso
      await queryClient.cancelQueries({
        queryKey: inventoryKeys.itemDetail(id, companyId),
      })

      // Snapshot del valor anterior
      const previousItem = queryClient.getQueryData<InventoryItem>(
        inventoryKeys.itemDetail(id, companyId)
      )

      // Optimistically update
      if (previousItem) {
        queryClient.setQueryData(
          inventoryKeys.itemDetail(id, companyId),
          { ...previousItem, ...dto }
        )
      }

      return { previousItem }
    },

    // Rollback en error
    onError: (_err: unknown, { id }: { id: string }, context?: { previousItem?: InventoryItem }) => {
      if (context?.previousItem) {
        queryClient.setQueryData(
          inventoryKeys.itemDetail(id, companyId),
          context.previousItem
        )
      }
    },

    // Refetch después de success o error
    onSettled: (_data: unknown, _error: unknown, { id }: { id: string }) => {
      queryClient.invalidateQueries({
        queryKey: inventoryKeys.itemDetail(id, companyId),
      })
      queryClient.invalidateQueries({ queryKey: inventoryKeys.items() })
    },
  })
}
