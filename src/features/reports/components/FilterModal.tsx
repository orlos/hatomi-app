/**
 * FilterModal Component
 * 
 * Modal premium para configuración de filtros de reportes
 */

'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { ReportFilters, DatePreset, ReportTemplate } from '../types'
import { validateFilters } from '../utils/validators'
import { formatDatePreset, formatAppliedFilters } from '../utils/formatters'
import { getDateRangeFromPreset } from '../services/report-service'

interface FilterModalProps {
  isOpen: boolean
  onClose: () => void
  template: ReportTemplate | null
  initialFilters: ReportFilters
  onApply: (filters: ReportFilters) => void
}

const DATE_PRESETS: DatePreset[] = [
  'today',
  'yesterday',
  'this_week',
  'last_week',
  'this_month',
  'last_month',
  'this_year',
]

export default function FilterModal({ isOpen, onClose, template, initialFilters, onApply }: FilterModalProps) {
  const [filters, setFilters] = useState<ReportFilters>(initialFilters)
  const [errors, setErrors] = useState<string[]>([])

  // Resetear filtros cuando cambia el template
  useEffect(() => {
    if (template) {
      setFilters({
        ...initialFilters,
        datePreset: template.defaultFilters.datePreset || 'this_month',
      })
    }
  }, [template?.id])

  // Actualizar fechas cuando cambia el preset
  const handlePresetChange = (preset: DatePreset) => {
    if (preset === 'custom') {
      setFilters({ ...filters, datePreset: preset })
    } else {
      const dateRange = getDateRangeFromPreset(preset)
      setFilters({
        ...filters,
        datePreset: preset,
        startDate: dateRange.startDate,
        endDate: dateRange.endDate,
      })
    }
  }

  const handleApply = () => {
    const validation = validateFilters(filters)
    
    if (!validation.valid) {
      setErrors(validation.errors)
      return
    }
    
    setErrors([])
    onApply(filters)
    onClose()
  }

  const handleReset = () => {
    if (template) {
      const defaultPreset = template.defaultFilters.datePreset || 'this_month'
      const dateRange = getDateRangeFromPreset(defaultPreset)
      
      setFilters({
        datePreset: defaultPreset,
        startDate: dateRange.startDate,
        endDate: dateRange.endDate,
      })
      setErrors([])
    }
  }

  if (!isOpen || !template) return null

  const appliedFilters = formatAppliedFilters(filters)
  const hasAvailableFilters = template.availableFilters

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
          onClick={(e: React.MouseEvent) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="px-8 py-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-1">Filtros de Reporte</h2>
                <p className="text-sm text-gray-600">{template.name}</p>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full hover:bg-gray-100 transition-colors flex items-center justify-center"
              >
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="px-8 py-6 overflow-y-auto max-h-[calc(90vh-200px)]">
            {/* Errores */}
            {errors.length > 0 && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                <div className="flex gap-2">
                  <svg className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <div className="flex-1">
                    <h4 className="font-medium text-red-900 mb-1">Errores de validación</h4>
                    <ul className="list-disc list-inside text-sm text-red-700 space-y-1">
                      {errors.map((error, i) => (
                        <li key={i}>{error}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Periodo */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-900 mb-3">
                📅 Periodo
              </label>

              {/* Date Presets */}
              <div className="grid grid-cols-4 gap-2 mb-4">
                {DATE_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => handlePresetChange(preset)}
                    className={`
                      px-3 py-2 rounded-xl text-sm font-medium transition-all
                      ${
                        filters.datePreset === preset
                          ? 'bg-primary-600 text-white shadow-lg'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }
                    `}
                  >
                    {formatDatePreset(preset)}
                  </button>
                ))}
              </div>

              {/* Custom Date Range */}
              {filters.datePreset === 'custom' && (
                <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-xl">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-2">
                      Fecha Inicio
                    </label>
                    <input
                      type="date"
                      value={filters.startDate}
                      onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-2">
                      Fecha Fin
                    </label>
                    <input
                      type="date"
                      value={filters.endDate}
                      onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Filtros adicionales según template */}
            {hasAvailableFilters.includes('pens') && (
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  🏠 Corrales (Opcional)
                </label>
                <input
                  type="text"
                  placeholder="Seleccionar corrales..."
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  disabled
                />
                <p className="mt-2 text-xs text-gray-500">
                  Filtro de corrales disponible próximamente
                </p>
              </div>
            )}

            {hasAvailableFilters.includes('categories') && (
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  📂 Categorías (Opcional)
                </label>
                <input
                  type="text"
                  placeholder="Seleccionar categorías..."
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  disabled
                />
                <p className="mt-2 text-xs text-gray-500">
                  Filtro de categorías disponible próximamente
                </p>
              </div>
            )}

            {hasAvailableFilters.includes('animals') && (
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  🐄 Animales (Opcional)
                </label>
                <input
                  type="text"
                  placeholder="Seleccionar animales..."
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  disabled
                />
                <p className="mt-2 text-xs text-gray-500">
                  Filtro individual disponible próximamente
                </p>
              </div>
            )}

            {/* Opciones adicionales - Comentadas temporalmente */}
            {/* <div className="mb-6">
              <label className="block text-sm font-medium text-gray-900 mb-3">
                ⚙️ Opciones
              </label>
              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-2 focus:ring-primary-500"
                  />
                  <span className="text-sm text-gray-700">Incluir valores en cero</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-2 focus:ring-primary-500"
                  />
                  <span className="text-sm text-gray-700">Agrupar por periodo</span>
                </label>
              </div>
            </div> */}

            {/* Resumen de filtros aplicados */}
            {appliedFilters.length > 0 && (
              <div className="p-4 bg-primary-50 border border-primary-200 rounded-xl">
                <h4 className="text-sm font-medium text-primary-900 mb-2">
                  Filtros aplicados ({appliedFilters.length})
                </h4>
                <div className="flex flex-wrap gap-2">
                  {appliedFilters.map((filter, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1 px-2 py-1 bg-white text-primary-700 text-xs font-medium rounded-lg border border-primary-200"
                    >
                      {filter}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-8 py-6 border-t border-gray-100 flex items-center justify-between gap-3">
            <button
              onClick={handleReset}
              className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-xl transition-colors font-medium"
            >
              Restablecer
            </button>

            <div className="flex items-center gap-3">
              <button
                onClick={onClose}
                className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-medium"
              >
                Cancelar
              </button>
              <button
                onClick={handleApply}
                className="px-6 py-2.5 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors font-medium shadow-lg"
              >
                Aplicar Filtros
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
