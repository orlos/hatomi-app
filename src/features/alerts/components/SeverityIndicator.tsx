/**
 * SeverityIndicator Component
 * 
 * Indicador visual de severidad de alerta
 */

import type { AlertSeverity } from '@/features/alerts/types'
import { AlertSeverity as ASev, ALERT_SEVERITY_LABELS } from '@/features/alerts/types'
import { getSeverityColor } from '@/features/alerts/utils'

interface SeverityIndicatorProps {
  severity: AlertSeverity
  variant?: 'dot' | 'badge' | 'pill'
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
  className?: string
}

export function SeverityIndicator({
  severity,
  variant = 'badge',
  size = 'md',
  showLabel = true,
  className = '',
}: SeverityIndicatorProps) {
  const colors = getSeverityColor(severity)
  const label = ALERT_SEVERITY_LABELS[severity]
  
  // Dot variant - solo círculo coloreado
  if (variant === 'dot') {
    const dotSize = size === 'sm' ? 'w-2 h-2' : size === 'lg' ? 'w-4 h-4' : 'w-3 h-3'
    
    return (
      <div className={`inline-flex items-center gap-2 ${className}`}>
        <div className={`${dotSize} rounded-full ${colors.badge.split(' ')[0]}`} />
        {showLabel && (
          <span className={`text-sm font-medium ${colors.text}`}>{label}</span>
        )}
      </div>
    )
  }
  
  // Badge/Pill variants
  const padding = size === 'sm' ? 'px-2 py-0.5' : size === 'lg' ? 'px-4 py-2' : 'px-3 py-1'
  const textSize = size === 'sm' ? 'text-xs' : size === 'lg' ? 'text-base' : 'text-sm'
  const rounded = variant === 'pill' ? 'rounded-full' : 'rounded-lg'
  
  // Emojis por severidad
  const emoji = {
    [ASev.URGENT]: '⚠️',
    [ASev.CRITICAL]: '🔴',
    [ASev.WARNING]: '🟡',
    [ASev.INFO]: '🔵',
  }[severity]
  
  return (
    <span
      className={`inline-flex items-center gap-1.5 ${padding} ${textSize} font-semibold ${rounded} ${colors.badge} ${className}`}
    >
      <span>{emoji}</span>
      {showLabel && <span>{label.toUpperCase()}</span>}
    </span>
  )
}
