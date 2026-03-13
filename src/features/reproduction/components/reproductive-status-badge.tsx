/**
 * Reproduction Module - Reproductive Status Badge
 * 
 * Badge component to display animal reproductive status
 */

import type { ReproductiveStatus } from '../types'
import { 
  REPRODUCTIVE_STATUS_LABELS, 
  REPRODUCTIVE_STATUS_SIMPLE_COLORS 
} from '../types'

interface ReproductiveStatusBadgeProps {
  status: ReproductiveStatus
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
  className?: string
}

export function ReproductiveStatusBadge({
  status,
  size = 'md',
  showLabel = true,
  className = '',
}: ReproductiveStatusBadgeProps) {
  const label = REPRODUCTIVE_STATUS_LABELS[status]
  const color = REPRODUCTIVE_STATUS_SIMPLE_COLORS[status]

  // Size variants
  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-1',
    lg: 'text-base px-3 py-1.5',
  }

  // Color variants
  const colorClasses = {
    gray: 'bg-gray-100 text-gray-800 border-gray-300',
    blue: 'bg-blue-100 text-blue-800 border-blue-300',
    amber: 'bg-amber-100 text-amber-800 border-amber-300',
    green: 'bg-green-100 text-green-800 border-green-300',
    red: 'bg-red-100 text-red-800 border-red-300',
    purple: 'bg-purple-100 text-purple-800 border-purple-300',
  }

  return (
    <span
      className={`
        inline-flex items-center gap-1.5
        font-medium rounded-full border
        ${sizeClasses[size]}
        ${colorClasses[color]}
        ${className}
      `}
      title={label}
    >
      {/* Status dot */}
      <span className={`w-2 h-2 rounded-full bg-current opacity-70`} />
      
      {/* Label */}
      {showLabel && <span>{label}</span>}
    </span>
  )
}
