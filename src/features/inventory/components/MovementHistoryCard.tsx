/**
 * Movement History Card Component
 * 
 * Tarjeta para mostrar un movimiento de inventario en el historial
 */

'use client'

import type { InventoryMovement, MovementType } from '../types'
import {
  MOVEMENT_TYPE_LABELS,
  MOVEMENT_SUBTYPE_LABELS,
  formatCost,
  formatDateTime,
  formatRelativeDate,
  getMovementTypeColor,
} from '../utils'

interface MovementHistoryCardProps {
  movement: InventoryMovement
  itemName?: string
  showItem?: boolean
  compact?: boolean
  onClick?: (movement: InventoryMovement) => void
  className?: string
}

export function MovementHistoryCard({
  movement,
  itemName,
  showItem = true,
  compact = false,
  onClick,
  className = '',
}: MovementHistoryCardProps) {
  const typeColor = getMovementTypeColor(movement.type)

  const CardWrapper = onClick ? 'button' : 'div'
  const cardProps = onClick
    ? { onClick: () => onClick(movement), type: 'button' as const }
    : {}

  const getTypeDisplay = (type: MovementType) => {
    const displays = {
      in: { text: 'Entrada', icon: '↗️', color: 'text-green-600 bg-green-50 border-green-200' },
      out: { text: 'Salida', icon: '↘️', color: 'text-red-600 bg-red-50 border-red-200' },
      adjustment: { text: 'Ajuste', icon: '⚖️', color: 'text-blue-600 bg-blue-50 border-blue-200' },
      transfer: { text: 'Transferencia', icon: '↔️', color: 'text-purple-600 bg-purple-50 border-purple-200' },
    }
    return displays[type]
  }

  const display = getTypeDisplay(movement.type)

  return (
    <CardWrapper
      {...cardProps}
      className={`
        w-full text-left
        bg-white rounded-lg border border-gray-200
        hover:border-violet-300 hover:shadow-sm
        transition-all duration-200
        ${compact ? 'p-3' : 'p-4'}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      <div className="flex items-start gap-3">
        {/* Icon & Type */}
        <div className="flex-shrink-0">
          <div className={`
            w-10 h-10 rounded-full flex items-center justify-center text-lg
            ${display.color}
          `}>
            {display.icon}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-start justify-between gap-2 mb-1">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className={`text-sm font-semibold ${typeColor}`}>
                  {MOVEMENT_TYPE_LABELS[movement.type]}
                </span>
                {movement.subtype && (
                  <span className="text-xs text-gray-500">
                    {MOVEMENT_SUBTYPE_LABELS[movement.subtype]}
                  </span>
                )}
              </div>
              {showItem && itemName && (
                <div className="text-sm font-medium text-gray-900 truncate">
                  {itemName}
                </div>
              )}
            </div>

            {/* Quantity */}
            <div className={`text-right flex-shrink-0 ${typeColor}`}>
              <div className="text-lg font-bold">
                {movement.type === 'out' && '−'}
                {movement.type === 'in' && '+'}
                {movement.quantity}
              </div>
              {!compact && movement.unitCost && (
                <div className="text-xs text-gray-500">
                  {formatCost(movement.totalCost || movement.quantity * movement.unitCost)}
                </div>
              )}
            </div>
          </div>

          {/* Reason */}
          {movement.reason && (
            <p className={`text-sm text-gray-600 ${compact ? 'line-clamp-1' : 'line-clamp-2'} mb-2`}>
              {movement.reason}
            </p>
          )}

          {/* Stock Change */}
          {!compact && (
            <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
              <span>Stock:</span>
              <span className="font-mono">{movement.stockBefore.toFixed(2)}</span>
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span className={`font-mono font-semibold ${
                movement.stockAfter > movement.stockBefore
                  ? 'text-green-600'
                  : movement.stockAfter < movement.stockBefore
                  ? 'text-red-600'
                  : 'text-gray-600'
              }`}>
                {movement.stockAfter.toFixed(2)}
              </span>
            </div>
          )}

          {/* Notes */}
          {!compact && movement.notes && (
            <div className="bg-gray-50 border border-gray-200 rounded p-2 text-xs text-gray-600 mb-2">
              <strong>Notas:</strong> {movement.notes}
            </div>
          )}

          {/* Reference */}
          {!compact && movement.referenceType && movement.referenceId && (
            <div className="text-xs text-gray-500 mb-2">
              <span className="font-medium">Referencia:</span>{' '}
              <span className="font-mono">{movement.referenceType} #{movement.referenceId}</span>
            </div>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>
              {compact
                ? formatRelativeDate(movement.createdAt)
                : formatDateTime(movement.date, movement.time)}
            </span>
            {!compact && (
              <span>
                Registrado por {movement.recordedBy}
              </span>
            )}
          </div>
        </div>
      </div>
    </CardWrapper>
  )
}
