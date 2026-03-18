/**
 * Animal Milk Card Component
 * 
 * Card para mostrar resumen de producción de un animal
 */

import { formatLiters, formatDaysInMilk } from '../utils'
import { AlertBadge } from './AlertBadge'
import { cn } from '@/shared/utils/cn'
import type { MilkingAnimal } from '../types'
import { LACTATION_STATUS_LABELS } from '../types'

interface AnimalMilkCardProps {
  animal: MilkingAnimal
  animalName?: string
  onClick?: () => void
  className?: string
}

export function AnimalMilkCard({
  animal,
  animalName,
  onClick,
  className,
}: AnimalMilkCardProps) {
  const hasAlerts = animal.productionAlert || animal.healthConcern

  return (
    <div
      onClick={onClick}
      className={cn(
        'rounded-xl border bg-white p-5 shadow-sm transition-all',
        onClick && 'cursor-pointer hover:shadow-md hover:border-indigo-300',
        hasAlerts && 'border-red-200',
        !hasAlerts && 'border-gray-200',
        className
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900">
            {animalName || `Animal ${animal.animalId.slice(-4)}`}
          </h3>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-xs font-medium text-gray-600">
              {LACTATION_STATUS_LABELS[animal.lactationStatus]}
            </span>
            <span className="text-xs text-gray-400">•</span>
            <span className="text-xs text-gray-600">
              Lactancia #{animal.lactationNumber}
            </span>
          </div>
        </div>
        <span className="text-2xl">🐄</span>
      </div>

      {/* Current Production */}
      <div className="mb-4">
        <p className="text-xs text-gray-500 mb-1">Promedio actual</p>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-bold text-indigo-600">
            {formatLiters(animal.currentDailyAverage)}
          </span>
          <span className="text-sm font-medium text-gray-500">L/día</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
        <div>
          <p className="text-xs text-gray-500 mb-1">DIM</p>
          <p className="text-sm font-semibold text-gray-900">
            {formatDaysInMilk(animal.daysInMilk)}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Promedio 30d</p>
          <p className="text-sm font-semibold text-gray-900">
            {formatLiters(animal.last30DaysAverage)}L
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Total vitalicio</p>
          <p className="text-sm font-semibold text-gray-900">
            {formatLiters(animal.lifetimeProduction)}L
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Lactancias</p>
          <p className="text-sm font-semibold text-gray-900">
            {animal.lifetimeLactations}
          </p>
        </div>
      </div>

      {/* Dry Date */}
      {animal.expectedDryDate && animal.daysUntilDry !== undefined && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <p className="text-xs text-gray-500 mb-1">Fecha de secado</p>
          <p className="text-sm font-medium text-gray-900">
            {animal.expectedDryDate} ({animal.daysUntilDry} días)
          </p>
        </div>
      )}

      {/* Alerts */}
      {hasAlerts && (
        <div className="mt-4 flex flex-wrap gap-2">
          {animal.productionAlert && (
            <AlertBadge type="production_drop" severity="warning" />
          )}
          {animal.healthConcern && (
            <AlertBadge type="mastitis_suspected" severity="critical" />
          )}
        </div>
      )}
    </div>
  )
}
