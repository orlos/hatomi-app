/**
 * Health Event Card Component
 * 
 * Tarjeta compacta que muestra información de un evento de salud
 */

'use client'

import Link from 'next/link'
import { cn } from '@/shared/utils/cn'
import type { HealthEvent } from '../types'
import {
  formatHealthEventDate,
  getHealthEventTypeIcon,
  getHealthEventTypeColor,
  getSeverityIcon,
  formatCost,
  isInWithdrawal,
} from '../utils/health-helpers'
import { WithdrawalBadge } from './withdrawal-badge'

interface HealthEventCardProps {
  event: HealthEvent
  showAnimal?: boolean
  onClick?: (event: HealthEvent) => void
  className?: string
}

export function HealthEventCard({
  event,
  showAnimal = true,
  onClick,
  className,
}: HealthEventCardProps) {
  const typeColor = getHealthEventTypeColor(event.type)
  const typeIcon = getHealthEventTypeIcon(event.type)
  const severityIcon = event.severity ? getSeverityIcon(event.severity) : null
  const inWithdrawal =
    event.withdrawalEndDate && isInWithdrawal(event.withdrawalEndDate)

  const content = (
    <div
      className={cn(
        'group relative rounded-lg border bg-white p-4 transition-all',
        'hover:shadow-md hover:border-primary/50',
        onClick && 'cursor-pointer',
        typeColor,
        className
      )}
      onClick={() => onClick?.(event)}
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

        <div className="flex flex-col items-end gap-1 flex-shrink-0">
          <span className="text-xs text-gray-500">
            {formatHealthEventDate(event.eventDate)}
          </span>
          {severityIcon && (
            <span className="text-sm" title="Severidad">
              {severityIcon}
            </span>
          )}
        </div>
      </div>

      {/* Product Info */}
      {event.productName && (
        <div className="mb-3">
          <p className="text-sm text-gray-700 font-medium">
            {event.productName}
          </p>
          {event.dosage && (
            <p className="text-xs text-gray-600 mt-0.5">
              Dosis: {event.dosage}
            </p>
          )}
        </div>
      )}

      {/* Diagnosis */}
      {event.diagnosis && (
        <div className="mb-3">
          <p className="text-xs text-gray-600">Diagnóstico:</p>
          <p className="text-sm text-gray-800">{event.diagnosis}</p>
        </div>
      )}

      {/* Description */}
      {event.description && !event.diagnosis && (
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {event.description}
        </p>
      )}

      {/* Withdrawal Badge */}
      {inWithdrawal && event.withdrawalEndDate && (
        <div className="mb-3">
          <WithdrawalBadge
            withdrawalEndDate={event.withdrawalEndDate}
            eventDate={event.eventDate}
            variant="compact"
          />
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between gap-4 pt-3 border-t">
        <div className="flex flex-col min-w-0 flex-1">
          <p className="text-xs text-gray-600">Aplicado por:</p>
          <p className="text-xs text-gray-800 font-medium truncate">
            {event.appliedByName}
          </p>
        </div>

        {event.cost && (
          <div className="text-right flex-shrink-0">
            <p className="text-xs text-gray-600">Costo:</p>
            <p className="text-sm text-gray-900 font-semibold">
              {formatCost(event.cost, event.currency || 'COP')}
            </p>
          </div>
        )}
      </div>

      {/* Follow-up indicator */}
      {event.followUpRequired && !event.followUpDate && (
        <div className="absolute top-2 right-2">
          <span
            className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-yellow-100 text-yellow-700 text-xs font-bold"
            title="Requiere seguimiento"
          >
            !
          </span>
        </div>
      )}
    </div>
  )

  // If onClick is provided, don't wrap in Link
  if (onClick) {
    return content
  }

  // Otherwise, make it a link
  return (
    <Link href={`/health/events/${event.id}`} className="block">
      {content}
    </Link>
  )
}
