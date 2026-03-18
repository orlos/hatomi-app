/**
 * Alert Badge Component
 * 
 * Badge para mostrar alertas con severidad
 */

import { cn } from '@/shared/utils/cn'
import type { AlertType, AlertSeverity } from '../types'
import { ALERT_TYPE_LABELS, ALERT_SEVERITY_LABELS } from '../types'

interface AlertBadgeProps {
  type: AlertType
  severity: AlertSeverity
  className?: string
  showLabel?: boolean
}

const SEVERITY_COLORS = {
  critical: 'bg-red-100 text-red-700 border-red-200 animate-pulse',
  warning: 'bg-amber-100 text-amber-700 border-amber-200',
  info: 'bg-blue-100 text-blue-700 border-blue-200',
} as const

const SEVERITY_ICONS = {
  critical: '🚨',
  warning: '⚠️',
  info: 'ℹ️',
} as const

export function AlertBadge({ type, severity, className, showLabel = true }: AlertBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full border',
        SEVERITY_COLORS[severity],
        className
      )}
    >
      <span>{SEVERITY_ICONS[severity]}</span>
      {showLabel && <span>{ALERT_TYPE_LABELS[type]}</span>}
    </span>
  )
}
