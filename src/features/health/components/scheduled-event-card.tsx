/**
 * Scheduled Event Card Component
 * 
 * Tarjeta para eventos programados en el calendario
 */

'use client'

import { cn } from '@/shared/utils/cn'
import type { ScheduledEvent } from '../types'
import { ScheduledEventStatus } from '../types'
import {
  formatScheduledDate,
  getHealthEventTypeIcon,
  getHealthEventTypeColor,
} from '../utils/health-helpers'
import { Button } from '@/shared/components/ui/button'

interface ScheduledEventCardProps {
  event: ScheduledEvent
  showAnimal?: boolean
  onComplete?: (event: ScheduledEvent) => void
  onReschedule?: (event: ScheduledEvent) => void
  onCancel?: (event: ScheduledEvent) => void
  className?: string
}

export function ScheduledEventCard({
  event,
  showAnimal = true,
  onComplete,
  onReschedule,
  onCancel,
  className,
}: ScheduledEventCardProps) {
  const typeColor = getHealthEventTypeColor(event.type)
  const typeIcon = getHealthEventTypeIcon(event.type)
  const isOverdue = event.status === ScheduledEventStatus.OVERDUE
  const isPending = event.status === ScheduledEventStatus.PENDING
  const isCompleted = event.status === ScheduledEventStatus.COMPLETED
  const isCancelled = event.status === ScheduledEventStatus.CANCELLED

  const getStatusColor = () => {
    if (isOverdue) return 'border-red-300 bg-red-50'
    if (isCompleted) return 'border-green-300 bg-green-50'
    if (isCancelled) return 'border-gray-300 bg-gray-50'
    return 'border-blue-300 bg-blue-50'
  }

  const getStatusBadge = () => {
    if (isOverdue) {
      return (
        <span className="px-2 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700 border border-red-200">
          🔴 Vencido
        </span>
      )
    }
    if (isCompleted) {
      return (
        <span className="px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700 border border-green-200">
          ✅ Completado
        </span>
      )
    }
    if (isCancelled) {
      return (
        <span className="px-2 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700 border border-gray-200">
          ❌ Cancelado
        </span>
      )
    }
    return (
      <span className="px-2 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 border border-blue-200">
        📅 Pendiente
      </span>
    )
  }

  return (
    <div
      className={cn(
        'rounded-lg border-2 p-4 transition-all',
        getStatusColor(),
        typeColor,
        className
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-start gap-2 flex-1 min-w-0">
          <span className="text-2xl flex-shrink-0">{typeIcon}</span>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm text-gray-900 truncate">
              {event.title}
            </h3>
            {showAnimal && (
              <p className="text-xs text-gray-600 mt-0.5">
                {event.animalIdentifier}
                {event.animalName && ` - ${event.animalName}`}
              </p>
            )}
          </div>
        </div>

        {getStatusBadge()}
      </div>

      {/* Date */}
      <div className="mb-3">
        <p className="text-xs text-gray-600">Fecha programada:</p>
        <p
          className={cn(
            'text-sm font-semibold',
            isOverdue && 'text-red-700',
            isPending && 'text-blue-700',
            isCompleted && 'text-green-700'
          )}
        >
          {formatScheduledDate(event.scheduledDate)}
        </p>
      </div>

      {/* Product Info */}
      {event.productName && (
        <div className="mb-3">
          <p className="text-sm text-gray-700">{event.productName}</p>
        </div>
      )}

      {/* Description */}
      {event.description && (
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {event.description}
        </p>
      )}

      {/* Actions */}
      {(isPending || isOverdue) && (
        <div className="flex items-center gap-2 pt-3 border-t">
          {onComplete && (
            <Button
              size="sm"
              variant={isOverdue ? 'destructive' : 'default'}
              onClick={() => onComplete(event)}
              className="flex-1"
            >
              {isOverdue ? 'Completar Ahora' : 'Completar'}
            </Button>
          )}

          {onReschedule && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => onReschedule(event)}
            >
              Reprogramar
            </Button>
          )}

          {onCancel && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onCancel(event)}
            >
              Cancelar
            </Button>
          )}
        </div>
      )}

      {/* Completed info */}
      {isCompleted && event.completedAt && (
        <div className="pt-3 border-t">
        <p className="text-xs text-gray-600">
            Completado el {formatScheduledDate(event.completedAt)}
          </p>
        </div>
      )}

      {/* Cancelled info */}
      {isCancelled && event.notes && (
        <div className="pt-3 border-t">
          <p className="text-xs text-gray-600">Motivo: {event.notes}</p>
        </div>
      )}
    </div>
  )
}
