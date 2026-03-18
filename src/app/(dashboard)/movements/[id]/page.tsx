/**
 * Movement Detail Page
 * 
 * Página de detalle de un movimiento específico
 */

'use client'

import { use, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useMovement, useReverseMovement } from '@/features/movements/hooks/use-movements'
import {
  formatMovementDateFull,
  formatLocation,
  canReverseMovement,
  formatMovementId,
} from '@/features/movements/utils/movement-helpers'
import {
  MOVEMENT_TYPE_LABELS,
  MOVEMENT_STATUS_LABELS,
  MOVEMENT_TYPE_ICONS,
} from '@/features/movements/types'
import { ArrowLeft, ArrowDown, MoreVertical, RotateCcw, AlertTriangle } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import { toast } from 'sonner'

interface MovementDetailPageProps {
  params: Promise<{
    id: string
  }>
}

export default function MovementDetailPage({ params }: MovementDetailPageProps) {
  const { id } = use(params)
  const router = useRouter()
  const { data: movement, isLoading } = useMovement(id)
  const reverseMutation = useReverseMovement()
  const [showReverseModal, setShowReverseModal] = useState(false)
  const [reverseReason, setReverseReason] = useState('')

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin" />
          <div className="mt-4 text-gray-600">Cargando movimiento...</div>
        </div>
      </div>
    )
  }

  if (!movement) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">❌</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Movimiento no encontrado
          </h2>
          <Button onClick={() => router.push('/movements')}>
            Volver a movimientos
          </Button>
        </div>
      </div>
    )
  }

  const originLocation = {
    farmId: movement.originFarmId,
    farmName: movement.originFarmName,
    pastureId: movement.originPastureId,
    pastureName: movement.originPastureName,
    herdId: movement.originHerdId,
    herdName: movement.originHerdName,
  }

  const destinationLocation = {
    farmId: movement.destinationFarmId,
    farmName: movement.destinationFarmName,
    pastureId: movement.destinationPastureId,
    pastureName: movement.destinationPastureName,
    herdId: movement.destinationHerdId,
    herdName: movement.destinationHerdName,
  }

  const reversalCheck = canReverseMovement(movement)

  const handleReverse = async () => {
    if (!reverseReason.trim() || reverseReason.length < 5) {
      toast.error('Debes ingresar un motivo válido (mínimo 5 caracteres)')
      return
    }

    try {
      await reverseMutation.mutateAsync({
        id: movement.id,
        data: { reversedReason: reverseReason },
      })
      setShowReverseModal(false)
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
              <span className="font-medium">Volver</span>
            </button>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Status Badge */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-50 text-green-700 font-medium">
            <span className="text-lg">{MOVEMENT_TYPE_ICONS[movement.type]}</span>
            <span>{MOVEMENT_STATUS_LABELS[movement.status]}</span>
          </div>
        </div>

        {/* Main Info Card */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-1">
                {MOVEMENT_TYPE_LABELS[movement.type]}
              </h1>
              <p className="text-sm text-gray-600">
                {formatMovementDateFull(movement.executedAt)}
              </p>
            </div>
          </div>

          <div className="h-px bg-gray-200 my-6" />

          {/* Animals */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">
              🐄 ANIMALES ({movement.animalCount})
            </h3>
            <div className="bg-gray-50 rounded-lg p-4">
              {movement.animalIds.length <= 5 ? (
                <div className="space-y-1">
                  {movement.animalIds.map((id) => (
                    <div key={id} className="text-sm text-gray-700">
                      • {id}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-sm text-gray-700">
                  {movement.animalCount} animales movidos
                  <button className="ml-2 text-green-600 hover:text-green-700 font-medium">
                    Ver lista completa →
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Locations */}
          <div className="space-y-4">
            {/* Origin */}
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-2">
                📍 ORIGEN
              </h3>
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="text-gray-900 font-medium">
                  {formatLocation(originLocation)}
                </div>
              </div>
            </div>

            {/* Arrow */}
            <div className="flex justify-center">
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                <ArrowDown className="w-5 h-5 text-gray-600" />
              </div>
            </div>

            {/* Destination */}
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-2">
                📍 DESTINO
              </h3>
              <div className="bg-green-50 rounded-lg p-4">
                <div className="text-gray-900 font-medium">
                  {formatLocation(destinationLocation)}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">
            ℹ️ INFORMACIÓN ADICIONAL
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Ejecutado por:</span>
              <span className="font-medium text-gray-900">
                {movement.executedByName || 'Usuario'}
              </span>
            </div>
            {movement.reason && (
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">Motivo:</span>
                <span className="font-medium text-gray-900">{movement.reason}</span>
              </div>
            )}
            {movement.notes && (
              <div className="py-2">
                <div className="text-gray-600 mb-1">Notas:</div>
                <div className="text-gray-900 bg-gray-50 rounded p-3">
                  {movement.notes}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Audit Info */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">
            ⏱️ AUDITORÍA
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">ID:</span>
              <span className="font-mono text-gray-900">
                {formatMovementId(movement.id)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Creado:</span>
              <span className="text-gray-900">
                {formatMovementDateFull(movement.createdAt)}
              </span>
            </div>
          </div>
        </div>

        {/* Reverse Button */}
        {reversalCheck.allowed && movement.status === 'completed' && (
          <div className="bg-white rounded-xl border border-red-200 p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-1">
                  Reversar Movimiento
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Esta acción creará un movimiento inverso para deshacer esta operación.
                  Los animales volverán a su ubicación original.
                </p>
                <Button
                  variant="outline"
                  onClick={() => setShowReverseModal(true)}
                  className="text-red-600 border-red-300 hover:bg-red-50"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reversar Movimiento
                </Button>
              </div>
            </div>
          </div>
        )}

        {!reversalCheck.allowed && (
          <div className="bg-gray-50 rounded-xl border border-gray-200 p-4 text-center text-sm text-gray-600">
            {reversalCheck.reason}
          </div>
        )}
      </div>

      {/* Reverse Modal */}
      {showReverseModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 animate-fade-in">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Confirmar Reversión
                </h3>
                <p className="text-sm text-gray-600">
                  Esta acción no se puede deshacer
                </p>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Motivo de la reversión *
              </label>
              <textarea
                value={reverseReason}
                onChange={(e) => setReverseReason(e.target.value)}
                placeholder="Explica por qué reviertes este movimiento..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
                rows={3}
                required
              />
              <p className="mt-1 text-xs text-gray-500">
                Mínimo 5 caracteres
              </p>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => {
                  setShowReverseModal(false)
                  setReverseReason('')
                }}
                className="flex-1"
                disabled={reverseMutation.isPending}
              >
                Cancelar
              </Button>
              <Button
                onClick={handleReverse}
                disabled={reverseMutation.isPending || reverseReason.length < 5}
                className="flex-1 bg-red-600 hover:bg-red-700"
              >
                {reverseMutation.isPending ? 'Revirtiendo...' : 'Reversar'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
