/**
 * AlertCard Component
 * 
 * Card de alerta individual con acciones inline
 */

'use client'

import type { Alert } from '@/features/alerts/types'
import { SeverityIndicator } from './SeverityIndicator'
import { formatAlertDate, formatDueDate, getCategoryIcon } from '@/features/alerts/utils'

interface AlertCardProps {
  alert: Alert
  onView?: (alert: Alert) => void
  onResolve?: (alert: Alert) => void
  onDismiss?: (alert: Alert) => void
  onAcknowledge?: (alert: Alert) => void
  compact?: boolean
  className?: string
}

export function AlertCard({
  alert,
  onView,
  onResolve,
  onDismiss,
  onAcknowledge,
  compact = false,
  className = '',
}: AlertCardProps) {
  const categoryIcon = getCategoryIcon(alert.category)
  const dueDateInfo = alert.dueDate ? formatDueDate(alert.dueDate) : null
  
  // Determinar si es clickeable
  const isClickable = !!onView
  const CardWrapper = isClickable ? 'button' : 'div'
  
  return (
    <CardWrapper
      onClick={isClickable ? () => onView!(alert) : undefined}
      className={`
        w-full rounded-xl border bg-white p-4
        shadow-sm transition-all
        ${isClickable ? 'hover:shadow-md hover:scale-[1.01] cursor-pointer' : ''}
        ${alert.severity === 'urgent' ? 'border-red-300 bg-red-50/30' : ''}
        ${alert.severity === 'critical' ? 'border-orange-300 bg-orange-50/30' : ''}
        ${alert.severity === 'warning' ? 'border-yellow-300 bg-yellow-50/30' : ''}
        ${alert.severity === 'info' ? 'border-blue-300 bg-blue-50/30' : ''}
        ${alert.status === 'resolved' ? 'opacity-60' : ''}
        ${className}
      `}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-start gap-2 flex-1">
          <span className="text-2xl mt-0.5">{categoryIcon}</span>
          <div className="flex-1 min-w-0">
            <h3 className="text-base font-semibold text-gray-900 line-clamp-1">
              {alert.title}
            </h3>
            {alert.relatedEntityName && (
              <p className="text-sm text-gray-600 mt-0.5">
                {alert.relatedEntityName}
              </p>
            )}
          </div>
        </div>
        
        <SeverityIndicator
          severity={alert.severity}
          variant="badge"
          size="sm"
          showLabel={!compact}
        />
      </div>
      
      {/* Message */}
      <p className={`text-sm text-gray-700 mb-3 ${compact ? 'line-clamp-2' : 'line-clamp-3'}`}>
        {alert.message}
      </p>
      
      {/* Metadata Row */}
      <div className="flex items-center justify-between gap-2 text-xs text-gray-500 mb-3">
        <span>{formatAlertDate(alert.triggeredAt)}</span>
        
        {dueDateInfo && (
          <span className={dueDateInfo.isOverdue ? 'text-red-600 font-semibold' : ''}>
            {dueDateInfo.text}
          </span>
        )}
      </div>
      
      {/* Action Suggested */}
      {alert.actionSuggested && !compact && (
        <div className="bg-violet-50 border border-violet-200 rounded-lg px-3 py-2 mb-3">
          <p className="text-xs text-violet-900">
            <span className="font-semibold">💡 Sugerencia:</span> {alert.actionSuggested}
          </p>
        </div>
      )}
      
      {/* Actions */}
      {alert.status === 'active' && (onResolve || onDismiss || onAcknowledge) && (
        <div className="flex items-center gap-2 pt-3 border-t border-gray-200">
          {onView && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                onView(alert)
              }}
              className="flex-1 px-3 py-2 text-sm font-medium text-violet-700 bg-violet-50 hover:bg-violet-100 rounded-lg transition"
            >
              Ver Detalles
            </button>
          )}
          
          {onResolve && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                onResolve(alert)
              }}
              className="flex-1 px-3 py-2 text-sm font-medium text-green-700 bg-green-50 hover:bg-green-100 rounded-lg transition"
            >
              ✓ Resolver
            </button>
          )}
          
          {onAcknowledge && alert.status === 'active' && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                onAcknowledge(alert)
              }}
              className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition"
              title="Marcar como vista"
            >
              👁️
            </button>
          )}
          
          {onDismiss && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                onDismiss(alert)
              }}
              className="px-3 py-2 text-sm font-medium text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
              title="Ignorar alerta"
            >
              ✕
            </button>
          )}
        </div>
      )}
      
      {/* Status badges para alertas no activas */}
      {alert.status !== 'active' && (
        <div className="flex items-center gap-2 pt-3 border-t border-gray-200">
          {alert.status === 'acknowledged' && (
            <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
              👁️ Vista
            </span>
          )}
          {alert.status === 'resolved' && (
            <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full font-medium">
              ✓ Resuelta
            </span>
          )}
          {alert.status === 'dismissed' && (
            <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full font-medium">
              Ignorada
            </span>
          )}
        </div>
      )}
    </CardWrapper>
  )
}
