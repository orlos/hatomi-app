/**
 * Step 3: Location
 * 
 * Farm, pasture, and herd assignment
 */

'use client'

import { useState } from 'react'
import { Button } from '@/shared/components/ui/button'
import type { AnimalFormData } from '../../types'

interface StepLocationProps {
  data: AnimalFormData
  onChange: (data: AnimalFormData) => void
  onNext: () => void
  onBack: () => void
}

// Mock data - will be replaced with real data from backend
const MOCK_FARMS = [
  { id: '1', name: 'La Esperanza' },
  { id: '2', name: 'El Paraíso' },
  { id: '3', name: 'Santa Rita' },
]

const MOCK_PASTURES = [
  { id: '1', name: 'Potrero Norte', farmId: '1' },
  { id: '2', name: 'Potrero Sur', farmId: '1' },
  { id: '3', name: 'Lote 1', farmId: '2' },
  { id: '4', name: 'Lote 2', farmId: '2' },
]

const MOCK_HERDS = [
  { id: '1', name: 'Hato Principal', farmId: '1' },
  { id: '2', name: 'Hato de Cría', farmId: '2' },
]

export function StepLocation({
  data,
  onChange,
  onNext,
  onBack,
}: StepLocationProps) {
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newErrors: Record<string, string> = {}

    if (!data.currentFarmId) {
      newErrors.currentFarmId = 'La finca es requerida'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      onNext()
    }
  }

  const availablePastures = MOCK_PASTURES.filter(
    (p) => p.farmId === data.currentFarmId
  )

  const availableHerds = MOCK_HERDS.filter(
    (h) => h.farmId === data.currentFarmId
  )

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Ubicación</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          ¿Dónde se encuentra el animal?
        </p>
      </div>

      {/* Farm */}
      <div>
        <label htmlFor="farm" className="mb-2 block text-sm font-medium">
          Finca <span className="text-red-500">*</span>
        </label>
        <select
          id="farm"
          value={data.currentFarmId || ''}
          onChange={(e) =>
            onChange({
              ...data,
              currentFarmId: e.target.value,
              currentPastureId: undefined,
              currentHerdId: undefined,
            })
          }
          className={`flex h-10 w-full rounded-lg border px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
            errors.currentFarmId ? 'border-red-500' : 'border-input'
          }`}
        >
          <option value="">Seleccionar finca...</option>
          {MOCK_FARMS.map((farm) => (
            <option key={farm.id} value={farm.id}>
              🏡 {farm.name}
            </option>
          ))}
        </select>
        {errors.currentFarmId && (
          <p className="mt-1 text-sm text-red-600">{errors.currentFarmId}</p>
        )}
      </div>

      {/* Pasture */}
      {data.currentFarmId && (
        <div>
          <label htmlFor="pasture" className="mb-2 block text-sm font-medium">
            Potrero (opcional)
          </label>
          <select
            id="pasture"
            value={data.currentPastureId || ''}
            onChange={(e) =>
              onChange({ ...data, currentPastureId: e.target.value })
            }
            className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="">Sin potrero asignado</option>
            {availablePastures.map((pasture) => (
              <option key={pasture.id} value={pasture.id}>
                🌾 {pasture.name}
              </option>
            ))}
          </select>
          {availablePastures.length === 0 && (
            <p className="mt-1 text-xs text-muted-foreground">
              No hay potreros en esta finca
            </p>
          )}
        </div>
      )}

      {/* Herd */}
      {data.currentFarmId && (
        <div>
          <label htmlFor="herd" className="mb-2 block text-sm font-medium">
            Hato (opcional)
          </label>
          <select
            id="herd"
            value={data.currentHerdId || ''}
            onChange={(e) => onChange({ ...data, currentHerdId: e.target.value })}
            className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="">Sin hato asignado</option>
            {availableHerds.map((herd) => (
              <option key={herd.id} value={herd.id}>
                🐄 {herd.name}
              </option>
            ))}
          </select>
          {availableHerds.length === 0 && (
            <p className="mt-1 text-xs text-muted-foreground">
              No hay hatos en esta finca
            </p>
          )}
        </div>
      )}

      {/* Notes */}
      <div>
        <label htmlFor="notes" className="mb-2 block text-sm font-medium">
          Notas (opcional)
        </label>
        <textarea
          id="notes"
          rows={3}
          placeholder="Observaciones adicionales sobre el animal..."
          value={data.notes || ''}
          onChange={(e) => onChange({ ...data, notes: e.target.value })}
          className="flex w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none"
        />
      </div>

      {/* Info */}
      <div className="rounded-lg bg-blue-50 p-4">
        <p className="text-sm text-blue-800">
          💡 El potrero y hato son opcionales. Puedes asignarlos más tarde.
        </p>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          className="flex-1"
        >
          ← Atrás
        </Button>
        <Button type="submit" className="flex-1">
          Siguiente →
        </Button>
      </div>
    </form>
  )
}
