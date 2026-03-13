/**
 * DismissAlertModal Component
 * 
 * Modal para descartar/ignorar una alerta con razón
 */

'use client'

import { useState } from 'react'
import type { Alert, DismissAlertDTO } from '@/features/alerts/types'
import { SeverityIndicator } from './SeverityIndicator'

interface DismissAlertModalProps {
  alert: Alert
  onDismiss: (dto: DismissAlertDTO) => Promise<void>
  onCancel: () => void
  isLoading?: boolean
}

const DISMISS_REASONS = [
  'Falsa alarma',
  'Duplicada',
  'Irrelevante',
  'Ya resuelta manualmente',
  'Fuera de alcance',
  'Otra razón...',
]

export function DismissAlertModal({
  alert,
  onDismiss,
  onCancel,
  isLoading = false,
}: DismissAlertModalProps) {
  const [selectedReason, setSelectedReason] = useState<string>('')
  const [customReason, setCustomReason] = useState('')
  const [error, setError] = useState<string | null>(null)
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const finalReason = selectedReason === 'Otra razón...' 
      ? customReason.trim()
      : selectedReason
    
    if (!finalReason) {
      setError('Debes seleccionar o ingresar una razón')
      return
    }
    
    try {
      setError(null)
      await onDismiss({ dismissalReason: finalReason })
      // Modal se cierra desde el padre tras success
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al ignorar la alerta')
    }
  }
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto animate-slideUp">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Ignorar Alerta</h2>
            <button
              onClick={onCancel}
              disabled={isLoading}
              className="text-gray-400 hover:text-gray-600 transition disabled:opacity-50"
            >
              ✕
            </button>
          </div>
        </div>
        
        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6">
          {/* Alert Preview */}
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-6">
            <div className="flex items-start justify-between gap-3 mb-2">
              <h3 className="text-base font-semibold text-gray-900 flex-1">
                {alert.title}
              </h3>
              <SeverityIndicator severity={alert.severity} variant="badge" size="sm" />
            </div>
            <p className="text-sm text-gray-600">{alert.message}</p>
          </div>
          
          {/* Warning Message */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-yellow-800">
              ⚠️ <strong>Atención:</strong> Esta alerta será marcada como ignorada y no volverá a aparecer en activas. Podrás verla en el historial.
            </p>
          </div>
          
          {/* Reason Selection */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Razón para ignorar *
            </label>
            <div className="space-y-2">
              {DISMISS_REASONS.map((reason) => (
                <label
                  key={reason}
                  className="flex items-center gap-3 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg cursor-pointer transition"
                >
                  <input
                    type="radio"
                    name="dismissReason"
                    value={reason}
                    checked={selectedReason === reason}
                    onChange={(e) => setSelectedReason(e.target.value)}
                    disabled={isLoading}
                    className="w-4 h-4 text-violet-600 border-gray-300 focus:ring-violet-500 disabled:opacity-50"
                  />
                  <span className="text-sm font-medium text-gray-700">{reason}</span>
                </label>
              ))}
            </div>
          </div>
          
          {/* Custom Reason Input */}
          {selectedReason === 'Otra razón...' && (
            <div className="mb-6">
              <label htmlFor="custom-reason" className="block text-sm font-semibold text-gray-700 mb-2">
                Especifica la razón
              </label>
              <textarea
                id="custom-reason"
                value={customReason}
                onChange={(e) => setCustomReason(e.target.value)}
                disabled={isLoading}
                placeholder="Describe por qué ignoras esta alerta..."
                rows={3}
                className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent disabled:opacity-50 disabled:bg-gray-50 resize-none"
                required
              />
            </div>
          )}
          
          {/* Error Display */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}
          
          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onCancel}
              disabled={isLoading}
              className="flex-1 px-4 py-3 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition disabled:opacity-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isLoading || !selectedReason || (selectedReason === 'Otra razón...' && !customReason.trim())}
              className="flex-1 px-4 py-3 text-sm font-semibold text-white bg-gray-600 hover:bg-gray-700 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="animate-spin">⏳</span>
                  Ignorando...
                </span>
              ) : (
                'Ignorar Alerta'
              )}
            </button>
          </div>
        </form>
      </div>
      
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
      `}</style>
    </div>
  )
}
