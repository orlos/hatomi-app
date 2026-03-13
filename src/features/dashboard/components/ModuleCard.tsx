/**
 * Module Card Component
 * 
 * Card premium para mostrar resumen de módulos
 */

'use client'

import Link from 'next/link'
import { LucideIcon, TrendingUp, TrendingDown, Minus, ChevronRight } from 'lucide-react'
import type { TrendDirection } from '../types'

interface ModuleCardProps {
  title: string
  icon: LucideIcon
  iconColor: string
  iconBg: string
  href: string
  mainValue: string | number
  mainLabel: string
  trend?: TrendDirection
  trendValue?: string
  secondaryStats?: Array<{
    label: string
    value: string | number
  }>
  loading?: boolean
}

export function ModuleCard({
  title,
  icon: Icon,
  iconColor,
  iconBg,
  href,
  mainValue,
  mainLabel,
  trend,
  trendValue,
  secondaryStats,
  loading = false,
}: ModuleCardProps) {
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus
  const trendColorClass = 
    trend === 'up' ? 'text-green-600 bg-green-50' :
    trend === 'down' ? 'text-red-600 bg-red-50' :
    'text-gray-600 bg-gray-50'

  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="h-5 w-32 bg-gray-200 rounded animate-pulse" />
            <div className="w-10 h-10 bg-gray-200 rounded-full animate-pulse" />
          </div>
          <div className="space-y-2">
            <div className="h-8 w-20 bg-gray-200 rounded animate-pulse" />
            <div className="h-4 w-24 bg-gray-200 rounded animate-pulse" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <Link
      href={href}
      className="
        bg-white rounded-2xl p-5 border border-gray-200 shadow-sm
        transition-all duration-200
        hover:shadow-md hover:scale-[1.02]
        active:scale-[0.98]
        block group
      "
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className={`${iconBg} rounded-lg p-2`}>
            <Icon className={`w-5 h-5 ${iconColor}`} />
          </div>
          <h3 className="font-semibold text-gray-900">{title}</h3>
        </div>
        
        <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
      </div>
      
      {/* Main Stat */}
      <div className="mb-3">
        <div className="flex items-end gap-2 mb-1">
          <span className="text-3xl font-bold text-gray-900">{mainValue}</span>
          {trend && trendValue && (
            <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${trendColorClass}`}>
              <TrendIcon className="w-3 h-3" />
              <span>{trendValue}</span>
            </div>
          )}
        </div>
        <p className="text-sm text-gray-600">{mainLabel}</p>
      </div>
      
      {/* Secondary Stats */}
      {secondaryStats && secondaryStats.length > 0 && (
        <div className="pt-3 border-t border-gray-100 space-y-1">
          {secondaryStats.map((stat, index) => (
            <div key={index} className="flex items-center justify-between text-sm">
              <span className="text-gray-600">{stat.label}</span>
              <span className="font-semibold text-gray-900">{stat.value}</span>
            </div>
          ))}
        </div>
      )}
    </Link>
  )
}
