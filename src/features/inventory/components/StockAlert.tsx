/**
 * Stock Alert Component
 * 
 * Componente para mostrar alertas de inventario con acciones
 */

'use client'

import { useState } from 'react'
import type { InventoryAlert, InventoryAlertType, AlertSeverity } from '../types'
import { INVENTORY_ALERT_TYPE_LABELS, ALERT_SEVERITY_LABELS } from '../types'
import { formatRelativeDate } from '../utils'

interface StockAlertProps {
  alert: InventoryAlert
  itemName?: string
  onAcknowledge?: (alertId: string) => void
  onResolve?: (alertId: string, resolution: string) => void
  onDismiss?: (alertId: string) => void
  compact?: boolean
  className?: string
}

export function StockAlert({
  alert,
  itemName,
  onAcknowledge,
  onResolve,
  onDismiss,
  compact = false,
  className = '',
}: StockAlertProps) {
  const [showResolveInput, setShowResolveInput] = useState(false)
  const [resolution, setResolution] = useState('')

  const getAlertIcon = (type: InventoryAlertType) => {
    const icons = {
      low_stock: '⚠️',
      out_of_stock: '🚨',
      expiring_soon: '⏰',
      no_movement: '💤',
      overstock: '📦',
      negative_stock: '❌',
    }
    return icons[type]
  }

  const getSeverityStyles = (severity: AlertSeverity) => {
    const styles = {
      critical: {
        bg: 'bg-red-50 border-red-200',
        text: 'text-red-800',
        badge: 'bg-red-100 text-red-700 border-red-200',
        button: 'bg-red-600 hover:bg-red-700 text-white',
      },
      warning: {
        bg: 'bg-yellow-50 border-yellow-200',
        text: 'text-yellow-800',
        badge: 'bg-yellow-100 text-yellow-700 border-yellow-200',
        button: 'bg-yellow-600 hover:bg-yellow-700 text-white',
      },
      info: {
        bg: 'bg-blue-50 border-blue-200',
        text: 'text-blue-800',
        badge: 'bg-blue-100 text-blue-700 border-blue-200',
        button: 'bg-blue-600 hover:bg-blue-700 text-white',
      },
    }
    return styles[severity]
  }

  const styles = getSeverityStyles(alert.severity)

  const handleResolve = () => {
    if (resolution.trim() && onResolve) {
      onResolve(alert.id, resolution)
      setShowResolveInput(false)
      setResolution('')
    }
  }

  if (alert.resolved && compact) {
    return null // No mostrar alertas resueltas en modo compacto
  }

  return (
    <div
      className={`
        rounded-lg border p-4
        ${styles.bg}
        ${alert.acknowledged ? 'opacity-75' : ''}
        ${className}
      `}
    >
      {/* Header */}
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div className="text-2xl flex-shrink-0">
          {getAlertIcon(alert.type)}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${styles.badge}`}>
                  {ALERT_SEVERITY_LABELS[alert.severity]}
                </span>
                <span className="text-xs text-gray-500">
                  {INVENTORY_ALERT_TYPE_LABELS[alert.type]}
                </span>
              </div>
              {itemName && (
                <div className="text-sm font-semibold text-gray-900 mb-1">
                  {itemName}
                </div>
              )}
            </div>

            {/* Dismiss button */}
            {onDismiss && !alert.resolved && (
              <button
                onClick={() => onDismiss(alert.id)}
                className="text-gray-400 hover:text-gray-600"
                aria-label="Descartar alerta"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          {/* Message */}
          <p className={`text-sm ${styles.text} mb-2`}>
            {alert.message}
          </p>

          {/* Details */}
          {!compact && alert.details && (
            <div className="text-xs text-gray-600 bg-white/50 rounded p-2 mb-3 font-mono">
              {JSON.stringify(JSON.parse(alert.details), null, 2)}
            </div>
          )}

          {/* Status Info */}
          <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
            <span>Creada {formatRelativeDate(alert.createdAt)}</span>
            {alert.acknowledged && (
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Reconocida
              </span>
            )}
            {alert.resolved && alert.resolution && (
              <span className="flex items-center gap-1 text-green-600">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Resuelta
              </span>
            )}
          </div>

          {/* Resolution */}
          {alert.resolved && alert.resolution && (
            <div className="bg-green-50 border border-green-200 rounded p-2 text-sm text-green-800 mb-3">
              <strong>Resolución:</strong> {alert.resolution}
            </div>
          )}

          {/* Actions */}
          {!alert.resolved && (
            <div className="flex items-center gap-2">
              {!alert.acknowledged && onAcknowledge && (
                <button
                  onClick={() => onAcknowledge(alert.id)}
                  className={`
                    px-3 py-1.5 rounded text-sm font-medium
                    transition-colors
                    ${styles.button}
                  `}
                >
                  Reconocer
                </button>
              )}

              {onResolve && !showResolveInput && (
                <button
                  onClick={() => setShowResolveInput(true)}
                  className="px-3 py-1.5 rounded text-sm font-medium bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                >
                  Resolver
                </button>
              )}

              {showResolveInput && (
                <div className="flex items-center gap-2 flex-1">
                  <input
                    type="text"
                    value={resolution}
                    onChange={(e) => setResolution(e.target.value)}
                    placeholder="Describe cómo se resolvió..."
                    className="flex-1 px-3 py-1.5 border border-gray-300 rounded text-sm"
                    autoFocus
                  />
                  <button
                    onClick={handleResolve}
                    disabled={!resolution.trim()}
                    className="px-3 py-1.5 rounded text-sm font-medium bg-green-600 hover:bg-green-700 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Guardar
                  </button>
                  <button
                    onClick={() => {
                      setShowResolveInput(false)
                      setResolution('')
                    }}
                    className="px-3 py-1.5 rounded text-sm font-medium bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                  >
                    Cancelar
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
