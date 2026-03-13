/**
 * Delete Confirmation Modal
 * 
 * Dangerous action confirmation with identifier verification
 */

'use client'

import { useState } from 'react'
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'
import { X, AlertTriangle } from 'lucide-react'
import { useDeleteAnimal } from '../hooks/use-animal-mutations'

interface DeleteConfirmationModalProps {
  isOpen: boolean
  onClose: () => void
  animalId: string
  animalIdentifier: string
  onSuccess?: () => void
}

export function DeleteConfirmationModal({
  isOpen,
  onClose,
  animalId,
  animalIdentifier,
  onSuccess,
}: DeleteConfirmationModalProps) {
  const [confirmText, setConfirmText] = useState('')
  
  const deleteAnimal = useDeleteAnimal()

  if (!isOpen) return null

  const handleSubmit = async () => {
    if (confirmText !== animalIdentifier) return

    try {
      await deleteAnimal.mutateAsync({ id: animalId })
      setConfirmText('')
      onClose()
      onSuccess?.()
    } catch (error) {
      console.error('Error deleting animal:', error)
    }
  }

  const isConfirmed = confirmText === animalIdentifier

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
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100">
                <AlertTriangle className="h-5 w-5 text-red-600" />
              </div>
              <h2 className="text-xl font-bold">Eliminar Animal</h2>
            </div>
            <button
              onClick={onClose}
              className="rounded-full p-2 hover:bg-gray-100"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Content */}
          <div className="space-y-6">
            {/* Warning */}
            <div className="space-y-3">
              <p className="text-sm text-gray-700">
                Estás a punto de <span className="font-semibold text-red-600">eliminar permanentemente</span> el siguiente animal:
              </p>
              
              <div className="rounded-lg bg-red-50 p-4">
                <p className="text-center text-lg font-bold text-red-900">
                  {animalIdentifier}
                </p>
              </div>

              <div className="space-y-2 text-sm text-gray-600">
                <p className="flex items-start gap-2">
                  <span className="text-red-500">•</span>
                  Se eliminarán todos sus registros (eventos, producción, movimientos)
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-red-500">•</span>
                  Se perderán las fotos y documentos asociados
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-red-500">•</span>
                  Esta acción <span className="font-semibold">NO se puede deshacer</span>
                </p>
              </div>
            </div>

            {/* Confirmation Input */}
            <div>
              <label htmlFor="confirm-identifier" className="mb-2 block text-sm font-medium">
                Para confirmar, escribe el identificador del animal:
              </label>
              <Input
                id="confirm-identifier"
                type="text"
                placeholder={animalIdentifier}
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
                className={confirmText && !isConfirmed ? 'border-red-500' : ''}
                autoComplete="off"
              />
              {confirmText && !isConfirmed && (
                <p className="mt-1 text-xs text-red-600">
                  El identificador no coincide
                </p>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 flex gap-3">
            <Button
              variant="outline"
              onClick={onClose}
              disabled={deleteAnimal.isPending}
              className="flex-1"
            >
              Cancelar
            </Button>
            <Button
              variant="destructive"
              onClick={handleSubmit}
              disabled={!isConfirmed || deleteAnimal.isPending}
              className="flex-1"
            >
              {deleteAnimal.isPending ? 'Eliminando...' : 'Eliminar definitivamente'}
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
