/**
 * Movements List Page
 * 
 * Página principal del módulo de movimientos
 */

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useMovements, useMovementStats } from '@/features/movements/hooks/use-movements'
import { MovementCard } from '@/features/movements/components/movement-card'
import { MovementFilters, MovementType } from '@/features/movements/types'
import { Search, Plus, Filter, ArrowRight, TrendingUp, MapPin } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'

export default function MovementsPage() {
  const router = useRouter()
  const [filters, setFilters] = useState<MovementFilters>({})
  const [searchQuery, setSearchQuery] = useState('')

  const { data: movements = [], isLoading } = useMovements(filters)
  const { data: stats } = useMovementStats()

  // Filtrar por búsqueda local
  const filteredMovements = movements.filter((movement) => {
    if (!searchQuery) return true
    const query = searchQuery.toLowerCase()
    return (
      movement.notes?.toLowerCase().includes(query) ||
      movement.reason?.toLowerCase().includes(query) ||
      movement.originPastureName?.toLowerCase().includes(query) ||
      movement.destinationPastureName?.toLowerCase().includes(query)
    )
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Movimientos</h1>
              <p className="text-sm text-gray-600 mt-0.5">
                Trazabilidad de ubicaciones
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={() => router.push('/movements/location-status')}
                className="gap-2"
              >
                <MapPin className="w-4 h-4" />
                Estado de Ubicaciones
              </Button>
              <Button
                onClick={() => router.push('/movements/new')}
                className="gap-2"
              >
                <Plus className="w-4 h-4" />
                Nuevo Movimiento
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                  <ArrowRight className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">
                    {stats.totalMovements}
                  </div>
                  <div className="text-sm text-gray-600">Total</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">
                    {stats.movementsToday}
                  </div>
                  <div className="text-sm text-gray-600">Hoy</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                  <span className="text-lg">🐄</span>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">
                    {stats.animalsMoved}
                  </div>
                  <div className="text-sm text-gray-600">Animales</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                  <span className="text-lg">📅</span>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">
                    {stats.movementsThisWeek}
                  </div>
                  <div className="text-sm text-gray-600">Esta semana</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Search & Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar movimientos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            {/* Filter chips */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFilters({})}
                className={`px-4 py-2.5 rounded-lg border font-medium text-sm transition-colors ${
                  !filters.type
                    ? 'bg-green-500 text-white border-green-500'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
                }`}
              >
                Todos
              </button>
              <button
                onClick={() => setFilters({ type: MovementType.PASTURE })}
                className={`px-4 py-2.5 rounded-lg border font-medium text-sm transition-colors ${
                  filters.type === MovementType.PASTURE
                    ? 'bg-green-500 text-white border-green-500'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
                }`}
              >
                🌾 Potreros
              </button>
              <button
                onClick={() => setFilters({ type: MovementType.FARM })}
                className={`px-4 py-2.5 rounded-lg border font-medium text-sm transition-colors ${
                  filters.type === MovementType.FARM
                    ? 'bg-green-500 text-white border-green-500'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
                }`}
              >
                🏡 Fincas
              </button>
              <button
                onClick={() => setFilters({ type: [MovementType.HERD_IN, MovementType.HERD_OUT] })}
                className={`px-4 py-2.5 rounded-lg border font-medium text-sm transition-colors ${
                  Array.isArray(filters.type)
                    ? 'bg-green-500 text-white border-green-500'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
                }`}
              >
                🐮 Hatos
              </button>
            </div>
          </div>
        </div>

        {/* Movements List */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin" />
            <div className="mt-4 text-gray-600">Cargando movimientos...</div>
          </div>
        ) : filteredMovements.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ArrowRight className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No hay movimientos registrados
            </h3>
            <p className="text-gray-600 mb-6">
              {searchQuery
                ? 'No se encontraron movimientos con ese criterio'
                : 'Comienza registrando el primer movimiento'}
            </p>
            {!searchQuery && (
              <Button onClick={() => router.push('/movements/new')}>
                <Plus className="w-4 h-4 mr-2" />
                Registrar Movimiento
              </Button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredMovements.map((movement) => (
              <MovementCard
                key={movement.id}
                movement={movement}
                onClick={() => router.push(`/movements/${movement.id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
