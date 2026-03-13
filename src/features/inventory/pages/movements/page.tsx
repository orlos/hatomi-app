/**
 * Inventory Movements History Page
 * 
 * Vista del historial completo de movimientos con:
 * - Filtros (fecha, tipo, item, usuario)
 * - Lista de movimientos
 * - Exportación a CSV
 */

'use client'

import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { useCompany } from '@/features/auth/hooks/use-company'
import { useInventoryMovements, useInventoryItems } from '../../hooks'
import { MovementHistoryCard } from '../../components'
import { MovementType } from '../../types'
import { MOVEMENT_TYPE_LABELS } from '../../utils'
import type { MovementFilters, InventoryItem, InventoryMovement } from '../../types'

export default function InventoryMovementsPage() {
  const { currentCompanyId } = useCompany()
  const searchParams = useSearchParams()
  const initialItemId = searchParams?.get('itemId') || undefined

  const [filters, setFilters] = useState<MovementFilters>({
    itemId: initialItemId,
  })

  const { data: movements = [], isLoading } = useInventoryMovements(currentCompanyId!, filters)
  const { data: items = [] } = useInventoryItems(currentCompanyId!, {})

  // Build item lookup map
  const itemsMap = items.reduce((acc: Record<string, InventoryItem>, item: InventoryItem) => {
    acc[item.id] = item
    return acc
  }, {})

  const updateFilter = (key: keyof MovementFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const clearFilter = (key: keyof MovementFilters) => {
    setFilters(prev => {
      const newFilters = { ...prev }
      delete newFilters[key]
      return newFilters
    })
  }

  const handleExport = () => {
    // TODO: Implementar exportación CSV
    console.log('Export to CSV')
  }

  const hasActiveFilters = !!(
    filters.itemId ||
    filters.type ||
    filters.startDate ||
    filters.endDate
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Historial de Movimientos</h1>
          <p className="mt-1 text-sm text-gray-600">
            {isLoading ? 'Cargando...' : `${movements.length} ${movements.length === 1 ? 'movimiento' : 'movimientos'} encontrados`}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleExport}
            className="px-4 py-2 text-sm font-medium text-violet-600 bg-violet-50 hover:bg-violet-100 rounded-lg transition"
            disabled={movements.length === 0}
          >
            Exportar CSV
          </button>
          <Link
            href="/inventory/items"
            className="px-4 py-2 text-sm font-medium text-white bg-violet-600 hover:bg-violet-700 rounded-lg transition"
          >
            Ver items
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Filtros</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Item Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Item
            </label>
            <select
              value={filters.itemId || ''}
              onChange={(e) => updateFilter('itemId', e.target.value || undefined)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
            >
              <option value="">Todos los items</option>
              {items.map((item: InventoryItem) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          {/* Type Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tipo
            </label>
            <select
              value={filters.type || ''}
              onChange={(e) => updateFilter('type', e.target.value || undefined)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
            >
              <option value="">Todos los tipos</option>
              {Object.values(MovementType).map(type => (
                <option key={type} value={type}>
                  {MOVEMENT_TYPE_LABELS[type]}
                </option>
              ))}
            </select>
          </div>

          {/* Start Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Desde
            </label>
            <input
              type="date"
              value={filters.startDate || ''}
              onChange={(e) => updateFilter('startDate', e.target.value || undefined)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
            />
          </div>

          {/* End Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Hasta
            </label>
            <input
              type="date"
              value={filters.endDate || ''}
              onChange={(e) => updateFilter('endDate', e.target.value || undefined)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
            />
          </div>
        </div>

        {/* Active Filters */}
        {hasActiveFilters && (
          <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-200">
            <span className="text-sm text-gray-600">Filtros activos:</span>
            <div className="flex items-center gap-2 flex-wrap">
              {filters.itemId && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-violet-100 text-violet-700 text-sm rounded-full">
                  Item: {itemsMap[filters.itemId]?.name}
                  <button
                    onClick={() => clearFilter('itemId')}
                    className="hover:text-violet-900"
                  >
                    ×
                  </button>
                </span>
              )}
              {filters.type && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-violet-100 text-violet-700 text-sm rounded-full">
                  Tipo: {MOVEMENT_TYPE_LABELS[filters.type as MovementType]}
                  <button
                    onClick={() => clearFilter('type')}
                    className="hover:text-violet-900"
                  >
                    ×
                  </button>
                </span>
              )}
              {filters.startDate && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-violet-100 text-violet-700 text-sm rounded-full">
                  Desde: {filters.startDate}
                  <button
                    onClick={() => clearFilter('startDate')}
                    className="hover:text-violet-900"
                  >
                    ×
                  </button>
                </span>
              )}
              {filters.endDate && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-violet-100 text-violet-700 text-sm rounded-full">
                  Hasta: {filters.endDate}
                  <button
                    onClick={() => clearFilter('endDate')}
                    className="hover:text-violet-900"
                  >
                    ×
                  </button>
                </span>
              )}
              <button
                onClick={() => setFilters({})}
                className="text-sm text-violet-600 hover:text-violet-700 font-medium"
              >
                Limpiar todos
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Movements List */}
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-violet-200 border-t-violet-600" />
            <p className="mt-4 text-sm text-gray-600">Cargando movimientos...</p>
          </div>
        </div>
      ) : movements.length > 0 ? (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="space-y-3">
            {movements.map((movement: InventoryMovement) => (
              <MovementHistoryCard
                key={movement.id}
                movement={movement}
                itemName={itemsMap[movement.itemId]?.name}
                showItem
              />
            ))}
          </div>

          {/* TODO: Paginación */}
        </div>
      ) : (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          {hasActiveFilters ? (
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
                No se encontraron movimientos
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                Intenta ajustar los filtros de búsqueda
              </p>
              <button
                onClick={() => setFilters({})}
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-violet-600 hover:text-violet-700"
              >
                Limpiar filtros
              </button>
            </>
          ) : (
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
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No hay movimientos registrados
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                Los movimientos de inventario aparecerán aquí
              </p>
              <Link
                href="/inventory/items"
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-violet-600 hover:bg-violet-700 rounded-lg transition"
              >
                Ver items
              </Link>
            </>
          )}
        </div>
      )}
    </div>
  )
}
