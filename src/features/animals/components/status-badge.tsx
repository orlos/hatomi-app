/**
 * StatusBadge Component
 * 
 * Displays animal status with color coding
 */

import { Badge } from '@/shared/components/ui/badge'
import type { AnimalStatus } from '../types'
import { ANIMAL_STATUS_LABELS, ANIMAL_STATUS_COLORS } from '../types'

interface StatusBadgeProps {
  status: AnimalStatus
  size?: 'sm' | 'md' | 'lg'
  showDot?: boolean
}

export function StatusBadge({ status, size = 'md', showDot = true }: StatusBadgeProps) {
  const colors = ANIMAL_STATUS_COLORS[status]
  const label = ANIMAL_STATUS_LABELS[status]

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-0.5',
    lg: 'text-base px-3 py-1',
  }

  return (
    <Badge
      className={`
        ${colors.bg} 
        ${colors.text} 
        ${colors.border}
        border
        ${sizeClasses[size]}
        inline-flex
        items-center
        gap-1.5
        font-medium
      `}
      variant="secondary"
    >
      {showDot && (
        <span className={`h-1.5 w-1.5 rounded-full ${colors.dot}`} />
      )}
      {label}
    </Badge>
  )
}
