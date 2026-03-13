/**
 * Alert Card Component
 * 
 * Card premium para mostrar alertas críticas
 */

'use client'

import Link from 'next/link'
import { AlertTriangle, Clock, ChevronRight } from 'lucide-react'
import { formatTimeAgo } from '../services/dashboard-service'
import type { CriticalAlert } from '../types'

interface AlertCardProps {
  alert: CriticalAlert
}

export function AlertCard({ alert }: AlertCardProps) {
  const severityConfig = {
    critical: {
      bg: 'bg-red-50',
      border: 'border-l-red-500',
      iconColor: 'text-red-600',
      textColor: 'text-red-900',
    },
    warning: {
      bg: 'bg-amber-50',
      border: 'border-l-amber-500',
      iconColor: 'text-amber-600',
      textColor: 'text-amber-900',
    },
  }

  const config = severityConfig[alert.severity]

  return (
    <Link
      href={`/alertas/${alert.id}`}
      className={`
        ${config.bg} ${config.border}
        border-l-4 rounded-xl p-4 
        transition-all duration-200
        hover:shadow-md hover:scale-[1.01]
        active:scale-[0.99]
        block
      `}
    >
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div className="flex-shrink-0">
          <AlertTriangle className={`w-5 h-5 ${config.iconColor}`} />
        </div>
        
        {/* Content */}
        <div className="flex-1 min-w-0">
          <h4 className={`font-semibold ${config.textColor} mb-1 line-clamp-1`}>
            {alert.title}
          </h4>
          <p className="text-sm text-gray-600 mb-2 line-clamp-2">
            {alert.description}
          </p>
          
          {/* Footer */}
          <div className="flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>{formatTimeAgo(alert.triggeredAt)}</span>
            </div>
            
            {alert.relatedEntityName && (
              <span className="font-medium">{alert.relatedEntityName}</span>
            )}
          </div>
        </div>
        
        {/* Arrow */}
        <div className="flex-shrink-0">
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </div>
      </div>
    </Link>
  )
}

/**
 * Empty State para cuando no hay alertas
 */
export function NoAlertsCard() {
  return (
    <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
      <div className="text-4xl mb-2">✅</div>
      <h3 className="font-semibold text-green-900 mb-1">
        Todo en orden
      </h3>
      <p className="text-sm text-green-700">
        No hay alertas críticas en este momento
      </p>
    </div>
  )
}
