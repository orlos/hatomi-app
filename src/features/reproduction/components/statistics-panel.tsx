/**
 * Reproduction Module - Statistics Panel
 * 
 * Panel component displaying reproductive statistics for the dashboard
 */

'use client'

import { useReproductiveStats, useReproductiveAlerts } from '../hooks'

export function StatisticsPanel() {
  const { data: stats, isLoading: statsLoading } = useReproductiveStats()
  const { data: alerts } = useReproductiveAlerts()

  if (statsLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-lg border border-gray-200 p-6 animate-pulse"
          >
            <div className="h-4 bg-gray-200 rounded w-2/3 mb-3" />
            <div className="h-8 bg-gray-200 rounded w-1/2" />
          </div>
        ))}
      </div>
    )
  }

  if (!stats) {
    return (
      <div className="text-center py-12 text-gray-500">
        No hay datos de reproducción disponibles
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Alerts */}
      {alerts && (alerts.critical > 0 || alerts.warning > 0) && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <svg
              className="w-6 h-6 text-red-600 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            <div>
              <h3 className="text-sm font-medium text-red-900 mb-1">
                Alertas Reproductivas
              </h3>
              <p className="text-sm text-red-700">
                {alerts.critical > 0 && (
                  <span className="font-medium">
                    {alerts.critical} crítica{alerts.critical !== 1 && 's'}
                  </span>
                )}
                {alerts.critical > 0 && alerts.warning > 0 && ', '}
                {alerts.warning > 0 && (
                  <span>
                    {alerts.warning} advertencia{alerts.warning !== 1 && 's'}
                  </span>
                )}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Main Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Services */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-sm font-medium text-gray-600">Servicios Totales</p>
          <p className="mt-2 text-3xl font-bold text-gray-900">
            {stats.totalServices}
          </p>
          <p className="mt-1 text-sm text-gray-500">
            {stats.servicesThisMonth} este mes
          </p>
        </div>

        {/* Pregnant Females */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-sm font-medium text-gray-600">Hembras Preñadas</p>
          <p className="mt-2 text-3xl font-bold text-green-600">
            {stats.pregnantFemales}
          </p>
          <p className="mt-1 text-sm text-gray-500">
            {stats.calvingSoon} próximas a parir
          </p>
        </div>

        {/* Conception Rate */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-sm font-medium text-gray-600">
            Tasa de Concepción
          </p>
          <p className="mt-2 text-3xl font-bold text-blue-600">
            {stats.conceptionRate.toFixed(1)}%
          </p>
          <p className="mt-1 text-sm text-gray-500">Servicios efectivos</p>
        </div>

        {/* Avg Days Open */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-sm font-medium text-gray-600">
            Días Abiertos Promedio
          </p>
          <p className="mt-2 text-3xl font-bold text-amber-600">
            {stats.avgDaysOpen.toFixed(0)}
          </p>
          <p className="mt-1 text-sm text-gray-500">días</p>
        </div>

        {/* Total Births */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-sm font-medium text-gray-600">Partos Totales</p>
          <p className="mt-2 text-3xl font-bold text-gray-900">
            {stats.totalBirths}
          </p>
        </div>

        {/* Empty Females */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-sm font-medium text-gray-600">Hembras Abiertas</p>
          <p className="mt-2 text-3xl font-bold text-red-600">
            {stats.emptyFemales}
          </p>
        </div>

        {/* Pregnancy Rate */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-sm font-medium text-gray-600">
            Tasa de Preñez
          </p>
          <p className="mt-2 text-3xl font-bold text-purple-600">
            {stats.pregnancyRate.toFixed(1)}%
          </p>
          <p className="mt-1 text-sm text-gray-500">Del total de hembras</p>
        </div>

        {/* Avg Calving Interval */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-sm font-medium text-gray-600">
            IEP Promedio
          </p>
          <p className="mt-2 text-3xl font-bold text-amber-600">
            {stats.avgCalvingInterval.toFixed(0)}
          </p>
          <p className="mt-1 text-sm text-gray-500">días (meta: 365-395)</p>
        </div>
      </div>

      {/* Service Type Distribution */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Servicios por Tipo
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Monta Natural</p>
            <p className="text-2xl font-bold text-green-600">
              {stats.servicesByType.NATURAL}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Inseminación Artificial</p>
            <p className="text-2xl font-bold text-blue-600">
              {stats.servicesByType.AI}
            </p>
          </div>
        </div>
      </div>

      {/* Diagnosis Results Distribution */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Resultados de Diagnóstico
        </h3>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-sm text-gray-600">Preñadas</p>
            <p className="text-2xl font-bold text-green-600">
              {stats.diagnosisByResult.PREGNANT}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Vacías</p>
            <p className="text-2xl font-bold text-red-600">
              {stats.diagnosisByResult.EMPTY}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Dudosas</p>
            <p className="text-2xl font-bold text-amber-600">
              {stats.diagnosisByResult.DOUBTFUL}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
