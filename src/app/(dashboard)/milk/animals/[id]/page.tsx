/**
 * Animal Detail Page
 * 
 * Detalle de producción de un animal específico
 */

'use client'

import { use, useMemo } from 'react'
import Link from 'next/link'
import {
  useCurrentLactationCycle,
  useDailyProductionByAnimal,
  useRecentProduction,
  useProductionTrend,
  useAlerts,
} from '@/features/milk/hooks'
import {
  StatCard,
  DailyProductionCard,
  ProductionChart,
  AlertBadge,
} from '@/features/milk/components'
import { formatLiters, formatDaysInMilk, formatDate } from '@/features/milk/utils'
import { LACTATION_STATUS_LABELS } from '@/features/milk/types'
import { Skeleton } from '@/shared/components/ui/skeleton'
import { Button } from '@/shared/components/ui/button'

interface AnimalDetailPageProps {
  params: Promise<{
    id: string
  }>
}

export default function AnimalDetailPage({ params }: AnimalDetailPageProps) {
  const { id: animalId } = use(params)

  // Mock animal name - TODO: Get from real animal data
  const animalName = useMemo(() => `Animal ${animalId.slice(-4)}`, [animalId])

  // Queries
  const { data: currentCycle, isLoading: cycleLoading } = useCurrentLactationCycle(animalId)
  const { data: recentProduction, isLoading: recentLoading } = useRecentProduction(7, animalId)
  const { data: dailyProduction, isLoading: dailyLoading } = useDailyProductionByAnimal(
    animalId,
    undefined,
    undefined
  )
  const { data: alerts, isLoading: alertsLoading } = useAlerts(animalId)

  // Calculate dates for last 30 days
  const endDate = useMemo(() => new Date().toISOString().split('T')[0], [])
  const startDate = useMemo(() => {
    const date = new Date()
    date.setDate(date.getDate() - 30)
    return date.toISOString().split('T')[0]
  }, [])

  const { data: trend } = useProductionTrend(30)
  const animalTrend = useMemo(() => {
    if (!trend || !dailyProduction) return []
    return trend.map((t) => {
      const daily = dailyProduction.find((d) => d.date === t.date)
      return {
        date: t.date,
        totalLiters: daily?.totalLiters || 0,
        animalsCount: daily ? 1 : 0,
        averagePerAnimal: daily?.totalLiters || 0,
      }
    })
  }, [trend, dailyProduction])

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFFBF5] to-white">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/milk"
            className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            ← Volver al dashboard
          </Link>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl">🐄</span>
            <h1 className="text-3xl font-bold text-gray-900">{animalName}</h1>
          </div>
          {currentCycle && (
            <p className="text-gray-600">
              {LACTATION_STATUS_LABELS[currentCycle.status]} • Lactancia #{' '}
              {/* TODO: Get lactation number */}1
            </p>
          )}
        </div>

        {/* Stats Cards */}
        <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cycleLoading || recentLoading ? (
            <>
              <Skeleton className="h-32 rounded-2xl" />
              <Skeleton className="h-32 rounded-2xl" />
              <Skeleton className="h-32 rounded-2xl" />
              <Skeleton className="h-32 rounded-2xl" />
            </>
          ) : currentCycle && recentProduction ? (
            <>
              <StatCard
                title="Promedio 7 días"
                value={`${formatLiters(recentProduction.average)}L`}
                subtitle="Diario"
                icon="🥛"
                variant="primary"
              />
              <StatCard
                title="Días en Leche"
                value={currentCycle.daysInMilk}
                subtitle={formatDaysInMilk(currentCycle.daysInMilk)}
                icon="📅"
                variant="success"
              />
              <StatCard
                title="Pico de Producción"
                value={`${formatLiters(currentCycle.peakProduction)}L`}
                subtitle={`Día ${currentCycle.peakDay}`}
                icon="📈"
                variant="default"
              />
              <StatCard
                title="Total del Ciclo"
                value={`${formatLiters(currentCycle.totalProduction)}L`}
                subtitle={`Proyectado: ${formatLiters(currentCycle.projectedTotal)}L`}
                icon="🎯"
                variant="default"
              />
            </>
          ) : null}
        </div>

        {/* Alerts */}
        {!alertsLoading && alerts && alerts.length > 0 && (
          <div className="mb-8 rounded-2xl border border-red-200 bg-red-50/50 p-6">
            <h2 className="mb-4 text-lg font-semibold text-gray-900">Alertas Activas</h2>
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-sm"
                >
                  <AlertBadge type={alert.type} severity={alert.severity} showLabel={false} />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{alert.message}</p>
                    <p className="mt-1 text-sm text-gray-600">
                      {formatDate(alert.createdAt, 'PPpp')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Production Chart */}
        <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-lg font-semibold text-gray-900">
            Tendencia de Producción (30 días)
          </h2>
          {animalTrend.length > 0 ? (
            <ProductionChart data={animalTrend} height={300} />
          ) : (
            <Skeleton className="h-[300px] rounded-xl" />
          )}
        </div>

        {/* Daily Production History */}
        <div>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Historial Diario</h2>
            {recentProduction && (
              <p className="text-sm text-gray-600">
                Total últimos 7 días: {formatLiters(recentProduction.total)}L
              </p>
            )}
          </div>
          {dailyLoading ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Skeleton className="h-48 rounded-xl" />
              <Skeleton className="h-48 rounded-xl" />
              <Skeleton className="h-48 rounded-xl" />
            </div>
          ) : dailyProduction && dailyProduction.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {dailyProduction.slice(0, 12).map((production) => (
                <DailyProductionCard
                  key={production.id}
                  production={production}
                  average={recentProduction?.average}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-gray-200 bg-white p-12 text-center">
              <span className="mb-4 block text-4xl">📊</span>
              <p className="text-gray-600">
                No hay registros de producción para este animal
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
