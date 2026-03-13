/**
 * Stock Indicator Component
 * 
 * Indicador visual de nivel de stock con barra de progreso
 */

import type { ItemStatus, MeasurementUnit } from '../types'
import { ITEM_STATUS_LABELS, getStockStatusColor, calculateStockPercentage, formatQuantity } from '../utils'

interface StockIndicatorProps {
  currentStock: number
  minStock: number
  maxStock?: number
  unit: MeasurementUnit
  status: ItemStatus
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
  className?: string
}

export function StockIndicator({
  currentStock,
  minStock,
  maxStock,
  unit,
  status,
  size = 'md',
  showLabel = true,
  className = '',
}: StockIndicatorProps) {
  const percentage = calculateStockPercentage(currentStock, minStock, maxStock)
  const colorClass = getStockStatusColor(status)
  const statusLabel = ITEM_STATUS_LABELS[status]

  const heightClasses = {
    sm: 'h-1.5',
    md: 'h-2',
    lg: 'h-3',
  }

  const textSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  }

  return (
    <div className={`space-y-2 ${className}`}>
      {/* Header */}
      {showLabel && (
        <div className="flex items-center justify-between">
          <div className={`flex items-center gap-2 ${textSizes[size]}`}>
            <span className="font-medium text-gray-700">Stock actual:</span>
            <span className={`font-bold ${colorClass}`}>
              {formatQuantity(currentStock, unit)}
            </span>
          </div>
          <span
            className={`
              px-2 py-0.5 rounded-full text-xs font-medium
              ${colorClass.replace('text-', 'bg-').replace('-600', '-100')}
              ${colorClass}
            `}
          >
            {statusLabel}
          </span>
        </div>
      )}

      {/* Progress Bar */}
      <div className="relative">
        <div className={`w-full bg-gray-200 rounded-full overflow-hidden ${heightClasses[size]}`}>
          <div
            className={`h-full transition-all duration-500 ${
              status === 'out_of_stock'
                ? 'bg-red-500'
                : status === 'low_stock'
                ? 'bg-yellow-500'
                : 'bg-green-500'
            }`}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>

        {/* Min/Max markers */}
        {maxStock && (
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
            {/* Min marker */}
            <div
              className="absolute h-full w-0.5 bg-gray-400"
              style={{ left: `${(minStock / maxStock) * 100}%` }}
            />
          </div>
        )}
      </div>

      {/* Min/Max labels */}
      {showLabel && maxStock && (
        <div className={`flex justify-between ${textSizes[size]} text-gray-500`}>
          <span>Min: {formatQuantity(minStock, unit)}</span>
          {maxStock && <span>Max: {formatQuantity(maxStock, unit)}</span>}
        </div>
      )}
    </div>
  )
}
