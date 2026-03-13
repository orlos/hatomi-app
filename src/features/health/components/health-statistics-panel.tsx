/**
 * Health Statistics Component
 * 
 * Panel de estadísticas del módulo de salud
 */

'use client'

import { cn } from '@/shared/utils/cn'
import type { HealthStatistics } from '../types'
import { HEALTH_EVENT_TYPE_LABELS } from '../types'
import { formatCost } from '../utils/health-helpers'

interface HealthStatisticsProps {
  statistics: HealthStatistics
  className?: string
}

export function HealthStatisticsPanel({
  statistics,
  className,
}: HealthStatisticsProps) {
  const stats = [
    {
      label: 'Total Eventos',
      value: statistics.totalEvents,
      icon: '📊',
      color: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      label: 'Hoy',
      value: statistics.eventsToday,
      icon: '📅',
      color: 'bg-green-50 text-green-700 border-green-200',
    },
    {
      label: 'Esta Semana',
      value: statistics.eventsThisWeek,
      icon: '📆',
      color: 'bg-purple-50 text-purple-700 border-purple-200',
    },
    {
      label: 'Este Mes',
      value: statistics.eventsThisMonth,
      icon: '🗓️',
      color: 'bg-orange-50 text-orange-700 border-orange-200',
    },
  ]

  const urgentStats = [
    {
      label: 'En Retiro',
      value: statistics.animalsInWithdrawal,
      icon: '🛑',
      color: 'bg-red-50 text-red-700 border-red-200',
    },
    {
      label: 'Próximos',
      value: statistics.scheduledEventsUpcoming,
      icon: '⏰',
      color: 'bg-amber-50 text-amber-700 border-amber-200',
    },
    {
      label: 'Vencidos',
      value: statistics.scheduledEventsOverdue,
      icon: '⚠️',
      color: 'bg-red-50 text-red-700 border-red-200',
    },
  ]

  return (
    <div className={cn('space-y-6', className)}>
      {/* Main Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className={cn(
              'rounded-lg border p-4 space-y-2',
              stat.color
            )}
          >
            <div className="flex items-center justify-between">
              <span className="text-2xl">{stat.icon}</span>
              <span className="text-3xl font-bold">{stat.value}</span>
            </div>
            <p className="text-sm font-medium">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Urgent Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {urgentStats.map((stat) => (
          <div
            key={stat.label}
            className={cn(
              'rounded-lg border p-4 flex items-center justify-between',
              stat.color
            )}
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl">{stat.icon}</span>
              <div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm font-medium">{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Events by Type */}
      <div className="rounded-lg border bg-white p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          📈 Eventos por Tipo
        </h3>
        <div className="space-y-3">
          {Object.entries(statistics.eventsByType).map(([type, count]) => {
            const typeKey = type as keyof typeof HEALTH_EVENT_TYPE_LABELS
            const label = HEALTH_EVENT_TYPE_LABELS[typeKey] || type
            const total = statistics.totalEvents
            const percentage = total > 0 ? Math.round((count / total) * 100) : 0

            return (
              <div key={type} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-700 font-medium">{label}</span>
                  <span className="text-gray-900 font-semibold">
                    {count} ({percentage}%)
                  </span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-300"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Cost Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-lg border bg-gradient-to-br from-green-50 to-emerald-50 p-6">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">💰</span>
            <div>
              <p className="text-sm text-gray-600">Costo Total</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatCost(statistics.totalCost, 'COP')}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-lg border bg-gradient-to-br from-blue-50 to-cyan-50 p-6">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">📊</span>
            <div>
              <p className="text-sm text-gray-600">Promedio por Evento</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatCost(statistics.avgCostPerEvent, 'COP')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
