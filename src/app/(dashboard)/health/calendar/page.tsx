/**
 * Health Calendar Page
 * 
 * Vista de calendario con eventos programados
 */

'use client'

import Link from 'next/link'
import { Button } from '@/shared/components/ui/button'
import {
  useScheduledEvents,
  useUpcomingEvents,
  useOverdueEvents,
} from '@/features/health/hooks'
import { ScheduledEventCard } from '@/features/health/components'
import type { ScheduledEvent } from '@/features/health/types'

export default function HealthCalendarPage() {
  const { data: allEvents, isLoading: allLoading } = useScheduledEvents()
  const { data: upcomingEvents, isLoading: upcomingLoading } = useUpcomingEvents(30)
  const { data: overdueEvents, isLoading: overdueLoading } = useOverdueEvents()

  const isLoading = allLoading || upcomingLoading || overdueLoading

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-gray-600">Cargando calendario...</p>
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
                <span className="text-3xl">📅</span>
                Calendario Sanitario
              </h1>
              <p className="text-gray-600 mt-1">
                Eventos programados y próximos
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link href="/health/protocols">
                <Button variant="outline">
                  <span className="mr-2">📋</span>
                  Aplicar Protocolo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Overdue Events - Critical */}
        {overdueEvents && overdueEvents.length > 0 && (
          <section className="bg-red-50 border-2 border-red-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <span className="text-4xl">⚠️</span>
                <div>
                  <h2 className="text-2xl font-bold text-red-900">
                    Eventos Vencidos
                  </h2>
                  <p className="text-sm text-red-700">
                    {overdueEvents.length} eventos requieren atención inmediata
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {overdueEvents.map((event: ScheduledEvent) => (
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
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <span className="text-4xl">⏰</span>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Próximos 30 Días
                  </h2>
                  <p className="text-sm text-gray-600">
                    {upcomingEvents.length} eventos programados
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {upcomingEvents.map((event: ScheduledEvent) => (
                <ScheduledEventCard
                  key={event.id}
                  event={event}
                  showAnimal={true}
                />
              ))}
            </div>
          </section>
        )}

        {/* All Events */}
        {allEvents && allEvents.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <span className="text-4xl">📆</span>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Todos los Eventos
                  </h2>
                  <p className="text-sm text-gray-600">
                    {allEvents.length} eventos en total
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {allEvents
                .filter(
                  (event: ScheduledEvent) =>
                    !overdueEvents?.some((oe: ScheduledEvent) => oe.id === event.id) &&
                    !upcomingEvents?.some((ue: ScheduledEvent) => ue.id === event.id)
                )
                .map((event: ScheduledEvent) => (
                  <ScheduledEventCard
                    key={event.id}
                    event={event}
                    showAnimal={true}
                  />
                ))}
            </div>
          </section>
        )}

        {/* Empty State */}
        {(!allEvents || allEvents.length === 0) &&
          (!upcomingEvents || upcomingEvents.length === 0) &&
          (!overdueEvents || overdueEvents.length === 0) && (
            <div className="text-center py-16">
              <span className="text-6xl block mb-4">📅</span>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Sin Eventos Programados
              </h2>
              <p className="text-gray-600 mb-6">
                Programa eventos futuros o aplica un protocolo preventivo
              </p>
              <div className="flex items-center justify-center gap-3">
                <Link href="/health/protocols">
                  <Button>
                    <span className="mr-2">📋</span>
                    Aplicar Protocolo
                  </Button>
                </Link>
              </div>
            </div>
          )}
      </div>
    </div>
  )
}
