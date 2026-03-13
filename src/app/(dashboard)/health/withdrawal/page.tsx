/**
 * Animals in Withdrawal Page
 * 
 * Lista de animales actualmente en período de retiro
 */

'use client'

import Link from 'next/link'
import { useHealthEvents } from '@/features/health/hooks'
import { WithdrawalBadge } from '@/features/health/components'
import { isInWithdrawal, getWithdrawalDaysRemaining } from '@/features/health/utils/health-helpers'
import type { HealthEvent } from '@/features/health/types'

export default function WithdrawalPage() {
  const { data: events, isLoading } = useHealthEvents({})

  // Filter events with active withdrawal periods
  const eventsWithWithdrawal = events?.filter(
    (event: HealthEvent) => event.withdrawalEndDate && isInWithdrawal(event.withdrawalEndDate)
  )

  // Group by animal
  const animalMap = new Map()
  eventsWithWithdrawal?.forEach((event: HealthEvent) => {
    if (!animalMap.has(event.animalId)) {
      animalMap.set(event.animalId, {
        animalId: event.animalId,
        animalIdentifier: event.animalIdentifier,
        animalName: event.animalName,
        events: [],
      })
    }
    animalMap.get(event.animalId).events.push(event)
  })

  const animalsInWithdrawal = Array.from(animalMap.values())
    .map((animal) => {
      // Find the event with longest remaining withdrawal period
      const longestEvent = animal.events.reduce((longest: any, current: any) => {
        if (!longest) return current
        const longestDays = getWithdrawalDaysRemaining(longest.withdrawalEndDate!)
        const currentDays = getWithdrawalDaysRemaining(current.withdrawalEndDate!)
        return currentDays > longestDays ? current : longest
      }, null)

      return {
        ...animal,
        longestWithdrawalEvent: longestEvent,
        daysRemaining: longestEvent
          ? getWithdrawalDaysRemaining(longestEvent.withdrawalEndDate!)
          : 0,
      }
    })
    .sort((a, b) => a.daysRemaining - b.daysRemaining) // Sort by urgency

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-gray-600">Cargando animales en retiro...</p>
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
                <span className="text-3xl">🛑</span>
                Animales en Retiro
              </h1>
              <p className="text-gray-600 mt-1">
                {animalsInWithdrawal.length} {animalsInWithdrawal.length === 1 ? 'animal' : 'animales'} actualmente en período de retiro
              </p>
            </div>
          </div>

          {/* Warning Message */}
          {animalsInWithdrawal.length > 0 && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-800">
                <span className="font-semibold">⚠️ Importante:</span> Estos animales NO pueden ser vendidos ni su leche/carne comercializada hasta que finalice el período de retiro.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {animalsInWithdrawal.length > 0 ? (
          <div className="space-y-4">
            {animalsInWithdrawal.map((animal) => (
              <div
                key={animal.animalId}
                className="bg-white rounded-lg border shadow-sm p-6"
              >
                {/* Animal Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900">
                      {animal.animalIdentifier}
                      {animal.animalName && ` - ${animal.animalName}`}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {animal.events.length}{' '}
                      {animal.events.length === 1
                        ? 'tratamiento activo'
                        : 'tratamientos activos'}
                    </p>
                  </div>

                  {/* Withdrawal Badge */}
                  {animal.longestWithdrawalEvent && (
                    <WithdrawalBadge
                      withdrawalEndDate={
                        animal.longestWithdrawalEvent.withdrawalEndDate!
                      }
                      eventDate={animal.longestWithdrawalEvent.eventDate}
                      variant="detailed"
                    />
                  )}
                </div>

                {/* Events List */}
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-gray-700">
                    Tratamientos aplicados:
                  </h4>
                  {animal.events.map((event: any) => (
                    <div
                      key={event.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          {event.title}
                        </p>
                        {event.productName && (
                          <p className="text-xs text-gray-600 mt-1">
                            {event.productName}
                            {event.dosage && ` - ${event.dosage}`}
                          </p>
                        )}
                        <p className="text-xs text-gray-500 mt-1">
                          Aplicado: {new Date(event.eventDate).toLocaleDateString('es-ES')}
                        </p>
                      </div>

                      <WithdrawalBadge
                        withdrawalEndDate={event.withdrawalEndDate!}
                        eventDate={event.eventDate}
                        variant="compact"
                      />
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-4 pt-4 border-t flex items-center gap-3">
                  <Link
                    href={`/animals/${animal.animalId}`}
                    className="text-sm text-primary hover:underline"
                  >
                    Ver Ficha Completa →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <span className="text-6xl block mb-4">✅</span>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              No hay animales en retiro
            </h2>
            <p className="text-gray-600 mb-6">
              Todos los animales están disponibles para comercialización
            </p>
            <Link href="/health">
              <button className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                Volver al Dashboard
              </button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
