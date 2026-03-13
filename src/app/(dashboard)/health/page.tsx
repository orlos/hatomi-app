/**
 * Health Dashboard Page
 * 
 * Dashboard principal del módulo de salud
 */

'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/shared/components/ui/button'
import {
  useHealthStatistics,
  useHealthEvents,
  useUpcomingEvents,
  useOverdueEvents,
} from '@/features/health/hooks'
import {
  HealthStatisticsPanel,
  HealthEventCard,
  ScheduledEventCard,
} from '@/features/health/components'
import type { HealthEvent, ScheduledEvent } from '@/features/health/types'

export default function HealthDashboard() {
  const [recentEventsLimit] = useState(5)

  // Fetch data
  const { data: statistics, isLoading: statsLoading } = useHealthStatistics()
  const { data: recentEvents, isLoading: eventsLoading } = useHealthEvents({})
  const { data: upcomingEvents, isLoading: upcomingLoading } =
    useUpcomingEvents(7)
  const { data: overdueEvents, isLoading: overdueLoading } = useOverdueEvents()

  const isLoading =
    statsLoading || eventsLoading || upcomingLoading || overdueLoading

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-gray-600">Cargando módulo de salud...</p>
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
                <span className="text-4xl">💉</span>
                Sanidad
              </h1>
              <p className="text-gray-600 mt-1">
                Gestión integral de salud animal
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link href="/health/calendar">
                <Button variant="outline">
                  <span className="mr-2">📅</span>
                  Calendario
                </Button>
              </Link>
              <Link href="/health/protocols">
                <Button variant="outline">
                  <span className="mr-2">📋</span>
                  Protocolos
                </Button>
              </Link>
              <Link href="/health/products">
                <Button variant="outline">
                  <span className="mr-2">💊</span>
                  Productos
                </Button>
              </Link>
              <Link href="/health/events/new">
                <Button>
                  <span className="mr-2">➕</span>
                  Nuevo Evento
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Statistics */}
        {statistics && (
          <section>
            <HealthStatisticsPanel statistics={statistics} />
          </section>
        )}

        {/* Urgent Alerts */}
        {overdueEvents && overdueEvents.length > 0 && (
          <section className="bg-red-50 border-2 border-red-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl">⚠️</span>
                <div>
                  <h2 className="text-xl font-bold text-red-900">
                    Eventos Vencidos
                  </h2>
                  <p className="text-sm text-red-700">
                    {overdueEvents.length}{' '}
                    {overdueEvents.length === 1
                      ? 'evento requiere'
                      : 'eventos requieren'}{' '}
                    atención inmediata
                  </p>
                </div>
              </div>
              <Link href="/health/calendar?filter=overdue">
                <Button variant="destructive">Ver Todos</Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {overdueEvents.slice(0, 3).map((event: ScheduledEvent) => (
                <ScheduledEventCard
                  key={event.id}
                  event={event}
                  showAnimal={true}
                />
              ))}
            </div>
          </section>
        )}

        {/* Upcoming Events */}
        {upcomingEvents && upcomingEvents.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl">⏰</span>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    Próximos 7 Días
                  </h2>
                  <p className="text-sm text-gray-600">
                    {upcomingEvents.length} eventos programados
                  </p>
                </div>
              </div>
              <Link href="/health/calendar">
                <Button variant="outline">Ver Calendario</Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {upcomingEvents.slice(0, 6).map((event: ScheduledEvent) => (
                <ScheduledEventCard
                  key={event.id}
                  event={event}
                  showAnimal={true}
                />
              ))}
            </div>
          </section>
        )}

        {/* Recent Events */}
        {recentEvents && recentEvents.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl">📊</span>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    Eventos Recientes
                  </h2>
                  <p className="text-sm text-gray-600">
                    Últimas intervenciones registradas
                  </p>
                </div>
              </div>
              <Link href="/health/history">
                <Button variant="outline">Ver Historial</Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {recentEvents.slice(0, recentEventsLimit).map((event: HealthEvent) => (
                <HealthEventCard
                  key={event.id}
                  event={event}
                  showAnimal={true}
                />
              ))}
            </div>
          </section>
        )}

        {/* Empty State */}
        {recentEvents &&
          recentEvents.length === 0 &&
          (!upcomingEvents || upcomingEvents.length === 0) && (
            <section className="text-center py-16">
              <div className="max-w-md mx-auto">
                <span className="text-6xl block mb-4">🏥</span>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Sin Eventos Recientes
                </h2>
                <p className="text-gray-600 mb-6">
                  Comienza registrando el primer evento de salud o programa
                  una intervención preventiva
                </p>
                <div className="flex items-center justify-center gap-3">
                  <Link href="/health/events/new">
                    <Button>
                      <span className="mr-2">➕</span>
                      Nuevo Evento
                    </Button>
                  </Link>
                  <Link href="/health/protocols">
                    <Button variant="outline">
                      <span className="mr-2">📋</span>
                      Ver Protocolos
                    </Button>
                  </Link>
                </div>
              </div>
            </section>
          )}
      </div>
    </div>
  )
}
