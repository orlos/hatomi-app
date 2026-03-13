/**
 * AlertStats Component
 * 
 * Dashboard de estadísticas de alertas
 */

'use client'

import type { AlertStats as AlertStatsType } from '@/features/alerts/types'
import { ALERT_CATEGORY_LABELS } from '@/features/alerts/types'
import { getCategoryIcon } from '@/features/alerts/utils'

interface AlertStatsProps {
  stats: AlertStatsType
  loading?: boolean
  className?: string
}

export function AlertStats({ stats, loading, className = '' }: AlertStatsProps) {
  if (loading) {
    return (
      <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 ${className}`}>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white rounded-xl border border-gray-200 p-4 animate-pulse">
            <div className="h-8 bg-gray-200 rounded mb-2" />
            <div className="h-4 bg-gray-200 rounded w-16" />
          </div>
        ))}
      </div>
    )
  }
  
  const total = stats.byStatus.active + stats.byStatus.acknowledged + stats.byStatus.resolved + stats.byStatus.dismissed
  
  return (
    <div className={className}>
      {/* Contadores principales por severidad */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Urgente"
          count={stats.bySeverity.urgent}
          total={total}
          color="red"
          icon="⚠️"
        />
        <StatCard
          label="Crítico"
          count={stats.bySeverity.critical}
          total={total}
          color="orange"
          icon="🔴"
        />
        <StatCard
          label="Advertencia"
          count={stats.bySeverity.warning}
          total={total}
          color="yellow"
          icon="🟡"
        />
        <StatCard
          label="Info"
          count={stats.bySeverity.info}
          total={total}
          color="blue"
          icon="🔵"
        />
      </div>
      
      {/* Distribución por categoría */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Por Categoría</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {Object.entries(stats.byCategory).map(([key, count]) => (
            <CategoryBadge
              key={key}
              category={key as keyof typeof stats.byCategory}
              count={count}
            />
          ))}
        </div>
      </div>
      
      {/* Métricas adicionales */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <MetricCard
          label="Tiempo Promedio de Resolución"
          value={(stats.averageResolutionTimeHours ?? 0).toFixed(1)}
          unit="horas"
          icon="⏱️"
        />
        <MetricCard
          label="Tasa de Ignoradas"
          value={((stats.dismissalRate ?? 0) * 100).toFixed(0)}
          unit="%"
          icon="📊"
        />
      </div>
    </div>
  )
}

// Sub-componentes

interface StatCardProps {
  label: string
  count: number
  total: number
  color: 'red' | 'orange' | 'yellow' | 'blue'
  icon: string
}

function StatCard({ label, count, total, color, icon }: StatCardProps) {
  const percentage = total > 0 ? Math.round((count / total) * 100) : 0
  
  const colorClasses = {
    red: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      text: 'text-red-700',
      count: 'text-red-900',
    },
    orange: {
      bg: 'bg-orange-50',
      border: 'border-orange-200',
      text: 'text-orange-700',
      count: 'text-orange-900',
    },
    yellow: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      text: 'text-yellow-700',
      count: 'text-yellow-900',
    },
    blue: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      text: 'text-blue-700',
      count: 'text-blue-900',
    },
  }[color]
  
  return (
    <div className={`${colorClasses.bg} border ${colorClasses.border} rounded-xl p-4 transition hover:shadow-md`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-2xl">{icon}</span>
        <span className={`text-xs font-medium ${colorClasses.text}`}>
          {percentage}%
        </span>
      </div>
      <div className={`text-3xl font-bold ${colorClasses.count} mb-1`}>{count}</div>
      <div className={`text-xs font-medium ${colorClasses.text}`}>{label}</div>
    </div>
  )
}

interface CategoryBadgeProps {
  category: string
  count: number
}

function CategoryBadge({ category, count }: CategoryBadgeProps) {
  const icon = getCategoryIcon(category as any)
  const label = ALERT_CATEGORY_LABELS[category as keyof typeof ALERT_CATEGORY_LABELS]
  
  return (
    <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg">
      <span className="text-xl">{icon}</span>
      <div className="flex-1 min-w-0">
        <div className="text-xs text-gray-600 truncate">{label}</div>
        <div className="text-lg font-bold text-gray-900">{count}</div>
      </div>
    </div>
  )
}

interface MetricCardProps {
  label: string
  value: string
  unit: string
  icon: string
}

function MetricCard({ label, value, unit, icon }: MetricCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xl">{icon}</span>
        <span className="text-xs font-medium text-gray-600">{label}</span>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold text-gray-900">{value}</span>
        <span className="text-sm text-gray-500">{unit}</span>
      </div>
    </div>
  )
}
