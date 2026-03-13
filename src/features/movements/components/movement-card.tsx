/**
 * Movement Card Component
 * 
 * Card para mostrar un movimiento en lista
 */

'use client'

import { Movement } from '../../types'
import {
  formatMovementDate,
  formatMovementSummary,
  getMovementTypeColor,
  getMovementStatusColor,
} from '../../utils/movement-helpers'
import { MOVEMENT_TYPE_ICONS } from '../../types'
import { ArrowDown, User } from 'lucide-react'

interface MovementCardProps {
  movement: Movement
  onClick?: () => void
}

export function MovementCard({ movement, onClick }: MovementCardProps) {
  const summary = formatMovementSummary(movement)
  const typeColor = getMovementTypeColor(movement.type)
  const statusColor = getMovementStatusColor(movement.status)

  return (
    <div
      onClick={onClick}
      className={`
        rounded-xl border border-gray-200 bg-white p-4 
        transition-all duration-200
        ${onClick ? 'cursor-pointer hover:shadow-md hover:border-gray-300' : ''}
      `}
    >
      {/* Header: Fecha y Usuario */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-gray-600">
          {formatMovementDate(movement.executedAt)}
        </span>
        <div className="flex items-center gap-1.5 text-sm text-gray-600">
          <User className="w-3.5 h-3.5" />
          <span>{movement.executedByName || 'Usuario'}</span>
        </div>
      </div>

      {/* Divisor */}
      <div className="h-px bg-gray-200 mb-3" />

      {/* Animal(es) */}
      <div className="mb-3">
        <div className="text-base font-medium text-gray-900 mb-1">
          {summary.title}
        </div>
        <div className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-medium ${typeColor}`}>
          <span>{MOVEMENT_TYPE_ICONS[movement.type]}</span>
          <span>{summary.subtitle}</span>
        </div>
      </div>

      {/* Origen → Destino */}
      <div className="space-y-2">
        <div className="flex items-start gap-2">
          <div className="flex-1 text-sm text-gray-700">
            {summary.origin}
          </div>
        </div>

        <div className="flex justify-center">
          <ArrowDown className="w-4 h-4 text-gray-400" />
        </div>

        <div className="flex items-start gap-2">
          <div className="flex-1 text-sm text-gray-700">
            {summary.destination}
          </div>
        </div>
      </div>

      {/* Motivo (opcional) */}
      {movement.reason && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <div className="flex items-start gap-2 text-sm text-gray-600">
            <span>💬</span>
            <span className="line-clamp-1">{movement.reason}</span>
          </div>
        </div>
      )}

      {/* Estado revertido */}
      {movement.status === 'reversed' && (
        <div className={`mt-3 inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-medium ${statusColor}`}>
          <span>↩️</span>
          <span>Revertido</span>
        </div>
      )}
    </div>
  )
}
