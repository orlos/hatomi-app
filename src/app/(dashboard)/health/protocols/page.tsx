/**
 * Protocols Management Page
 * 
 * Gestión de protocolos sanitarios reutilizables
 */

'use client'

import Link from 'next/link'
import { Button } from '@/shared/components/ui/button'
import { useProtocols } from '@/features/health/hooks'
import { HEALTH_CATEGORY_LABELS, type HealthProtocol, type ProtocolEvent } from '@/features/health/types'

export default function ProtocolsPage() {
  const { data: protocols, isLoading } = useProtocols({ isActive: true })

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-gray-600">Cargando protocolos...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <Link href="/health" className="text-gray-400 hover:text-gray-600">
                  <span className="text-2xl">←</span>
                </Link>
                <span className="text-3xl">📋</span>
                Protocolos Sanitarios
              </h1>
              <p className="text-gray-600 mt-1">
                Programas reutilizables para múltiples animales
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {protocols && protocols.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {protocols.map((protocol: HealthProtocol) => (
              <div
                key={protocol.id}
                className="bg-white rounded-lg border p-6 hover:shadow-lg transition-shadow"
              >
                {/* Header */}
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {protocol.name}
                  </h3>
                  {protocol.description && (
                    <p className="text-sm text-gray-600">
                      {protocol.description}
                    </p>
                  )}
                </div>

                {/* Category */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 border border-blue-200">
                    {HEALTH_CATEGORY_LABELS[protocol.category]}
                  </span>
                  {protocol.frequency && (
                    <span className="text-xs text-gray-600">
                      • {protocol.frequency}
                    </span>
                  )}
                </div>

                {/* Events Count */}
                <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">
                      {protocol.events.length}
                    </span>{' '}
                    {protocol.events.length === 1 ? 'evento' : 'eventos'} programados
                  </p>
                  {protocol.events.length > 0 && (
                    <div className="mt-2 space-y-1">
                      {protocol.events.slice(0, 3).map((event: ProtocolEvent, idx: number) => (
                        <p key={idx} className="text-xs text-gray-600">
                          • Día {event.dayOffset}: {event.title}
                        </p>
                      ))}
                      {protocol.events.length > 3 && (
                        <p className="text-xs text-gray-500">
                          + {protocol.events.length - 3} más...
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Target */}
                {(protocol.targetSpecies || protocol.targetAge) && (
                  <div className="mb-4 text-xs text-gray-600">
                    {protocol.targetSpecies && (
                      <p>
                        <span className="font-semibold">Especies:</span>{' '}
                        {protocol.targetSpecies.join(', ')}
                      </p>
                    )}
                    {protocol.targetAge && (
                      <p>
                        <span className="font-semibold">Edad:</span>{' '}
                        {protocol.targetAge.min
                          ? `${protocol.targetAge.min}+ meses`
                          : 'Cualquier edad'}
                      </p>
                    )}
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <Button className="flex-1" size="sm">
                    <span className="mr-2">✅</span>
                    Aplicar
                  </Button>
                  <Button variant="outline" size="sm">
                    Ver Detalle
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <span className="text-6xl block mb-4">📋</span>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              No hay protocolos activos
            </h2>
            <p className="text-gray-600 mb-6">
              Los protocolos te ayudan a aplicar programas sanitarios a múltiples animales
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
