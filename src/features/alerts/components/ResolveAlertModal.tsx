/**
 * ResolveAlertModal Component
 * 
 * Modal para resolver una alerta con notas
 */

'use client'

import { useState } from 'react'
import type { Alert, ResolveAlertDTO } from '@/features/alerts/types'
import { SeverityIndicator } from './SeverityIndicator'

interface ResolveAlertModalProps {
  alert: Alert
  onResolve: (dto: ResolveAlertDTO) => Promise<void>
  onCancel: () => void
  isLoading?: boolean
}

export function ResolveAlertModal({
  alert,
  onResolve,
  onCancel,
  isLoading = false,
}: ResolveAlertModalProps) {
  const [resolution, setResolution] = useState('')
  const [createEvent, setCreateEvent] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!resolution.trim()) {
      setError('Debes ingresar una nota de resolución')
      return
    }
    
    try {
      setError(null)
      await onResolve({
        resolution: resolution.trim(),
        createRelatedEvent: createEvent,
      })
      // Modal se cierra desde el padre tras success
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al resolver la alerta')
    }
  }
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto animate-slideUp">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Resolver Alerta</h2>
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
          
          {/* Resolution Note */}
          <div className="mb-6">
            <label htmlFor="resolution-note" className="block text-sm font-semibold text-gray-700 mb-2">
              Nota de Resolución *
            </label>
            <textarea
              id="resolution-note"
              value={resolution}
              onChange={(e) => setResolution(e.target.value)}
              disabled={isLoading}
              placeholder="Describe cómo se resolvió la alerta..."
              rows={4}
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent disabled:opacity-50 disabled:bg-gray-50 resize-none"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Mínimo 10 caracteres
            </p>
          </div>
          
          {/* Create Event Option */}
          <div className="mb-6">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={createEvent}
                onChange={(e) => setCreateEvent(e.target.checked)}
                disabled={isLoading}
                className="mt-0.5 w-4 h-4 text-violet-600 border-gray-300 rounded focus:ring-violet-500 disabled:opacity-50"
              />
              <div>
                <span className="text-sm font-medium text-gray-900">
                  Crear evento relacionado
                </span>
                <p className="text-xs text-gray-500 mt-0.5">
                  Se registrará un evento en el historial del animal o item relacionado
                </p>
              </div>
            </label>
          </div>
          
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
              disabled={isLoading || !resolution.trim()}
              className="flex-1 px-4 py-3 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="animate-spin">⏳</span>
                  Resolviendo...
                </span>
              ) : (
                '✓ Resolver Alerta'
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
