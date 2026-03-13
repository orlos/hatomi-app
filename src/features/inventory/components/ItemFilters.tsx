/**
 * Item Filters Component
 * 
 * Componente de búsqueda y filtros para items de inventario
 */

'use client'

import { useState } from 'react'
import type { ItemFilters as IItemFilters } from '../types'
import { ItemCategory, ItemStatus } from '../types'
import { ITEM_CATEGORY_LABELS, ITEM_STATUS_LABELS, getCategoryIcon } from '../utils'

interface ItemFiltersProps {
  filters: IItemFilters
  onChange: (filters: IItemFilters) => void
  onReset?: () => void
  compact?: boolean
  className?: string
}

export function ItemFilters({
  filters,
  onChange,
  onReset,
  compact = false,
  className = '',
}: ItemFiltersProps) {
  const [showAdvanced, setShowAdvanced] = useState(false)

  const categories = [
    ItemCategory.MEDICINE,
    ItemCategory.VACCINE,
    ItemCategory.SUPPLEMENT,
    ItemCategory.FEED,
    ItemCategory.EQUIPMENT,
    ItemCategory.SUPPLY,
    ItemCategory.CHEMICAL,
    ItemCategory.CONSUMABLE,
  ]

  const statuses = [
    ItemStatus.ACTIVE,
    ItemStatus.LOW_STOCK,
    ItemStatus.OUT_OF_STOCK,
    ItemStatus.DISCONTINUED,
  ]

  const hasActiveFilters = !!(
    filters.category ||
    filters.status ||
    filters.lowStock ||
    filters.outOfStock ||
    filters.search
  )

  const updateFilter = (key: keyof IItemFilters, value: any) => {
    onChange({ ...filters, [key]: value })
  }

  const clearFilter = (key: keyof IItemFilters) => {
    const newFilters = { ...filters }
    delete newFilters[key]
    onChange(newFilters)
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Search Bar */}
      <div className="relative">
        <input
          type="text"
          value={filters.search || ''}
          onChange={(e) => updateFilter('search', e.target.value || undefined)}
          placeholder="Buscar por nombre, código o descripción..."
          className="w-full px-4 py-2.5 pl-10 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
        />
        <svg
          className="absolute left-3 top-3 w-5 h-5 text-gray-400"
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
        {filters.search && (
          <button
            onClick={() => clearFilter('search')}
            className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Quick Filters */}
      <div className="flex items-center gap-2 flex-wrap">
        <button
          onClick={() => updateFilter('lowStock', !filters.lowStock)}
          className={`
            px-3 py-1.5 rounded-full text-sm font-medium transition-colors
            ${filters.lowStock
              ? 'bg-yellow-100 text-yellow-700 border-2 border-yellow-300'
              : 'bg-gray-100 text-gray-600 border-2 border-transparent hover:border-gray-300'
            }
          `}
        >
          ⚠️ Stock bajo
        </button>

        <button
          onClick={() => updateFilter('outOfStock', !filters.outOfStock)}
          className={`
            px-3 py-1.5 rounded-full text-sm font-medium transition-colors
            ${filters.outOfStock
              ? 'bg-red-100 text-red-700 border-2 border-red-300'
              : 'bg-gray-100 text-gray-600 border-2 border-transparent hover:border-gray-300'
            }
          `}
        >
          🚨 Sin stock
        </button>

        {!compact && (
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="px-3 py-1.5 rounded-full text-sm font-medium bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
          >
            {showAdvanced ? '▼' : '▶'} Filtros avanzados
          </button>
        )}

        {hasActiveFilters && onReset && (
          <button
            onClick={onReset}
            className="ml-auto px-3 py-1.5 rounded-full text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors"
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {/* Advanced Filters */}
      {(showAdvanced || compact) && (
        <div className="space-y-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
          {/* Category Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Categoría
            </label>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() =>
                    updateFilter('category', filters.category === category ? undefined : category)
                  }
                  className={`
                    inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-colors
                    ${filters.category === category
                      ? 'bg-violet-100 text-violet-700 border-2 border-violet-300'
                      : 'bg-white text-gray-600 border-2 border-gray-200 hover:border-violet-300'
                    }
                  `}
                >
                  <span>{getCategoryIcon(category)}</span>
                  <span>{ITEM_CATEGORY_LABELS[category]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Estado
            </label>
            <div className="flex flex-wrap gap-2">
              {statuses.map((status) => (
                <button
                  key={status}
                  onClick={() =>
                    updateFilter('status', filters.status === status ? undefined : status)
                  }
                  className={`
                    px-3 py-1.5 rounded-full text-sm font-medium transition-colors
                    ${filters.status === status
                      ? 'bg-violet-100 text-violet-700 border-2 border-violet-300'
                      : 'bg-white text-gray-600 border-2 border-gray-200 hover:border-violet-300'
                    }
                  `}
                >
                  {ITEM_STATUS_LABELS[status]}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm text-gray-600">Filtros activos:</span>
          {filters.category && (
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-violet-100 text-violet-700 rounded-full text-xs font-medium">
              {getCategoryIcon(filters.category)} {ITEM_CATEGORY_LABELS[filters.category]}
              <button
                onClick={() => clearFilter('category')}
                className="ml-1 hover:text-violet-900"
              >
                ×
              </button>
            </span>
          )}
          {filters.status && (
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-violet-100 text-violet-700 rounded-full text-xs font-medium">
              {ITEM_STATUS_LABELS[filters.status]}
              <button
                onClick={() => clearFilter('status')}
                className="ml-1 hover:text-violet-900"
              >
                ×
              </button>
            </span>
          )}
          {filters.lowStock && (
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-medium">
              Stock bajo
              <button
                onClick={() => clearFilter('lowStock')}
                className="ml-1 hover:text-yellow-900"
              >
                ×
              </button>
            </span>
          )}
          {filters.outOfStock && (
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium">
              Sin stock
              <button
                onClick={() => clearFilter('outOfStock')}
                className="ml-1 hover:text-red-900"
              >
                ×
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  )
}
