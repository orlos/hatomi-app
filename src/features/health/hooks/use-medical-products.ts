/**
 * Medical Products Hooks
 * 
 * React Query hooks para gestión de productos médicos
 */

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type {
  MedicalProduct,
  CreateMedicalProductDTO,
  UpdateMedicalProductDTO,
  MedicalProductFilters,
  ProductType,
} from '../types'
import {
  getMedicalProducts,
  getMedicalProductById,
  createMedicalProduct,
  updateMedicalProduct,
  deleteMedicalProduct,
  getProductsByType,
  getLowStockProducts,
  updateProductStock,
  searchMedicalProducts,
} from '../services'

// ============================================
// Query Keys
// ============================================

export const medicalProductKeys = {
  all: ['medical-products'] as const,
  lists: () => [...medicalProductKeys.all, 'list'] as const,
  list: (filters?: MedicalProductFilters) =>
    [...medicalProductKeys.lists(), filters] as const,
  details: () => [...medicalProductKeys.all, 'detail'] as const,
  detail: (id: string) => [...medicalProductKeys.details(), id] as const,
  byType: (type: ProductType) =>
    [...medicalProductKeys.all, 'by-type', type] as const,
  lowStock: () => [...medicalProductKeys.all, 'low-stock'] as const,
  search: (query: string) =>
    [...medicalProductKeys.all, 'search', query] as const,
}

// ============================================
// Query Hooks
// ============================================

/**
 * Get all medical products with optional filters
 */
export function useMedicalProducts(filters?: MedicalProductFilters) {
  return useQuery({
    queryKey: medicalProductKeys.list(filters),
    queryFn: () => getMedicalProducts(filters),
  })
}

/**
 * Get single medical product by ID
 */
export function useMedicalProduct(id: string) {
  return useQuery({
    queryKey: medicalProductKeys.detail(id),
    queryFn: () => getMedicalProductById(id),
    enabled: !!id,
  })
}

/**
 * Get products by type
 */
export function useProductsByType(type: ProductType) {
  return useQuery({
    queryKey: medicalProductKeys.byType(type),
    queryFn: () => getProductsByType(type),
    enabled: !!type,
  })
}

/**
 * Get low stock products
 */
export function useLowStockProducts() {
  return useQuery({
    queryKey: medicalProductKeys.lowStock(),
    queryFn: () => getLowStockProducts(),
  })
}

/**
 * Search medical products
 */
export function useSearchMedicalProducts(query: string) {
  return useQuery({
    queryKey: medicalProductKeys.search(query),
    queryFn: () => searchMedicalProducts(query),
    enabled: query.length >= 2, // Minimum 2 characters
  })
}

// ============================================
// Mutation Hooks
// ============================================

/**
 * Create medical product
 */
export function useCreateMedicalProduct() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateMedicalProductDTO) => createMedicalProduct(data),
    onSuccess: (newProduct) => {
      // Invalidate lists
      queryClient.invalidateQueries({ queryKey: medicalProductKeys.lists() })

      // Optimistically add to cache
      queryClient.setQueryData(
        medicalProductKeys.detail(newProduct.id),
        newProduct
      )
    },
  })
}

/**
 * Update medical product
 */
export function useUpdateMedicalProduct() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string
      data: UpdateMedicalProductDTO
    }) => updateMedicalProduct(id, data),
    onSuccess: (updatedProduct) => {
      // Update detail cache
      queryClient.setQueryData(
        medicalProductKeys.detail(updatedProduct.id),
        updatedProduct
      )

      // Invalidate lists
      queryClient.invalidateQueries({ queryKey: medicalProductKeys.lists() })
    },
  })
}

/**
 * Delete medical product
 */
export function useDeleteMedicalProduct() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => deleteMedicalProduct(id),
    onSuccess: (_, id) => {
      // Remove from detail cache
      queryClient.removeQueries({ queryKey: medicalProductKeys.detail(id) })

      // Invalidate lists
      queryClient.invalidateQueries({ queryKey: medicalProductKeys.lists() })
    },
  })
}

/**
 * Update product stock
 */
export function useUpdateProductStock() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, newStock }: { id: string; newStock: number }) =>
      updateProductStock(id, newStock),
    onSuccess: (updatedProduct) => {
      // Update detail cache
      queryClient.setQueryData(
        medicalProductKeys.detail(updatedProduct.id),
        updatedProduct
      )

      // Invalidate lists (stock might affect low-stock query)
      queryClient.invalidateQueries({ queryKey: medicalProductKeys.lists() })
      queryClient.invalidateQueries({ queryKey: medicalProductKeys.lowStock() })
    },
  })
}
