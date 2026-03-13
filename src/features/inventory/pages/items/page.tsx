/**
 * Inventory Items List Page
 * 
 * Lista de todos los items de inventario con:
 * - Filtros (búsqueda, categoría, estado)
 * - Vista de grilla responsive
 * - Acción para agregar nuevo item
 */

'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useCompany } from '@/features/auth/hooks/use-company'
import { useInventoryItems } from '../../hooks'
import { ItemCard, ItemFilters } from '../../components'
import type { ItemFilters as IItemFilters, InventoryItem } from '../../types'

export default function InventoryItemsPage() {
  const { currentCompanyId } = useCompany()
  const [filters, setFilters] = useState<IItemFilters>({})
  
  const { data: items = [], isLoading } = useInventoryItems(currentCompanyId!, filters)

  const handleResetFilters = () => {
    setFilters({})
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Items de Inventario</h1>
          <p className="mt-1 text-sm text-gray-600">
            {isLoading ? 'Cargando...' : `${items.length} ${items.length === 1 ? 'item' : 'items'} encontrados`}
          </p>
        </div>
        <Link
          href="/inventory/items/new"
          className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-violet-600 hover:bg-violet-700 rounded-lg transition"
        >
          <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Agregar item
        </Link>
      </div>

      {/* Filters */}
      <ItemFilters
        filters={filters}
        onChange={setFilters}
        onReset={handleResetFilters}
      />

      {/* Items Grid */}
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-violet-200 border-t-violet-600" />
            <p className="mt-4 text-sm text-gray-600">Cargando items...</p>
          </div>
        </div>
      ) : items.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item: InventoryItem) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>

          {/* Pagination placeholder */}
          {/* TODO: Implementar paginación cuando la API lo soporte */}
        </>
      ) : (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          {Object.keys(filters).length > 0 ? (
            // No results with filters
            <>
              <svg
                className="w-16 h-16 mx-auto mb-4 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No se encontraron items
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                Intenta ajustar los filtros de búsqueda
              </p>
              <button
                onClick={handleResetFilters}
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-violet-600 hover:text-violet-700"
              >
                Limpiar filtros
              </button>
            </>
          ) : (
            // Empty state - no items at all
            <>
              <svg
                className="w-16 h-16 mx-auto mb-4 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                />
              </svg>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No hay items en el inventario
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                Comienza agregando tu primer item de inventario
              </p>
              <Link
                href="/inventory/items/new"
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-violet-600 hover:bg-violet-700 rounded-lg transition"
              >
                <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Agregar primer item
              </Link>
            </>
          )}
        </div>
      )}
    </div>
  )
}
