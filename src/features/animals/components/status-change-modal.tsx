/**
 * Status Change Modal
 * 
 * Modal for changing animal status with confirmation
 */

'use client'

import { useState } from 'react'
import { Button } from '@/shared/components/ui/button'
import { X, AlertTriangle } from 'lucide-react'
import { useUpdateAnimalStatus } from '../hooks/use-animal-mutations'
import { AnimalStatus, ANIMAL_STATUS_LABELS } from '../types'

interface StatusChangeModalProps {
  isOpen: boolean
  onClose: () => void
  animalId: string
  currentStatus: AnimalStatus
  animalIdentifier: string
}

const FINAL_STATES = [AnimalStatus.Sold, AnimalStatus.Dead, AnimalStatus.Culled]

export function StatusChangeModal({
  isOpen,
  onClose,
  animalId,
  currentStatus,
  animalIdentifier,
}: StatusChangeModalProps) {
  const [selectedStatus, setSelectedStatus] = useState<AnimalStatus | null>(null)
  const [reason, setReason] = useState('')
  
  const updateStatus = useUpdateAnimalStatus()

  if (!isOpen) return null

  const handleSubmit = async () => {
    if (!selectedStatus) return

    try {
      await updateStatus.mutateAsync({
        id: animalId,
        data: {
          status: selectedStatus,
          reason: reason || undefined,
        },
      })
      onClose()
      setSelectedStatus(null)
      setReason('')
    } catch (error) {
      console.error('Error updating status:', error)
    }
  }

  const isFinalState = selectedStatus && FINAL_STATES.includes(selectedStatus)
  const isReversing = FINAL_STATES.includes(currentStatus)

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 animate-fade-in px-4">
        <div className="rounded-2xl bg-white p-6 shadow-2xl">
          {/* Header */}
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold">Cambiar Estado</h2>
            <button
              onClick={onClose}
              className="rounded-full p-2 hover:bg-gray-100"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Content */}
          <div className="space-y-6">
            {/* Animal Info */}
            <div className="rounded-lg bg-gray-50 p-3">
              <p className="text-sm text-muted-foreground">Animal</p>
              <p className="font-semibold">{animalIdentifier}</p>
              <p className="text-sm text-muted-foreground">
                Estado actual: <span className="font-medium">{ANIMAL_STATUS_LABELS[currentStatus]}</span>
              </p>
            </div>

            {/* Warning for reversing final state */}
            {isReversing && (
              <div className="flex gap-3 rounded-lg bg-yellow-50 p-4">
                <AlertTriangle className="h-5 w-5 flex-shrink-0 text-yellow-600" />
                <div className="text-sm text-yellow-800">
                  <p className="font-medium">Estado irreversible</p>
                  <p className="mt-1">
                    Este animal está en un estado final. ¿Estás seguro de querer revertirlo?
                  </p>
                </div>
              </div>
            )}

            {/* Status Selection */}
            <div>
              <label className="mb-3 block text-sm font-medium">
                Nuevo Estado <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {Object.values(AnimalStatus).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setSelectedStatus(status)}
                    disabled={status === currentStatus}
                    className={`rounded-lg border-2 px-3 py-3 text-sm font-medium transition-all disabled:cursor-not-allowed disabled:opacity-40 ${
                      selectedStatus === status
                        ? 'border-primary-500 bg-primary-50'
                        : status === currentStatus
                        ? 'border-gray-200 bg-gray-100'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {ANIMAL_STATUS_LABELS[status]}
                  </button>
                ))}
              </div>
            </div>

            {/* Warning for final states */}
            {isFinalState && (
              <div className="flex gap-3 rounded-lg bg-red-50 p-4">
                <AlertTriangle className="h-5 w-5 flex-shrink-0 text-red-600" />
                <div className="text-sm text-red-800">
                  <p className="font-medium">Estado irreversible</p>
                  <p className="mt-1">
                    Los estados Vendido, Muerto y Descartado no se pueden revertir fácilmente.
                  </p>
                </div>
              </div>
            )}

            {/* Reason */}
            <div>
              <label htmlFor="reason" className="mb-2 block text-sm font-medium">
                Motivo (opcional)
              </label>
              <textarea
                id="reason"
                rows={3}
                placeholder="Describe el motivo del cambio..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 flex gap-3">
            <Button
              variant="outline"
              onClick={onClose}
              disabled={updateStatus.isPending}
              className="flex-1"
            >
              Cancelar
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!selectedStatus || updateStatus.isPending}
              className="flex-1"
            >
              {updateStatus.isPending ? 'Guardando...' : 'Confirmar'}
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
