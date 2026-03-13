/**
 * Reproduction Module - Service Card
 * 
 * Card component to display service information
 */

import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import type { Service } from '../types'
import { 
  ServiceType,
  SERVICE_TYPE_LABELS, 
  SERVICE_TYPE_SIMPLE_COLORS,
  HEAT_DETECTION_METHOD_LABELS 
} from '../types'

interface ServiceCardProps {
  service: Service
  onEdit?: () => void
  onDelete?: () => void
  className?: string
}

export function ServiceCard({
  service,
  onEdit,
  onDelete,
  className = '',
}: ServiceCardProps) {
  const isNatural = service.serviceType === ServiceType.NATURAL
  const typeLabel = SERVICE_TYPE_LABELS[service.serviceType]
  const typeColor = SERVICE_TYPE_SIMPLE_COLORS[service.serviceType]
  const methodLabel = service.heatDetectionMethod 
    ? HEAT_DETECTION_METHOD_LABELS[service.heatDetectionMethod]
    : 'No especificado'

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
            {/* Service type badge */}
            <span
              className={`
                inline-flex items-center px-2.5 py-0.5
                text-xs font-medium rounded-full
                ${
                  typeColor === 'blue'
                    ? 'bg-blue-100 text-blue-800'
                    : 'bg-green-100 text-green-800'
                }
              `}
            >
              {typeLabel}
            </span>

            {/* Date */}
            <span className="text-sm text-gray-600">
              {format(new Date(service.eventDate), "d 'de' MMMM, yyyy", {
                locale: es,
              })}
            </span>
          </div>

          {/* Heat detection */}
          <p className="mt-1 text-sm text-gray-500">
            Detección: {methodLabel}
          </p>
        </div>

        {/* Actions */}
        {(onEdit || onDelete) && (
          <div className="flex items-center gap-2 ml-4">
            {onEdit && (
              <button
                onClick={onEdit}
                className="text-gray-400 hover:text-blue-600 transition-colors"
                title="Editar servicio"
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
                title="Eliminar servicio"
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

      {/* Service details */}
      <div className="border-t border-gray-100 pt-3 space-y-2">
        {isNatural ? (
          <div>
            <p className="text-xs text-gray-500">Toro</p>
            <p className="text-sm font-medium text-gray-900">
              {service.bullId}
            </p>
          </div>
        ) : (
          <div>
            <p className="text-xs text-gray-500">Pajuela / Semen</p>
            <p className="text-sm font-medium text-gray-900">
              {service.semenCode || 'No especificado'}
            </p>
            {service.technicianId && (
              <p className="text-xs text-gray-500 mt-1">
                Técnico: {service.technicianId}
              </p>
            )}
          </div>
        )}

        {service.notes && (
          <div>
            <p className="text-xs text-gray-500">Notas</p>
            <p className="text-sm text-gray-700">{service.notes}</p>
          </div>
        )}
      </div>
    </div>
  )
}
