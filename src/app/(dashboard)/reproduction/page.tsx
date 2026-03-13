/**
 * Reproduction Module - Main Dashboard Page
 * 
 * Página principal del módulo de reproducción
 */

'use client'

import Link from 'next/link'
import { StatisticsPanel } from '@/features/reproduction/components'
import type { Birth, CalvingPrediction } from '@/features/reproduction/types'
import {
  useCalvingPredictions,
  useRecentBirths,
} from '@/features/reproduction/hooks'
import { BirthCard } from '@/features/reproduction/components'

export default function ReproductionDashboardPage() {
  const { data: predictions } = useCalvingPredictions(30)
  const { data: recentBirths } = useRecentBirths(7)

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Módulo de Reproducción
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Gestión completa del ciclo reproductivo del ganado
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/reproduction/services/new"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
              />
            </svg>
            Registrar Servicio
          </Link>
          
          <Link
            href="/reproduction/diagnoses/new"
            className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
              />
            </svg>
            Registrar Diagnóstico
          </Link>

          <Link
            href="/reproduction/births/new"
            className="inline-flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            Registrar Parto
          </Link>
        </div>
      </div>

      {/* Statistics Panel */}
      <StatisticsPanel />

      {/* Calving Predictions */}
      {predictions && predictions.length > 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">
              Próximos Partos Esperados
            </h2>
            <Link
              href="/reproduction/calendar"
              className="text-sm text-blue-600 hover:text-blue-700"
            >
              Ver calendario →
            </Link>
          </div>

          <div className="space-y-3">
            {predictions.slice(0, 5).map((prediction: CalvingPrediction) => (
              <div
                key={prediction.animalId}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex-1">
                  <p className="font-medium text-gray-900">
                    {prediction.animalIdentifier}
                  </p>
                  <p className="text-sm text-gray-600">
                    FPP: {new Date(prediction.estimatedCalvingDate).toLocaleDateString('es', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </p>
                </div>
                <div className="text-right">
                  <span
                    className={`
                      inline-flex items-center px-3 py-1 rounded-full text-sm font-medium
                      ${
                        prediction.alert === 'overdue'
                          ? 'bg-red-100 text-red-800'
                          : prediction.alert === 'upcoming_7'
                          ? 'bg-orange-100 text-orange-800'
                          : 'bg-amber-100 text-amber-800'
                      }
                    `}
                  >
                    {prediction.alert === 'overdue'
                      ? 'Atrasado'
                      : prediction.alert === 'upcoming_7'
                      ? 'Próximo 7 días'
                      : 'Próximo 30 días'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Births */}
      {recentBirths && recentBirths.length > 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">
              Partos Recientes (Últimos 7 días)
            </h2>
            <Link
              href="/reproduction/births"
              className="text-sm text-blue-600 hover:text-blue-700"
            >
              Ver todos →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentBirths.slice(0, 6).map((birth: Birth) => (
              <BirthCard key={birth.id} birth={birth} />
            ))}
          </div>
        </div>
      )}

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          href="/reproduction/services"
          className="block p-6 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
        >
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Servicios
          </h3>
          <p className="text-sm text-gray-600">
            Historial completo de servicios (monta natural e IA)
          </p>
        </Link>

        <Link
          href="/reproduction/diagnoses"
          className="block p-6 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
        >
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Diagnósticos
          </h3>
          <p className="text-sm text-gray-600">
            Resultados de diagnósticos de gestación
          </p>
        </Link>

        <Link
          href="/reproduction/females"
          className="block p-6 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
        >
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Hembras Reproductivas
          </h3>
          <p className="text-sm text-gray-600">
            Estado reproductivo de todas las hembras
          </p>
        </Link>
      </div>
    </div>
  )
}
