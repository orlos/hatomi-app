/**
 * Health History Page
 * 
 * Historial completo de eventos de salud con filtros y búsqueda
 */

'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'
import { useHealthEvents } from '@/features/health/hooks'
import { HealthEventCard } from '@/features/health/components'
import { HealthEventType, HealthCategory, type HealthEvent } from '@/features/health/types'

export default function HealthHistoryPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState<HealthEventType | undefined>()
  const [categoryFilter, setCategoryFilter] = useState<HealthCategory | undefined>()

  // Fetch events with filters
  const { data: events, isLoading } = useHealthEvents({
    search: searchQuery,
    type: typeFilter,
    category: categoryFilter,
  })

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-gray-600">Cargando historial...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <Link href="/health" className="text-gray-400 hover:text-gray-600">
                  <span className="text-2xl">←</span>
                </Link>
                <span className="text-3xl">📊</span>
                Historial de Salud
              </h1>
              <p className="text-gray-600 mt-1">
                {events?.length || 0} eventos registrados
              </p>
            </div>

            <Link href="/health/events/new">
              <Button>
                <span className="mr-2">➕</span>
                Nuevo Evento
              </Button>
            </Link>
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <Input
                type="search"
                placeholder="Buscar por título, diagnóstico, producto..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>

            {/* Type Filter */}
            <select
              value={typeFilter || ''}
              onChange={(e) =>
                setTypeFilter(
                  e.target.value ? (e.target.value as HealthEventType) : undefined
                )
              }
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">Todos los tipos</option>
              <option value={HealthEventType.VACCINATION}>💉 Vacunación</option>
              <option value={HealthEventType.DEWORMING}>🪱 Desparasitación</option>
              <option value={HealthEventType.TREATMENT}>💊 Tratamiento</option>
              <option value={HealthEventType.DIAGNOSIS}>🩺 Diagnóstico</option>
              <option value={HealthEventType.OTHER}>📋 Otros</option>
            </select>

            {/* Category Filter */}
            <select
              value={categoryFilter || ''}
              onChange={(e) =>
                setCategoryFilter(
                  e.target.value ? (e.target.value as HealthCategory) : undefined
                )
              }
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">Todas las categorías</option>
              <option value={HealthCategory.PREVENTIVE}>Preventivo</option>
              <option value={HealthCategory.CURATIVE}>Curativo</option>
              <option value={HealthCategory.DIAGNOSTIC}>Diagnóstico</option>
            </select>

            {/* Clear Filters */}
            {(searchQuery || typeFilter || categoryFilter) && (
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery('')
                  setTypeFilter(undefined)
                  setCategoryFilter(undefined)
                }}
              >
                Limpiar Filtros
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {events && events.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event: HealthEvent) => (
              <HealthEventCard key={event.id} event={event} showAnimal={true} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <span className="text-6xl block mb-4">🔍</span>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              No se encontraron eventos
            </h2>
            <p className="text-gray-600 mb-6">
              {searchQuery || typeFilter || categoryFilter
                ? 'Intenta ajustar los filtros de búsqueda'
                : 'Comienza registrando el primer evento de salud'}
            </p>
            <Link href="/health/events/new">
              <Button>
                <span className="mr-2">➕</span>
                Nuevo Evento
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
