/**
 * New Movement Page
 * 
 * Formulario para crear un nuevo movimiento
 */

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCreateMovement } from '@/features/movements/hooks/use-movements'
import { LocationSelector } from '@/features/movements/components/location-selector'
import { AnimalMultiSelector } from '@/features/movements/components/animal-multi-selector'
import {
  MovementType,
  MovementReason,
  CreateMovementDTO,
  MOVEMENT_REASON_LABELS,
} from '@/features/movements/types'
import { ArrowLeft, Check } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import { toast } from 'sonner'

export default function NewMovementPage() {
  const router = useRouter()
  const createMutation = useCreateMovement()
  
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState<Partial<CreateMovementDTO>>({
    type: MovementType.PASTURE,
    animalIds: [],
  })

  const STEPS = [
    { id: 'type', title: 'Tipo' },
    { id: 'animals', title: 'Animales' },
    { id: 'origin', title: 'Origen' },
    { id: 'destination', title: 'Destino' },
    { id: 'details', title: 'Detalles' },
  ]

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    if (!formData.originFarmId || !formData.destinationFarmId || !formData.animalIds?.length) {
      toast.error('Por favor completa todos los campos requeridos')
      return
    }

    try {
      await createMutation.mutateAsync(formData as CreateMovementDTO)
      router.push('/movements')
    } catch (error) {
      // Error ya manejado por el hook
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Cancelar</span>
            </button>
            <h1 className="text-lg font-semibold text-gray-900">
              Nuevo Movimiento
            </h1>
            <div className="w-20" /> {/* Spacer */}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              PASO {currentStep + 1} DE {STEPS.length}
            </span>
            <span className="text-sm text-gray-600">
              {Math.round(((currentStep + 1) / STEPS.length) * 100)}%
            </span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-green-500 to-green-600 transition-all duration-300"
              style={{ width: `${((currentStep + 1) / STEPS.length) * 100}%` }}
            />
          </div>
          <div className="flex justify-between mt-2">
            {STEPS.map((step, index) => (
              <span
                key={step.id}
                className={`text-xs ${
                  index <= currentStep ? 'text-green-600 font-medium' : 'text-gray-400'
                }`}
              >
                {step.title}
              </span>
            ))}
          </div>
        </div>

        {/* Form Steps */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          {/* Step 0: Type */}
          {currentStep === 0 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Tipo de Movimiento
              </h2>
              <p className="text-gray-600 mb-6">
                Selecciona qué tipo de movimiento deseas registrar
              </p>

              <div className="space-y-3">
                {Object.values(MovementType).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setFormData({ ...formData, type })}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      formData.type === type
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        formData.type === type ? 'bg-green-100' : 'bg-gray-100'
                      }`}>
                        <span className="text-xl">
                          {type === MovementType.PASTURE && '🌾'}
                          {type === MovementType.FARM && '🏡'}
                          {type === MovementType.HERD_IN && '🐮'}
                          {type === MovementType.HERD_OUT && '🐄'}
                        </span>
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900">
                          {type === MovementType.PASTURE && 'Entre Potreros'}
                          {type === MovementType.FARM && 'Entre Fincas'}
                          {type === MovementType.HERD_IN && 'Entrada a Hato'}
                          {type === MovementType.HERD_OUT && 'Salida de Hato'}
                        </div>
                        <div className="text-sm text-gray-600">
                          {type === MovementType.PASTURE &&
                            'Mover animales entre potreros de la misma finca'}
                          {type === MovementType.FARM &&
                            'Trasladar animales a otra finca'}
                          {type === MovementType.HERD_IN &&
                            'Asignar animales a un hato específico'}
                          {type === MovementType.HERD_OUT &&
                            'Remover animales de un hato'}
                        </div>
                      </div>
                      {formData.type === type && (
                        <Check className="w-6 h-6 text-green-600" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 1: Animals */}
          {currentStep === 1 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Seleccionar Animales
              </h2>
              <p className="text-gray-600 mb-6">
                Escoge los animales que deseas mover
              </p>

              <div className="bg-blue-50 rounded-lg p-4 mb-4">
                <p className="text-sm text-blue-900">
                  💡 <strong>Tip:</strong> Para movimientos masivos con muchos animales,
                  usa filtros por ubicación actual
                </p>
              </div>

              <AnimalMultiSelector
                selectedIds={formData.animalIds || []}
                onSelectionChange={(ids) =>
                  setFormData({ ...formData, animalIds: ids })
                }
                maxSelection={500}
                farmFilter={formData.originFarmId}
                pastureFilter={formData.originPastureId}
                herdFilter={formData.originHerdId}
              />
            </div>
          )}

          {/* Step 2: Origin */}
          {currentStep === 2 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Ubicación Actual (Origen)
              </h2>
              <p className="text-gray-600 mb-6">
                Indica dónde están actualmente los animales
              </p>

              <LocationSelector
                farmId={formData.originFarmId || ''}
                pastureId={formData.originPastureId}
                herdId={formData.originHerdId}
                onFarmChange={(id) =>
                  setFormData({ ...formData, originFarmId: id })
                }
                onPastureChange={(id) =>
                  setFormData({ ...formData, originPastureId: id })
                }
                onHerdChange={(id) =>
                  setFormData({ ...formData, originHerdId: id })
                }
                showPasture={formData.type === MovementType.PASTURE || formData.type === MovementType.FARM}
                showHerd={formData.type === MovementType.HERD_OUT}
                required
              />
            </div>
          )}

          {/* Step 3: Destination */}
          {currentStep === 3 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Nueva Ubicación (Destino)
              </h2>
              <p className="text-gray-600 mb-6">
                Selecciona a dónde moverás los animales
              </p>

              <LocationSelector
                farmId={formData.destinationFarmId || ''}
                pastureId={formData.destinationPastureId}
                herdId={formData.destinationHerdId}
                onFarmChange={(id) =>
                  setFormData({ ...formData, destinationFarmId: id })
                }
                onPastureChange={(id) =>
                  setFormData({ ...formData, destinationPastureId: id })
                }
                onHerdChange={(id) =>
                  setFormData({ ...formData, destinationHerdId: id })
                }
                showPasture={formData.type === MovementType.PASTURE || formData.type === MovementType.FARM}
                showHerd={formData.type === MovementType.HERD_IN}
                required
              />
            </div>
          )}

          {/* Step 4: Details */}
          {currentStep === 4 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Detalles del Movimiento
              </h2>
              <p className="text-gray-600 mb-6">
                Información adicional (opcional)
              </p>

              <div className="space-y-4">
                {/* Reason */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    💬 Motivo
                  </label>
                  <select
                    value={formData.reason || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, reason: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="">Seleccionar motivo...</option>
                    {Object.values(MovementReason).map((reason) => (
                      <option key={reason} value={reason}>
                        {MOVEMENT_REASON_LABELS[reason]}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    📝 Notas
                  </label>
                  <textarea
                    value={formData.notes || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, notes: e.target.value })
                    }
                    placeholder="Observaciones adicionales..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                    rows={3}
                  />
                </div>

                {/* Summary */}
                <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                  <h3 className="font-semibold text-green-900 mb-2">
                    📌 Resumen
                  </h3>
                  <div className="space-y-1 text-sm text-green-800">
                    <div>• {formData.animalIds?.length || 0} animal(es)</div>
                    <div>• Desde: {formData.originFarmId ? 'Finca seleccionada' : 'No seleccionado'}</div>
                    <div>• Hacia: {formData.destinationFarmId ? 'Finca seleccionada' : 'No seleccionado'}</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3 mt-8">
            {currentStep > 0 && (
              <Button
                variant="outline"
                onClick={handleBack}
                className="flex-1"
                disabled={createMutation.isPending}
              >
                ← Atrás
              </Button>
            )}

            {currentStep < STEPS.length - 1 ? (
              <Button onClick={handleNext} className="flex-1">
                Siguiente →
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={
                  createMutation.isPending ||
                  !formData.animalIds?.length ||
                  !formData.originFarmId ||
                  !formData.destinationFarmId
                }
                className="flex-1"
              >
                {createMutation.isPending ? (
                  'Registrando...'
                ) : (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    Registrar Movimiento
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
