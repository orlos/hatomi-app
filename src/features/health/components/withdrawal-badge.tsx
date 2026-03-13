/**
 * Withdrawal Badge Component
 * 
 * Badge visual para período de retiro (crítico para compliance)
 */

import { cn } from '@/shared/utils/cn'
import {
  getWithdrawalDaysRemaining,
  getWithdrawalPercentComplete,
  formatFullDate,
} from '../utils/health-helpers'

interface WithdrawalBadgeProps {
  withdrawalEndDate: string
  eventDate?: string
  variant?: 'default' | 'compact' | 'detailed'
  className?: string
}

export function WithdrawalBadge({
  withdrawalEndDate,
  eventDate,
  variant = 'default',
  className,
}: WithdrawalBadgeProps) {
  const daysRemaining = getWithdrawalDaysRemaining(withdrawalEndDate)
  const percentComplete = eventDate
    ? getWithdrawalPercentComplete(eventDate, withdrawalEndDate)
    : 0

  // If withdrawal period ended
  if (daysRemaining <= 0) {
    return null
  }

  // Color based on urgency
  const getUrgencyColor = () => {
    if (daysRemaining <= 3) return 'bg-red-100 text-red-800 border-red-200'
    if (daysRemaining <= 7) return 'bg-amber-100 text-amber-800 border-amber-200'
    return 'bg-orange-100 text-orange-800 border-orange-200'
  }

  // Compact variant (just icon + days)
  if (variant === 'compact') {
    return (
      <span
        className={cn(
          'inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border',
          getUrgencyColor(),
          className
        )}
      >
        <span className="text-sm">🛑</span>
        <span>{daysRemaining}d</span>
      </span>
    )
  }

  // Detailed variant (with progress bar)
  if (variant === 'detailed') {
    return (
      <div
        className={cn(
          'rounded-lg border p-3 space-y-2',
          getUrgencyColor(),
          className
        )}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg">🛑</span>
            <div>
              <p className="text-sm font-semibold">
                En Período de Retiro
              </p>
              <p className="text-xs opacity-80">
                {daysRemaining} {daysRemaining === 1 ? 'día' : 'días'}{' '}
                restantes
              </p>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="space-y-1">
          <div className="h-2 bg-white/50 rounded-full overflow-hidden">
            <div
              className="h-full bg-current transition-all duration-300"
              style={{ width: `${percentComplete}%` }}
            />
          </div>
          <p className="text-xs text-right opacity-80">
            Hasta: {formatFullDate(withdrawalEndDate)}
          </p>
        </div>
      </div>
    )
  }

  // Default variant
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium border',
        getUrgencyColor(),
        className
      )}
    >
      <span className="text-base">🛑</span>
      <span>
        En Retiro: {daysRemaining} {daysRemaining === 1 ? 'día' : 'días'}
      </span>
    </span>
  )
}
