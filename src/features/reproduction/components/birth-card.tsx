/**
 * Reproduction Module - Birth Card
 * 
 * Card component to display birth information
 */

import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import type { Birth } from '../types'
import {
  CalfStatus,
  BIRTH_TYPE_LABELS,
  BIRTH_TYPE_SIMPLE_COLORS,
  CALF_STATUS_LABELS,
  DAM_CONDITION_LABELS,
  DAM_CONDITION_SIMPLE_COLORS,
} from '../types'

interface BirthCardProps {
  birth: Birth
  onEdit?: () => void
  onDelete?: () => void
  className?: string
}

export function BirthCard({
  birth,
  onEdit,
  onDelete,
  className = '',
}: BirthCardProps) {
  const typeLabel = BIRTH_TYPE_LABELS[birth.birthType]
  const typeColor = BIRTH_TYPE_SIMPLE_COLORS[birth.birthType]
  const damConditionLabel = DAM_CONDITION_LABELS[birth.damCondition]
  const damConditionColor = DAM_CONDITION_SIMPLE_COLORS[birth.damCondition]

  const aliveCalves = birth.calves.filter(
    (calf) => calf.status === CalfStatus.ALIVE
  ).length
  const deadCalves = birth.calves.filter(
    (calf) => calf.status === CalfStatus.DEAD
  ).length

  // Color variants
  const typeColorClasses = {
    green: 'bg-green-100 text-green-800',
    amber: 'bg-amber-100 text-amber-800',
    red: 'bg-red-100 text-red-800',
  }

  const conditionColorClasses = {
    green: 'bg-green-100 text-green-800 border-green-300',
    amber: 'bg-amber-100 text-amber-800 border-amber-300',
    red: 'bg-red-100 text-red-800 border-red-300',
  }

  return (
    <div
      className={`
        bg-white rounded-lg border border-gray-200
        p-4 space-y-3 hover:shadow-md transition-shadow
        ${className}
      `}
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            {/* Birth type badge */}
            <span
              className={`
                inline-flex items-center px-2.5 py-0.5
                text-xs font-medium rounded-full
                ${typeColorClasses[typeColor]}
              `}
            >
              {typeLabel}
            </span>

            {/* Dam condition badge */}
            <span
              className={`
                inline-flex items-center px-2.5 py-0.5
                text-xs font-medium rounded-full border
                ${conditionColorClasses[damConditionColor]}
              `}
            >
              Madre: {damConditionLabel}
            </span>

            {/* Date */}
            <span className="text-sm text-gray-600">
              {format(new Date(birth.eventDate), "d 'de' MMMM, yyyy", {
                locale: es,
              })}
            </span>
          </div>

          {/* Calves count */}
          <p className="mt-2 text-sm font-medium text-gray-900">
            {birth.calves.length === 1 ? '1 cría' : `${birth.calves.length} crías`}
            {aliveCalves > 0 && (
              <span className="text-green-600"> • {aliveCalves} viva{aliveCalves !== 1 && 's'}</span>
            )}
            {deadCalves > 0 && (
              <span className="text-red-600"> • {deadCalves} muerta{deadCalves !== 1 && 's'}</span>
            )}
          </p>
        </div>

        {/* Actions */}
        {(onEdit || onDelete) && (
          <div className="flex items-center gap-2 ml-4">
            {onEdit && (
              <button
                onClick={onEdit}
                className="text-gray-400 hover:text-blue-600 transition-colors"
                title="Editar parto"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  />
                </svg>
              </button>
            )}
            {onDelete && (
              <button
                onClick={onDelete}
                className="text-gray-400 hover:text-red-600 transition-colors"
                title="Eliminar parto"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Calves details */}
      <div className="border-t border-gray-100 pt-3">
        <div className="space-y-2">
          {birth.calves.map((calf, index) => (
            <div
              key={calf.animalId || index}
              className="flex items-center justify-between text-sm"
            >
              <div className="flex items-center gap-2">
                <span className="font-medium text-gray-900">
                  Cría {index + 1}:
                </span>
                <span className="text-gray-600">
                  {calf.sex === 'male' ? 'Macho' : 'Hembra'}
                </span>
                <span
                  className={`
                    px-2 py-0.5 text-xs font-medium rounded-full
                    ${
                      calf.status === CalfStatus.ALIVE
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }
                  `}
                >
                  {CALF_STATUS_LABELS[calf.status]}
                </span>
              </div>
              {calf.weight && (
                <span className="text-gray-500">{calf.weight} kg</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Complications */}
      {birth.complications && (
        <div className="border-t border-gray-100 pt-3">
          <p className="text-xs text-red-600 font-medium mb-1">
            Complicaciones
          </p>
          <p className="text-sm text-gray-700">{birth.complications}</p>
        </div>
      )}

      {/* Notes */}
      {birth.notes && (
        <div className="border-t border-gray-100 pt-3">
          <p className="text-xs text-gray-500">Notas</p>
          <p className="text-sm text-gray-700">{birth.notes}</p>
        </div>
      )}
    </div>
  )
}
