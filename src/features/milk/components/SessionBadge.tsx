/**
 * Session Badge Component
 * 
 * Badge visual para mostrar sesión de ordeño
 */

import { cn } from '@/shared/utils/cn'
import type { MilkingSession } from '../types'
import { MILKING_SESSION_LABELS } from '../types'

interface SessionBadgeProps {
  session: MilkingSession
  className?: string
}

const SESSION_COLORS = {
  morning: 'bg-amber-100 text-amber-700 border-amber-200',
  afternoon: 'bg-orange-100 text-orange-700 border-orange-200',
  night: 'bg-indigo-100 text-indigo-700 border-indigo-200',
} as const

const SESSION_ICONS = {
  morning: '☀️',
  afternoon: '🌤️',
  night: '🌙',
} as const

export function SessionBadge({ session, className }: SessionBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full border',
        SESSION_COLORS[session],
        className
      )}
    >
      <span>{SESSION_ICONS[session]}</span>
      <span>{MILKING_SESSION_LABELS[session]}</span>
    </span>
  )
}
