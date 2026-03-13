/**
 * Step 4: Review
 * 
 * Review all data before submitting
 */

'use client'

import { Button } from '@/shared/components/ui/button'
import type { AnimalFormData } from '../../types'
import {
  AnimalSex,
  AnimalOrigin,
  ANIMAL_SEX_LABELS,
  ANIMAL_ORIGIN_LABELS,
} from '../../types'

interface StepReviewProps {
  data: AnimalFormData
  onSubmit: () => void
  onBack: () => void
  isSubmitting: boolean
}

// Mock data - same as step-location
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

export function StepReview({
  data,
  onSubmit,
  onBack,
  isSubmitting,
}: StepReviewProps) {
  const getFarmName = (id: string) =>
    MOCK_FARMS.find((f) => f.id === id)?.name || 'Desconocida'
  const getPastureName = (id: string) =>
    MOCK_PASTURES.find((p) => p.id === id)?.name || 'Sin asignar'
  const getHerdName = (id: string) =>
    MOCK_HERDS.find((h) => h.id === id)?.name || 'Sin asignar'

  const calculateAge = () => {
    if (!data.birthDate) return null

    const now = new Date()
    const birth = new Date(data.birthDate)
    const months = Math.floor(
      (now.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24 * 30)
    )
    const years = Math.floor(months / 12)
    const remainingMonths = months % 12

    if (years === 0) {
      return `${remainingMonths} ${remainingMonths === 1 ? 'mes' : 'meses'}`
    }
    return `${years} ${years === 1 ? 'año' : 'años'} ${remainingMonths} ${
      remainingMonths === 1 ? 'mes' : 'meses'
    }`
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Revisar Información</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Verifica que todo esté correcto antes de guardar
        </p>
      </div>

      {/* Identification */}
      <div className="space-y-3 rounded-lg border p-4">
        <h3 className="font-semibold text-primary-600">🔖 Identificación</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Identificador:</span>
            <span className="font-medium">{data.identifier}</span>
          </div>
          {data.name && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Nombre:</span>
              <span className="font-medium">{data.name}</span>
            </div>
          )}
        </div>
      </div>

      {/* Basic Info */}
      <div className="space-y-3 rounded-lg border p-4">
        <h3 className="font-semibold text-primary-600">📋 Información Básica</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Sexo:</span>
            <span className="font-medium">
              {data.sex === AnimalSex.Male ? '🐃 Macho' : '🐄 Hembra'}
            </span>
          </div>
          {data.birthDate && (
            <>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Fecha de nacimiento:</span>
                <span className="font-medium">
                  {new Date(data.birthDate).toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Edad:</span>
                <span className="font-medium">{calculateAge()}</span>
              </div>
            </>
          )}
          {data.breed && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Raza:</span>
              <span className="font-medium">{data.breed}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-muted-foreground">Origen:</span>
            <span className="font-medium">
              {data.origin === AnimalOrigin.Born ? '🏠 Nacido en finca' : '🛒 Comprado'}
            </span>
          </div>
          {data.origin === AnimalOrigin.Purchased && data.acquisitionDate && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Fecha de adquisición:</span>
              <span className="font-medium">
                {new Date(data.acquisitionDate).toLocaleDateString('es-ES', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Location */}
      {data.currentFarmId && (
        <div className="space-y-3 rounded-lg border p-4">
          <h3 className="font-semibold text-primary-600">📍 Ubicación</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Finca:</span>
              <span className="font-medium">
                🏡 {getFarmName(data.currentFarmId)}
              </span>
            </div>
            {data.currentPastureId && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Potrero:</span>
                <span className="font-medium">
                  🌾 {getPastureName(data.currentPastureId)}
                </span>
              </div>
            )}
            {data.currentHerdId && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Hato:</span>
                <span className="font-medium">
                  🐄 {getHerdName(data.currentHerdId)}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Notes */}
      {data.notes && (
        <div className="space-y-3 rounded-lg border p-4">
          <h3 className="font-semibold text-primary-600">📝 Notas</h3>
          <p className="text-sm text-muted-foreground">{data.notes}</p>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          disabled={isSubmitting}
          className="flex-1"
        >
          ← Atrás
        </Button>
        <Button
          type="button"
          onClick={onSubmit}
          disabled={isSubmitting}
          className="flex-1"
        >
          {isSubmitting ? 'Guardando...' : '✓ Registrar Animal'}
        </Button>
      </div>
    </div>
  )
}
