/**
 * KPI Card Component
 * 
 * Card premium para mostrar KPIs principales
 */

'use client'

import { LucideIcon } from 'lucide-react'

interface KPICardProps {
  icon: LucideIcon
  iconColor: string
  iconBg: string
  label: string
  value: string | number
  subtitle?: string
  subtitleColor?: string
  trend?: 'up' | 'down' | 'stable'
  onClick?: () => void
  loading?: boolean
}

export function KPICard({
  icon: Icon,
  iconColor,
  iconBg,
  label,
  value,
  subtitle,
  subtitleColor = 'text-gray-500',
  trend,
  onClick,
  loading = false,
}: KPICardProps) {
  const trendIcon = trend === 'up' ? '↑' : trend === 'down' ? '↓' : '•'
  const trendColor = trend === 'up' ? 'text-green-600' : trend === 'down' ? 'text-red-600' : 'text-gray-500'

  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm">
        <div className="flex items-start justify-between">
          <div className="flex-1 space-y-2">
            <div className="h-4 w-20 bg-gray-200 rounded animate-pulse" />
            <div className="h-8 w-16 bg-gray-200 rounded animate-pulse" />
            <div className="h-3 w-24 bg-gray-200 rounded animate-pulse" />
          </div>
          <div className="w-12 h-12 bg-gray-200 rounded-full animate-pulse" />
        </div>
      </div>
    )
  }

  return (
    <button
      onClick={onClick}
      disabled={!onClick}
      className={`
        bg-white rounded-2xl p-5 border border-gray-200 shadow-sm
        transition-all duration-200
        ${onClick ? 'hover:shadow-md hover:scale-[1.02] active:scale-[0.98] cursor-pointer' : 'cursor-default'}
        w-full text-left
      `}
    >
      <div className="flex items-start justify-between">
        {/* Content */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-600 mb-2">{label}</p>
          <h3 className="text-3xl font-bold text-gray-900 mb-1">{value}</h3>
          {subtitle && (
            <p className={`text-xs font-medium ${subtitleColor} flex items-center gap-1`}>
              {trend && <span className={trendColor}>{trendIcon}</span>}
              {subtitle}
            </p>
          )}
        </div>
        
        {/* Icon */}
        <div className={`flex-shrink-0 w-12 h-12 ${iconBg} rounded-full flex items-center justify-center ml-3`}>
          <Icon className={`w-6 h-6 ${iconColor}`} />
        </div>
      </div>
    </button>
  )
}
