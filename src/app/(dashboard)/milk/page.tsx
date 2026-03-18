/**
 * Milk Module - Main Dashboard Page
 * 
 * Dashboard principal con registro rápido, estadísticas y alertas
 */

'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import { useProductionStatistics, useProductionTrend, useActiveAlerts, useMilkingAnimals } from '@/features/milk/hooks'
import {
  StatCard,
  QuickRecordForm,
  AlertBadge,
  ProductionChart,
  AnimalMilkCard,
} from '@/features/milk/components'
import { formatLiters, formatCurrency, formatPercentage } from '@/features/milk/utils'
import { Skeleton } from '@/shared/components/ui/skeleton'

export default function MilkDashboardPage() {
  // Mock data - TODO: Replace with real animals
  const mockAnimals = useMemo(() => [
    { id: 'animal-001', identifier: 'V-001', name: 'Margarita' },
    { id: 'animal-002', identifier: 'V-002', name: 'Luna' },
    { id: 'animal-003', identifier: 'V-003', name: 'Rosa' },
    { id: 'animal-004', identifier: 'V-004', name: 'Estrella' },
  ], [])

  // Queries
  const { data: stats, isLoading: statsLoading } = useProductionStatistics()
  const { data: trend, isLoading: trendLoading } = useProductionTrend(30)
  const { data: alerts, isLoading: alertsLoading } = useActiveAlerts()
  const { data: animals, isLoading: animalsLoading } = useMilkingAnimals()

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFFBF5] to-white">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl">🥛</span>
            <h1 className="text-3xl font-bold text-gray-900">Producción de Leche</h1>
          </div>
          <p className="text-gray-600">
            Gestiona el ordeño y monitorea la producción en tiempo real
          </p>
        </div>

        {/* Quick Record Form */}
        <div className="mb-8">
          <QuickRecordForm animals={mockAnimals} />
        </div>

        {/* Stats Cards */}
        <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {statsLoading ? (
            <>
              <Skeleton className="h-32 rounded-2xl" />
              <Skeleton className="h-32 rounded-2xl" />
              <Skeleton className="h-32 rounded-2xl" />
              <Skeleton className="h-32 rounded-2xl" />
            </>
          ) : stats ? (
            <>
              <StatCard
                title="Producción Total"
                value={`${formatLiters(stats.totalProduction)}L`}
                subtitle="Hoy"
                icon="🥛"
                trend={{
                  value: stats.percentageChange,
                  label: 'vs. período anterior',
                }}
                variant="primary"
              />
              <StatCard
                title="Promedio/Animal"
                value={`${formatLiters(stats.averagePerAnimal)}L`}
                subtitle={`${stats.animalsInMilk} en ordeño`}
                icon="🐄"
                variant="success"
              />
              <StatCard
                title="Alertas Activas"
                value={stats.activeAlerts}
                subtitle={`${stats.criticalAlerts} críticas`}
                icon="⚠️"
                variant={stats.criticalAlerts > 0 ? 'danger' : 'warning'}
              />
              <StatCard
                title="Animales"
                value={stats.totalAnimals}
                subtitle="registrados"
                icon="📊"
                variant="default"
              />
            </>
          ) : null}
        </div>

        {/* Alerts Section */}
        {!alertsLoading && alerts && alerts.length > 0 && (
          <div className="mb-8 rounded-2xl border border-red-200 bg-red-50/50 p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Alertas Activas</h2>
              <Link
                href="/milk/alerts"
                className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
              >
                Ver todas →
              </Link>
            </div>
            <div className="space-y-3">
              {alerts.slice(0, 3).map((alert) => (
                <div
                  key={alert.id}
                  className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-sm"
                >
                  <AlertBadge type={alert.type} severity={alert.severity} showLabel={false} />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{alert.message}</p>
                    <p className="mt-1 text-sm text-gray-600">
                      Animal: {alert.animalId.slice(-4)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Production Trend Chart */}
        <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Tendencia de Producción</h2>
              <p className="text-sm text-gray-600">Últimos 30 días</p>
            </div>
            <Link
              href="/milk/records"
              className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
            >
              Ver registros →
            </Link>
          </div>
          {trendLoading ? (
            <Skeleton className="h-[300px] rounded-xl" />
          ) : trend ? (
            <ProductionChart data={trend} height={300} showAnimals />
          ) : (
            <div className="flex h-[300px] items-center justify-center text-gray-400">
              No hay datos disponibles
            </div>
          )}
        </div>

        {/* Animals Grid */}
        <div>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Animales en Producción</h2>
              <p className="text-sm text-gray-600">
                {animals?.length || 0} animales activos
              </p>
            </div>
            <Link
              href="/milk/animals"
              className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
            >
              Ver todos →
            </Link>
          </div>
          {animalsLoading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <Skeleton className="h-64 rounded-2xl" />
              <Skeleton className="h-64 rounded-2xl" />
              <Skeleton className="h-64 rounded-2xl" />
            </div>
          ) : animals && animals.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {animals.slice(0, 6).map((animal) => {
                const animalInfo = mockAnimals.find((a) => a.id === animal.animalId)
                return (
                  <AnimalMilkCard
                    key={animal.animalId}
                    animal={animal}
                    animalName={animalInfo?.name}
                    onClick={() => {
                      window.location.href = `/milk/animals/${animal.animalId}`
                    }}
                  />
                )
              })}
            </div>
          ) : (
            <div className="rounded-xl border border-gray-200 bg-white p-12 text-center">
              <span className="mb-4 block text-4xl">🐄</span>
              <p className="text-gray-600">
                No hay animales en producción. Agrega tu primer registro para comenzar.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
