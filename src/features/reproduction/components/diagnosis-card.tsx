/**
 * Reproduction Module - Diagnosis Card
 * 
 * Card component to display diagnosis information
 */

import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import type { Diagnosis } from '../types'
import { 
  DiagnosisResult,
  DIAGNOSIS_RESULT_LABELS,
  DIAGNOSIS_RESULT_SIMPLE_COLORS,
  DIAGNOSIS_METHOD_LABELS 
} from '../types'

interface DiagnosisCardProps {
  diagnosis: Diagnosis
  onEdit?: () => void
  onDelete?: () => void
  showService?: boolean
  className?: string
}

export function DiagnosisCard({
  diagnosis,
  onEdit,
  onDelete,
  showService = false,
  className = '',
}: DiagnosisCardProps) {
  const resultLabel = DIAGNOSIS_RESULT_LABELS[diagnosis.result]
  const resultColor = DIAGNOSIS_RESULT_SIMPLE_COLORS[diagnosis.result]
  const methodLabel = DIAGNOSIS_METHOD_LABELS[diagnosis.method]
  const isPregnant = diagnosis.result === DiagnosisResult.PREGNANT

  // Color variants for result badge
  const colorClasses = {
    green: 'bg-green-100 text-green-800 border-green-300',
    red: 'bg-red-100 text-red-800 border-red-300',
    amber: 'bg-amber-100 text-amber-800 border-amber-300',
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
          <div className="flex items-center gap-2">
            {/* Result badge */}
            <span
              className={`
                inline-flex items-center px-2.5 py-0.5
                text-xs font-medium rounded-full border
                ${colorClasses[resultColor]}
              `}
            >
              {resultLabel}
            </span>

            {/* Date */}
            <span className="text-sm text-gray-600">
              {format(new Date(diagnosis.eventDate), "d 'de' MMMM, yyyy", {
                locale: es,
              })}
            </span>
          </div>

          {/* Method */}
          <p className="mt-1 text-sm text-gray-500">Método: {methodLabel}</p>
        </div>

        {/* Actions */}
        {(onEdit || onDelete) && (
          <div className="flex items-center gap-2 ml-4">
            {onEdit && (
              <button
                onClick={onEdit}
                className="text-gray-400 hover:text-blue-600 transition-colors"
                title="Editar diagnóstico"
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
                title="Eliminar diagnóstico"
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

      {/* Diagnosis details */}
      <div className="border-t border-gray-100 pt-3 space-y-2">
        {isPregnant && diagnosis.expectedBirthDate && (
          <div>
            <p className="text-xs text-gray-500">Fecha Probable de Parto (FPP)</p>
            <p className="text-sm font-medium text-gray-900">
              {format(new Date(diagnosis.expectedBirthDate), "d 'de' MMMM, yyyy", {
                locale: es,
              })}
            </p>
            {diagnosis.gestationDays && (
              <p className="text-xs text-gray-500 mt-1">
                Gestación: {diagnosis.gestationDays} días
              </p>
            )}
          </div>
        )}

        {showService && (
          <div>
            <p className="text-xs text-gray-500">Servicio</p>
            <p className="text-sm text-gray-700">{diagnosis.serviceId}</p>
          </div>
        )}

        {diagnosis.notes && (
          <div>
            <p className="text-xs text-gray-500">Observaciones</p>
            <p className="text-sm text-gray-700">{diagnosis.notes}</p>
          </div>
        )}
      </div>
    </div>
  )
}
