/**
 * Daily Production Card Component
 * 
 * Card para mostrar producción agregada de un día
 */

import { formatDate, formatLiters } from '../utils'
import { cn } from '@/shared/utils/cn'
import type { DailyProduction } from '../types'

interface DailyProductionCardProps {
  production: DailyProduction
  animalName?: string
  average?: number
  onClick?: () => void
  className?: string
}

export function DailyProductionCard({
  production,
  animalName,
  average,
  onClick,
  className,
}: DailyProductionCardProps) {
  const isAboveAverage = average ? production.totalLiters > average : false
  const isBelowAverage = average ? production.totalLiters < average * 0.8 : false
  const hasIssues = production.hasAbnormalities || production.qualityIssue

  return (
    <div
      onClick={onClick}
      className={cn(
        'rounded-xl border bg-white p-4 shadow-sm transition-all',
        onClick && 'cursor-pointer hover:shadow-md hover:border-indigo-300',
        hasIssues && 'border-red-200 bg-red-50/30',
        isBelowAverage && 'border-amber-200 bg-amber-50/30',
        !hasIssues && !isBelowAverage && 'border-gray-200',
        className
      )}
    >
      {/* Date & Animal */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-sm font-medium text-gray-900">
            {formatDate(production.date, 'EEE, MMM d')}
          </p>
          {animalName && (
            <p className="text-xs text-gray-500">{animalName}</p>
          )}
        </div>
        {hasIssues && (
          <span className="text-xs font-medium text-red-600 flex items-center gap-1">
            ⚠️ Problema
          </span>
        )}
      </div>

      {/* Total Production */}
      <div className="flex items-baseline gap-1 mb-3">
        <span className="text-3xl font-bold text-gray-900">
          {formatLiters(production.totalLiters)}
        </span>
        <span className="text-sm font-medium text-gray-500">L</span>
        {average && (
          <span
            className={cn(
              'ml-2 text-xs font-medium',
              isAboveAverage && 'text-green-600',
              isBelowAverage && 'text-red-600',
              !isAboveAverage && !isBelowAverage && 'text-gray-500'
            )}
          >
            {isAboveAverage && '↑'}
            {isBelowAverage && '↓'}
            {Math.abs(((production.totalLiters - average) / average) * 100).toFixed(0)}%
          </span>
        )}
      </div>

      {/* Session Breakdown */}
      <div className="grid grid-cols-3 gap-2 pt-3 border-t border-gray-100">
        <div className="text-center">
          <p className="text-xs text-gray-500 mb-1">☀️ Mañana</p>
          <p className="text-sm font-semibold text-gray-900">
            {formatLiters(production.morningLiters)}L
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-500 mb-1">🌤️ Tarde</p>
          <p className="text-sm font-semibold text-gray-900">
            {formatLiters(production.afternoonLiters)}L
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-500 mb-1">🌙 Noche</p>
          <p className="text-sm font-semibold text-gray-900">
            {formatLiters(production.nightLiters)}L
          </p>
        </div>
      </div>

      {/* Sessions Count */}
      <p className="mt-2 text-xs text-center text-gray-500">
        {production.sessionsCount} {production.sessionsCount === 1 ? 'sesión' : 'sesiones'}
      </p>
    </div>
  )
}
