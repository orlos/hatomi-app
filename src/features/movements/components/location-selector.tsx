/**
 * Location Selector Component
 * 
 * Selector de ubicación (finca + potrero + hato) con filtrado dependiente
 */

'use client'

import { useState, useEffect } from 'react'
import { useFarmPastures } from '../../hooks/use-pastures'
import { useFarmHerds } from '../../hooks/use-herds'
import { CapacityBadge } from './capacity-badge'
import { ChevronDown } from 'lucide-react'

// Mock farms - TODO: Replace with real farm service
const MOCK_FARMS = [
  { id: 'farm_001', name: 'La Esperanza' },
  { id: 'farm_002', name: 'El Paraíso' },
  { id: 'farm_003', name: 'San José' },
]

interface LocationSelectorProps {
  farmId: string
  pastureId?: string
  herdId?: string
  onFarmChange: (farmId: string) => void
  onPastureChange: (pastureId?: string) => void
  onHerdChange: (herdId?: string) => void
  showPasture?: boolean
  showHerd?: boolean
  required?: boolean
  label?: string
}

export function LocationSelector({
  farmId,
  pastureId,
  herdId,
  onFarmChange,
  onPastureChange,
  onHerdChange,
  showPasture = true,
  showHerd = true,
  required = false,
  label = 'Seleccionar Ubicación',
}: LocationSelectorProps) {
  // Fetch pastures for selected farm
  const { data: pastures = [], isLoading: loadingPastures } = useFarmPastures(
    farmId || ''
  )

  // Fetch herds for selected farm
  const { data: herds = [], isLoading: loadingHerds } = useFarmHerds(farmId || '')

  // Reset pasture/herd when farm changes
  useEffect(() => {
    if (farmId) {
      onPastureChange(undefined)
      onHerdChange(undefined)
    }
  }, [farmId])

  return (
    <div className="space-y-4">
      {/* Finca */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          🏡 Finca {required && <span className="text-red-500">*</span>}
        </label>
        <div className="relative">
          <select
            value={farmId}
            onChange={(e) => onFarmChange(e.target.value)}
            className="w-full px-4 py-3 pr-10 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none"
            required={required}
          >
            <option value="">Seleccionar finca...</option>
            {MOCK_FARMS.map((farm) => (
              <option key={farm.id} value={farm.id}>
                {farm.name}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* Potrero */}
      {showPasture && farmId && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            🌾 Potrero
          </label>
          {loadingPastures ? (
            <div className="px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 text-gray-500">
              Cargando potreros...
            </div>
          ) : pastures.length === 0 ? (
            <div className="px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-gray-500">
              No hay potreros disponibles en esta finca
            </div>
          ) : (
            <div className="relative">
              <select
                value={pastureId || ''}
                onChange={(e) => onPastureChange(e.target.value || undefined)}
                className="w-full px-4 py-3 pr-10 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none"
              >
                <option value="">Sin potrero específico</option>
                {pastures.map((pasture) => (
                  <option key={pasture.id} value={pasture.id}>
                    {pasture.name} ({pasture.currentLoad}/{pasture.capacity})
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>
          )}

          {/* Mostrar capacidades de potreros disponibles */}
          {!loadingPastures && pastures.length > 0 && !pastureId && (
            <div className="mt-2 space-y-1.5">
              <div className="text-xs font-medium text-gray-600 mb-1">
                Potreros disponibles:
              </div>
              {pastures.slice(0, 4).map((pasture) => (
                <button
                  key={pasture.id}
                  type="button"
                  onClick={() => onPastureChange(pasture.id)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 transition-colors text-left"
                >
                  <span className="text-sm font-medium text-gray-900">
                    {pasture.name}
                  </span>
                  <CapacityBadge
                    currentLoad={pasture.currentLoad}
                    capacity={pasture.capacity}
                    size="sm"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Hato */}
      {showHerd && farmId && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            🐮 Hato (opcional)
          </label>
          {loadingHerds ? (
            <div className="px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 text-gray-500">
              Cargando hatos...
            </div>
          ) : herds.length === 0 ? (
            <div className="px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-gray-500">
              No hay hatos en esta finca
            </div>
          ) : (
            <div className="relative">
              <select
                value={herdId || ''}
                onChange={(e) => onHerdChange(e.target.value || undefined)}
                className="w-full px-4 py-3 pr-10 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none"
              >
                <option value="">Sin hato</option>
                {herds.map((herd) => (
                  <option key={herd.id} value={herd.id}>
                    {herd.name} ({herd.animalCount} animales)
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
