/**
 * Capacity Badge Component
 * 
 * Badge que muestra capacidad de potrero con indicador visual
 */

'use client'

import {
  calculateCapacityLevel,
  getCapacityEmoji,
  formatCapacity,
} from '../../utils/movement-helpers'
import { CAPACITY_LEVEL_COLORS } from '../../types'

interface CapacityBadgeProps {
  currentLoad: number
  capacity: number
  size?: 'sm' | 'md' | 'lg'
  showPercentage?: boolean
  showBar?: boolean
}

export function CapacityBadge({
  currentLoad,
  capacity,
  size = 'md',
  showPercentage = true,
  showBar = false,
}: CapacityBadgeProps) {
  const level = calculateCapacityLevel(currentLoad, capacity)
  const emoji = getCapacityEmoji(level)
  const percentage = Math.round((currentLoad / capacity) * 100)
  const colorClass = CAPACITY_LEVEL_COLORS[level]

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-1',
    lg: 'text-base px-3 py-1.5',
  }

  return (
    <div className="space-y-1">
      <div className={`inline-flex items-center gap-1.5 rounded-md font-medium ${colorClass} ${sizeClasses[size]}`}>
        <span>{emoji}</span>
        <span>
          {currentLoad}/{capacity}
          {showPercentage && ` • ${percentage}%`}
        </span>
      </div>

      {showBar && (
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${
              level === 'ok'
                ? 'bg-green-500'
                : level === 'warning'
                ? 'bg-amber-500'
                : 'bg-red-500'
            }`}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>
      )}
    </div>
  )
}
