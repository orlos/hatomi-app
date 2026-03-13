/**
 * AlertList Component
 * 
 * Lista de alertas con scroll infinito y estados vacíos
 */

'use client'

import type { Alert } from '@/features/alerts/types'
import { AlertCard } from './AlertCard'

interface AlertListProps {
  alerts: Alert[]
  loading?: boolean
  error?: string | null
  emptyMessage?: string
  emptyIcon?: string
  onView?: (alert: Alert) => void
  onResolve?: (alert: Alert) => void
  onDismiss?: (alert: Alert) => void
  onAcknowledge?: (alert: Alert) => void
  compact?: boolean
  className?: string
}

export function AlertList({
  alerts,
  loading = false,
  error = null,
  emptyMessage = 'No hay alertas para mostrar',
  emptyIcon = '✨',
  onView,
  onResolve,
  onDismiss,
  onAcknowledge,
  compact = false,
  className = '',
}: AlertListProps) {
  // Loading state
  if (loading && alerts.length === 0) {
    return (
      <div className={`space-y-4 ${className}`}>
        {[1, 2, 3, 4, 5].map((i) => (
          <LoadingSkeleton key={i} />
        ))}
      </div>
    )
  }
  
  // Error state
  if (error) {
    return (
      <div className={`flex flex-col items-center justify-center py-12 ${className}`}>
        <div className="text-6xl mb-4">⚠️</div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Error al cargar alertas</h3>
        <p className="text-sm text-gray-600 max-w-md text-center">{error}</p>
      </div>
    )
  }
  
  // Empty state
  if (alerts.length === 0) {
    return (
      <div className={`flex flex-col items-center justify-center py-12 ${className}`}>
        <div className="text-6xl mb-4">{emptyIcon}</div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Sin Resultados</h3>
        <p className="text-sm text-gray-600 max-w-md text-center">{emptyMessage}</p>
      </div>
    )
  }
  
  // Agrupar por fecha si no es modo compacto
  const groupedAlerts = compact ? null : groupAlertsByDate(alerts)
  
  return (
    <div className={className}>
      {compact ? (
        // Modo compacto: lista simple
        <div className="space-y-3">
          {alerts.map((alert) => (
            <AlertCard
              key={alert.id}
              alert={alert}
              onView={onView}
              onResolve={onResolve}
              onDismiss={onDismiss}
              onAcknowledge={onAcknowledge}
              compact
            />
          ))}
        </div>
      ) : (
        // Modo normal: agrupado por fecha
        <div className="space-y-6">
          {Object.entries(groupedAlerts!).map(([dateLabel, groupAlerts]) => (
            <div key={dateLabel}>
              {/* Separator con fecha */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex-1 h-px bg-gray-200" />
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  {dateLabel}
                </span>
                <div className="flex-1 h-px bg-gray-200" />
              </div>
              
              {/* Alertas del grupo */}
              <div className="space-y-3">
                {groupAlerts.map((alert) => (
                  <AlertCard
                    key={alert.id}
                    alert={alert}
                    onView={onView}
                    onResolve={onResolve}
                    onDismiss={onDismiss}
                    onAcknowledge={onAcknowledge}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
      
      {/* Loading more indicator */}
      {loading && alerts.length > 0 && (
        <div className="flex justify-center py-8">
          <div className="animate-spin text-3xl">⏳</div>
        </div>
      )}
    </div>
  )
}

// Helper: Agrupar alertas por fecha
function groupAlertsByDate(alerts: Alert[]): Record<string, Alert[]> {
  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)
  
  const groups: Record<string, Alert[]> = {
    'Hoy': [],
    'Ayer': [],
    'Esta Semana': [],
    'Anteriores': [],
  }
  
  alerts.forEach((alert) => {
    const alertDate = new Date(alert.triggeredAt)
    const diffDays = Math.floor((today.getTime() - alertDate.getTime()) / (1000 * 60 * 60 * 24))
    
    if (diffDays === 0) {
      groups['Hoy'].push(alert)
    } else if (diffDays === 1) {
      groups['Ayer'].push(alert)
    } else if (diffDays <= 7) {
      groups['Esta Semana'].push(alert)
    } else {
      groups['Anteriores'].push(alert)
    }
  })
  
  // Filtrar grupos vacíos
  return Object.fromEntries(
    Object.entries(groups).filter(([_, alerts]) => alerts.length > 0)
  )
}

// Loading skeleton
function LoadingSkeleton() {
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-4 animate-pulse">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-start gap-2 flex-1">
          <div className="w-8 h-8 bg-gray-200 rounded" />
          <div className="flex-1">
            <div className="h-5 bg-gray-200 rounded w-3/4 mb-2" />
            <div className="h-4 bg-gray-200 rounded w-1/2" />
          </div>
        </div>
        <div className="w-20 h-6 bg-gray-200 rounded-lg" />
      </div>
      <div className="space-y-2 mb-3">
        <div className="h-4 bg-gray-200 rounded w-full" />
        <div className="h-4 bg-gray-200 rounded w-5/6" />
      </div>
      <div className="flex items-center justify-between">
        <div className="h-3 bg-gray-200 rounded w-24" />
        <div className="h-3 bg-gray-200 rounded w-24" />
      </div>
    </div>
  )
}
