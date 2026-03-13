/**
 * Filter Modal Component
 * 
 * Bottom sheet for advanced animal filtering
 */

'use client'

import { useState } from 'react'
import { Button } from '@/shared/components/ui/button'
import { X } from 'lucide-react'
import type { AnimalFilters } from '../types'
import { AnimalSex, AnimalStatus, CATTLE_BREEDS } from '../types'

interface FilterModalProps {
  isOpen: boolean
  onClose: () => void
  filters: AnimalFilters
  onApply: (filters: AnimalFilters) => void
}

// Mock data
const MOCK_FARMS = [
  { id: '1', name: 'La Esperanza' },
  { id: '2', name: 'El Paraíso' },
  { id: '3', name: 'Santa Rita' },
]

export function FilterModal({
  isOpen,
  onClose,
  filters,
  onApply,
}: FilterModalProps) {
  const [localFilters, setLocalFilters] = useState<AnimalFilters>(filters)

  if (!isOpen) return null

  const handleApply = () => {
    onApply(localFilters)
    onClose()
  }

  const handleClear = () => {
    setLocalFilters({})
    onApply({})
    onClose()
  }

  const toggleSex = (sex: AnimalSex) => {
    setLocalFilters((prev) => ({
      ...prev,
      sex: prev.sex === sex ? undefined : sex,
    }))
  }

  const toggleStatus = (status: AnimalStatus) => {
    setLocalFilters((prev) => ({
      ...prev,
      status: prev.status === status ? undefined : status,
    }))
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-x-0 bottom-0 z-50 animate-slide-up">
        <div className="rounded-t-3xl bg-white p-6 shadow-2xl">
          {/* Header */}
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold">Filtros</h2>
            <button
              onClick={onClose}
              className="rounded-full p-2 hover:bg-gray-100"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Filters */}
          <div className="max-h-[60vh] space-y-6 overflow-y-auto">
            {/* Sex */}
            <div>
              <label className="mb-3 block text-sm font-medium">Sexo</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => toggleSex(AnimalSex.Male)}
                  className={`rounded-lg border-2 p-3 text-center transition-all ${
                    localFilters.sex === AnimalSex.Male
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <span className="text-2xl">🐃</span>
                  <span className="mt-1 block text-sm font-medium">Machos</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleSex(AnimalSex.Female)}
                  className={`rounded-lg border-2 p-3 text-center transition-all ${
                    localFilters.sex === AnimalSex.Female
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <span className="text-2xl">🐄</span>
                  <span className="mt-1 block text-sm font-medium">
                    Hembras
                  </span>
                </button>
              </div>
            </div>

            {/* Status */}
            <div>
              <label className="mb-3 block text-sm font-medium">Estado</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { value: AnimalStatus.Active, label: 'Activos', emoji: '✓' },
                  { value: AnimalStatus.Sold, label: 'Vendidos', emoji: '💰' },
                  { value: AnimalStatus.Dead, label: 'Muertos', emoji: '✝' },
                  {
                    value: AnimalStatus.Culled,
                    label: 'Descartados',
                    emoji: '⚠',
                  },
                ].map((status) => (
                  <button
                    key={status.value}
                    type="button"
                    onClick={() => toggleStatus(status.value)}
                    className={`rounded-lg border-2 px-3 py-2 text-sm transition-all ${
                      localFilters.status === status.value
                        ? 'border-primary-500 bg-primary-50 font-medium'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {status.emoji} {status.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Farm */}
            <div>
              <label htmlFor="farm-filter" className="mb-3 block text-sm font-medium">
                Finca
              </label>
              <select
                id="farm-filter"
                value={localFilters.farmId || ''}
                onChange={(e) =>
                  setLocalFilters({
                    ...localFilters,
                    farmId: e.target.value || undefined,
                  })
                }
                className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="">Todas las fincas</option>
                {MOCK_FARMS.map((farm) => (
                  <option key={farm.id} value={farm.id}>
                    {farm.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Breed */}
            <div>
              <label htmlFor="breed-filter" className="mb-3 block text-sm font-medium">
                Raza
              </label>
              <select
                id="breed-filter"
                value={localFilters.breed || ''}
                onChange={(e) =>
                  setLocalFilters({
                    ...localFilters,
                    breed: e.target.value || undefined,
                  })
                }
                className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="">Todas las razas</option>
                {CATTLE_BREEDS.map((breed) => (
                  <option key={breed} value={breed}>
                    {breed}
                  </option>
                ))}
              </select>
            </div>

            {/* Age Range */}
            <div>
              <label className="mb-3 block text-sm font-medium">
                Edad (meses)
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <input
                    type="number"
                    placeholder="Mínimo"
                    value={localFilters.minAge || ''}
                    onChange={(e) =>
                      setLocalFilters({
                        ...localFilters,
                        minAge: e.target.value
                          ? parseInt(e.target.value)
                          : undefined,
                      })
                    }
                    className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <input
                    type="number"
                    placeholder="Máximo"
                    value={localFilters.maxAge || ''}
                    onChange={(e) =>
                      setLocalFilters({
                        ...localFilters,
                        maxAge: e.target.value
                          ? parseInt(e.target.value)
                          : undefined,
                      })
                    }
                    className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 flex gap-3">
            <Button
              variant="outline"
              onClick={handleClear}
              className="flex-1"
            >
              Limpiar
            </Button>
            <Button onClick={handleApply} className="flex-1">
              Aplicar
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
