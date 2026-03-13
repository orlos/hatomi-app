/**
 * AlertFilters Component
 * 
 * Controles de filtrado de alertas
 */

'use client'

import { useState } from 'react'
import type { AlertFilters as AlertFiltersType, AlertStatus, AlertSeverity, AlertCategory } from '@/features/alerts/types'
import { AlertStatus as AS, AlertSeverity as ASev, AlertCategory as ACat, ALERT_SEVERITY_LABELS, ALERT_CATEGORY_LABELS } from '@/features/alerts/types'

interface AlertFiltersProps {
  filters: AlertFiltersType
  onChange: (filters: AlertFiltersType) => void
  className?: string
}

export function AlertFilters({ filters, onChange, className = '' }: AlertFiltersProps) {
  const [showAdvanced, setShowAdvanced] = useState(false)
  
  // Handlers para cada filtro
  const handleStatusChange = (status: AlertStatus | 'all') => {
    onChange({ ...filters, status: status === 'all' ? undefined : status })
  }
  
  const handleSeverityChange = (severity: AlertSeverity | 'all') => {
    onChange({ ...filters, severity: severity === 'all' ? undefined : severity })
  }
  
  const handleCategoryChange = (category: AlertCategory | 'all') => {
    onChange({ ...filters, category: category === 'all' ? undefined : category })
  }
  
  const handleSearchChange = (search: string) => {
    onChange({ ...filters, search: search || undefined })
  }
  
  // Contadores activos
  const activeFiltersCount = [
    filters.status,
    filters.severity,
    filters.category,
    filters.search,
  ].filter(Boolean).length
  
  return (
    <div className={`bg-white rounded-xl border border-gray-200 p-4 ${className}`}>
      {/* Search Bar */}
      <div className="mb-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Buscar en alertas..."
            value={filters.search || ''}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="w-full px-4 py-2.5 pl-10 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
          />
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            🔍
          </div>
          {filters.search && (
            <button
              onClick={() => handleSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          )}
        </div>
      </div>
      
      {/* Tabs de Estado */}
      <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-2">
        <FilterTab
          label="Todas"
          active={!filters.status}
          onClick={() => handleStatusChange('all')}
        />
        <FilterTab
          label="Activas"
          active={filters.status === AS.ACTIVE}
          onClick={() => handleStatusChange(AS.ACTIVE)}
          count={undefined} // Se podría pasar contador desde stats
        />
        <FilterTab
          label="Reconocidas"
          active={filters.status === AS.ACKNOWLEDGED}
          onClick={() => handleStatusChange(AS.ACKNOWLEDGED)}
        />
        <FilterTab
          label="Resueltas"
          active={filters.status === AS.RESOLVED}
          onClick={() => handleStatusChange(AS.RESOLVED)}
        />
        <FilterTab
          label="Ignoradas"
          active={filters.status === AS.DISMISSED}
          onClick={() => handleStatusChange(AS.DISMISSED)}
        />
      </div>
      
      {/* Botón Filtros Avanzados */}
      <button
        onClick={() => setShowAdvanced(!showAdvanced)}
        className="flex items-center gap-2 text-sm font-medium text-violet-700 hover:text-violet-800 mb-3"
      >
        <span>{showAdvanced ? '▼' : '▶'}</span>
        <span>Filtros Avanzados</span>
        {activeFiltersCount > 0 && (
          <span className="px-2 py-0.5 bg-violet-100 text-violet-700 rounded-full text-xs font-semibold">
            {activeFiltersCount}
          </span>
        )}
      </button>
      
      {/* Filtros Avanzados */}
      {showAdvanced && (
        <div className="space-y-4 pt-4 border-t border-gray-200">
          {/* Severidad */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-2">
              Severidad
            </label>
            <div className="flex flex-wrap gap-2">
              <FilterChip
                label="Todas"
                active={!filters.severity}
                onClick={() => handleSeverityChange('all')}
              />
              <FilterChip
                label={ALERT_SEVERITY_LABELS[ASev.URGENT]}
                active={filters.severity === ASev.URGENT}
                onClick={() => handleSeverityChange(ASev.URGENT)}
                color="red"
              />
              <FilterChip
                label={ALERT_SEVERITY_LABELS[ASev.CRITICAL]}
                active={filters.severity === ASev.CRITICAL}
                onClick={() => handleSeverityChange(ASev.CRITICAL)}
                color="orange"
              />
              <FilterChip
                label={ALERT_SEVERITY_LABELS[ASev.WARNING]}
                active={filters.severity === ASev.WARNING}
                onClick={() => handleSeverityChange(ASev.WARNING)}
                color="yellow"
              />
              <FilterChip
                label={ALERT_SEVERITY_LABELS[ASev.INFO]}
                active={filters.severity === ASev.INFO}
                onClick={() => handleSeverityChange(ASev.INFO)}
                color="blue"
              />
            </div>
          </div>
          
          {/* Categoría */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-2">
              Categoría
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              <FilterChip
                label="Todas"
                active={!filters.category}
                onClick={() => handleCategoryChange('all')}
              />
              {Object.values(ACat).map((cat) => (
                <FilterChip
                  key={cat}
                  label={ALERT_CATEGORY_LABELS[cat]}
                  active={filters.category === cat}
                  onClick={() => handleCategoryChange(cat)}
                />
              ))}
            </div>
          </div>
          
          {/* Botón limpiar filtros */}
          {activeFiltersCount > 0 && (
            <button
              onClick={() => onChange({})}
              className="w-full px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition"
            >
              Limpiar Filtros
            </button>
          )}
        </div>
      )}
    </div>
  )
}

// Sub-componentes

interface FilterTabProps {
  label: string
  active: boolean
  onClick: () => void
  count?: number
}

function FilterTab({ label, active, onClick, count }: FilterTabProps) {
  return (
    <button
      onClick={onClick}
      className={`
        flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition
        ${active
          ? 'bg-violet-600 text-white shadow-sm'
          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        }
      `}
    >
      <span>{label}</span>
      {count !== undefined && count > 0 && (
        <span className={`px-1.5 py-0.5 rounded-full text-xs font-bold ${
          active ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-700'
        }`}>
          {count}
        </span>
      )}
    </button>
  )
}

interface FilterChipProps {
  label: string
  active: boolean
  onClick: () => void
  color?: 'red' | 'orange' | 'yellow' | 'blue'
}

function FilterChip({ label, active, onClick, color }: FilterChipProps) {
  const colorClasses = color ? {
    red: active ? 'bg-red-100 text-red-700 border-red-300' : 'bg-red-50 text-red-600 border-red-200',
    orange: active ? 'bg-orange-100 text-orange-700 border-orange-300' : 'bg-orange-50 text-orange-600 border-orange-200',
    yellow: active ? 'bg-yellow-100 text-yellow-700 border-yellow-300' : 'bg-yellow-50 text-yellow-600 border-yellow-200',
    blue: active ? 'bg-blue-100 text-blue-700 border-blue-300' : 'bg-blue-50 text-blue-600 border-blue-200',
  }[color] : active ? 'bg-violet-100 text-violet-700 border-violet-300' : 'bg-gray-100 text-gray-700 border-gray-200'
  
  return (
    <button
      onClick={onClick}
      className={`
        px-3 py-1.5 rounded-lg text-xs font-medium border transition
        ${colorClasses}
        ${active ? 'shadow-sm' : 'hover:shadow-sm'}
      `}
    >
      {label}
    </button>
  )
}
