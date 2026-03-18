/**
 * Stat Card Component
 * 
 * Card para mostrar métricas en dashboard
 */

import { cn } from '@/shared/utils/cn'

interface StatCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon?: React.ReactNode
  trend?: {
    value: number
    label: string
  }
  className?: string
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger'
}

const VARIANT_COLORS = {
  default: 'bg-white border-gray-200',
  primary: 'bg-gradient-to-br from-indigo-50 to-white border-indigo-200',
  success: 'bg-gradient-to-br from-green-50 to-white border-green-200',
  warning: 'bg-gradient-to-br from-amber-50 to-white border-amber-200',
  danger: 'bg-gradient-to-br from-red-50 to-white border-red-200',
} as const

export function StatCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  className,
  variant = 'default',
}: StatCardProps) {
  const isPositive = trend ? trend.value > 0 : false
  const isNegative = trend ? trend.value < 0 : false

  return (
    <div
      className={cn(
        'rounded-2xl border p-6 shadow-sm transition-all hover:shadow-md',
        VARIANT_COLORS[variant],
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
          {subtitle && (
            <p className="mt-1 text-sm text-gray-500">{subtitle}</p>
          )}
          {trend && (
            <div className="mt-2 flex items-center gap-1">
              <span
                className={cn(
                  'text-xs font-medium',
                  isPositive && 'text-green-600',
                  isNegative && 'text-red-600',
                  !isPositive && !isNegative && 'text-gray-600'
                )}
              >
                {isPositive && '↑'}
                {isNegative && '↓'}
                {Math.abs(trend.value).toFixed(1)}%
              </span>
              <span className="text-xs text-gray-500">{trend.label}</span>
            </div>
          )}
        </div>
        {icon && (
          <div className="ml-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/50 text-2xl">
            {icon}
          </div>
        )}
      </div>
    </div>
  )
}
