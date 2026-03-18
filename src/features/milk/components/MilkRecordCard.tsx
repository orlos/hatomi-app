/**
 * Milk Record Card Component
 * 
 * Card para mostrar un registro individual de ordeño
 */

import { formatDate, formatLiters } from '../utils'
import { SessionBadge } from './SessionBadge'
import { cn } from '@/shared/utils/cn'
import type { MilkRecord } from '../types'
import { MILK_QUALITY_LABELS, ABNORMALITY_LABELS } from '../types'

interface MilkRecordCardProps {
  record: MilkRecord
  animalName?: string
  onEdit?: () => void
  onDelete?: () => void
  className?: string
}

export function MilkRecordCard({
  record,
  animalName,
  onEdit,
  onDelete,
  className,
}: MilkRecordCardProps) {
  const hasIssues = record.quality === 'poor' || (record.abnormalities && record.abnormalities.length > 0)

  return (
    <div
      className={cn(
        'rounded-xl border bg-white p-4 shadow-sm transition-all hover:shadow-md',
        hasIssues ? 'border-red-200 bg-red-50/30' : 'border-gray-200',
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          {/* Header */}
          <div className="flex items-center gap-2 mb-2">
            <SessionBadge session={record.milkingSession} />
            {hasIssues && (
              <span className="text-xs font-medium text-red-600">⚠️ Revisar</span>
            )}
          </div>

          {/* Animal Info */}
          {animalName && (
            <p className="text-sm font-medium text-gray-900 mb-1">{animalName}</p>
          )}

          {/* Liters */}
          <div className="flex items-baseline gap-1 mb-2">
            <span className="text-2xl font-bold text-indigo-600">
              {formatLiters(record.liters)}
            </span>
            <span className="text-sm font-medium text-gray-500">L</span>
          </div>

          {/* Date & Time */}
          <p className="text-xs text-gray-500">
            {formatDate(record.eventDate, 'PP')} • {record.eventTime}
          </p>

          {/* Quality & Abnormalities */}
          {record.quality && (
            <div className="mt-2 flex items-center gap-2">
              <span className="text-xs text-gray-600">
                Calidad: {MILK_QUALITY_LABELS[record.quality]}
              </span>
            </div>
          )}

          {record.abnormalities && record.abnormalities.length > 0 && (
            <div className="mt-1 flex flex-wrap gap-1">
              {record.abnormalities.map((abnormality) => (
                <span
                  key={abnormality}
                  className="inline-flex items-center rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-700"
                >
                  {ABNORMALITY_LABELS[abnormality]}
                </span>
              ))}
            </div>
          )}

          {/* Notes */}
          {record.notes && (
            <p className="mt-2 text-sm text-gray-600 italic">{record.notes}</p>
          )}
        </div>

        {/* Actions */}
        {(onEdit || onDelete) && (
          <div className="ml-4 flex flex-col gap-2">
            {onEdit && (
              <button
                onClick={onEdit}
                className="text-xs text-indigo-600 hover:text-indigo-700 font-medium"
              >
                Editar
              </button>
            )}
            {onDelete && (
              <button
                onClick={onDelete}
                className="text-xs text-red-600 hover:text-red-700 font-medium"
              >
                Eliminar
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
