/**
 * ReportPreview Component
 * 
 * Vista previa premium del contenido de un reporte
 */

'use client'

import { motion } from 'framer-motion'
import type { Report, ReportKPI } from '../types'
import { formatNumber, formatDecimal, formatDateRange } from '../utils/formatters'

interface ReportPreviewProps {
  report: Report
}

export default function ReportPreview({ report }: ReportPreviewProps) {
  const { data } = report

  if (report.status !== 'ready' || !data) {
    return (
      <div className="text-center py-12">
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-blue-50 text-blue-700 rounded-full">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
          <span className="font-medium">Generando reporte...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary-50 to-primary-100/50 rounded-2xl p-8 border border-primary-200">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{report.title}</h1>
        <p className="text-gray-700 mb-4">{report.templateName}</p>
        
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span className="font-medium">
              {formatDateRange(data.period.startDate, data.period.endDate)}
            </span>
          </div>
          <span className="text-gray-400">•</span>
          <span>{data.period.days} días</span>
        </div>
      </div>

      {/* KPIs Grid */}
      {data.kpis.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">📊 Indicadores Clave</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {data.kpis.map((kpi) => (
              <KPICard key={kpi.id} kpi={kpi} />
            ))}
          </div>
        </div>
      )}

      {/* Sections */}
      {data.sections.map((section) => (
        <div key={section.id} className="bg-white rounded-2xl border-2 border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">{section.title}</h3>
          </div>

          <div className="p-6">
            {section.type === 'table' && Array.isArray(section.data) && (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      {Object.keys(section.data[0] || {}).map((key) => (
                        <th
                          key={key}
                          className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"
                        >
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {section.data.slice(0, 10).map((row: any, i: number) => (
                      <tr key={i} className="hover:bg-gray-50">
                        {Object.values(row).map((value: any, j: number) => (
                          <td key={j} className="px-4 py-3 text-sm text-gray-900">
                            {typeof value === 'number' ? formatNumber(value) : value}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                {section.data.length > 10 && (
                  <p className="text-center text-sm text-gray-500 mt-4">
                    Mostrando 10 de {section.data.length} registros
                  </p>
                )}
              </div>
            )}

            {section.type === 'chart' && Array.isArray(section.data) && (
              <div className="space-y-2">
                {section.data.slice(0, 7).map((item: any, i: number) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-sm text-gray-600 w-24 flex-shrink-0">{item.date}</span>
                    <div className="flex-1 h-8 bg-gray-100 rounded-lg overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(item.value / Math.max(...section.data.map((d: any) => d.value))) * 100}%` }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        className="h-full bg-gradient-to-r from-primary-500 to-primary-600"
                      />
                    </div>
                    <span className="text-sm font-medium text-gray-900 w-20 text-right">
                      {formatNumber(item.value)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {section.type === 'chart' && Array.isArray(section.data) && (
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(section.data as Record<string, any>).map(([key, value]) => (
                  <div key={key} className="p-4 bg-gray-50 rounded-xl">
                    <p className="text-xs text-gray-600 mb-1">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </p>
                    <p className="text-xl font-bold text-gray-900">
                      {typeof value === 'number' ? formatNumber(value) : value}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}

      {/* Totals */}
      {data.totals && (
        <div className="bg-gradient-to-br from-gray-50 to-gray-100/50 rounded-2xl p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">📈 Totales del Periodo</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(data.totals).map(([key, value]) => (
              <div key={key}>
                <p className="text-sm text-gray-600 mb-1">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {typeof value === 'number' ? formatNumber(value) : value}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

/**
 * KPI Card Component
 */
function KPICard({ kpi }: { kpi: ReportKPI }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl border-2 border-gray-100 p-6 hover:border-primary-200 hover:shadow-lg transition-all"
    >
      {/* Icon */}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
        style={{
          backgroundColor: `${kpi.color || '#3B82F6'}15`,
        }}
      >
        {kpi.icon || '📊'}
      </div>

      {/* Label */}
      <p className="text-sm text-gray-600 mb-2">{kpi.label}</p>

      {/* Value */}
      <div className="flex items-baseline gap-2">
        <p className="text-3xl font-bold text-gray-900">
          {typeof kpi.value === 'number' ? formatNumber(kpi.value) : kpi.value}
        </p>
        {kpi.unit && <span className="text-sm text-gray-600">{kpi.unit}</span>}
      </div>

      {/* Trend */}
      {kpi.trend && kpi.changePercent !== undefined && (
        <div className="mt-3 flex items-center gap-2">
          {kpi.trend === 'up' && (
            <div className="flex items-center gap-1 text-green-600">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-sm font-medium">+{formatDecimal(Math.abs(kpi.changePercent), 1)}%</span>
            </div>
          )}
          {kpi.trend === 'down' && (
            <div className="flex items-center gap-1 text-red-600">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-sm font-medium">-{formatDecimal(Math.abs(kpi.changePercent), 1)}%</span>
            </div>
          )}
          {kpi.trend === 'stable' && (
            <div className="flex items-center gap-1 text-gray-600">
              <span className="text-sm">→</span>
              <span className="text-sm font-medium">Sin cambios</span>
            </div>
          )}
        </div>
      )}
    </motion.div>
  )
}
