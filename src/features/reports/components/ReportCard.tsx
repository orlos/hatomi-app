/**
 * ReportCard Component
 * 
 * Tarjeta premium para mostrar reportes en historial
 */

'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import type { ReportHistoryItem } from '../types'
import { formatRelativeTime, formatFileSize, formatExpirationTime } from '../utils/formatters'
import { isReportExpired, isReportExpiringSoon } from '../utils/validators'

interface ReportCardProps {
  report: ReportHistoryItem
  onDownload?: (reportId: string, fileUrl: string) => void
  onDelete?: (reportId: string) => void
  onShare?: (reportId: string) => void
}

export default function ReportCard({ report, onDownload, onDelete, onShare }: ReportCardProps) {
  const expired = isReportExpired(report.expiresAt)
  const expiringSoon = isReportExpiringSoon(report.expiresAt)

  // Colores según formato
  const formatColors: Record<string, { bg: string; text: string; border: string }> = {
    pdf: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' },
    csv: { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200' },
    excel: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  }

  const colors = formatColors[report.exportFormat] || formatColors.pdf

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl border-2 border-gray-100 hover:border-primary-200 hover:shadow-lg transition-all overflow-hidden"
    >
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex-1">
            <Link href={`/reports/${report.id}`}>
              <h3 className="font-semibold text-lg text-gray-900 hover:text-primary-600 transition-colors mb-1">
                {report.title}
              </h3>
            </Link>
            <p className="text-sm text-gray-600">{report.templateName}</p>
          </div>

          {/* Status Badge */}
          <div className="flex-shrink-0">
            {report.status === 'generating' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
                Generando
              </span>
            )}
            {report.status === 'ready' && !expired && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-700 text-xs font-medium rounded-full">
                ✓ Listo
              </span>
            )}
            {report.status === 'failed' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-50 text-red-700 text-xs font-medium rounded-full">
                ✗ Error
              </span>
            )}
            {expired && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-50 text-gray-700 text-xs font-medium rounded-full">
                ⏱ Expirado
              </span>
            )}
          </div>
        </div>

        {/* Metadata */}
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>{formatRelativeTime(report.generatedAt)}</span>
          </div>

          {report.fileSize && (
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                />
              </svg>
              <span>{formatFileSize(report.fileSize)}</span>
            </div>
          )}

          <div className={`flex items-center gap-1.5 px-2 py-0.5 ${colors.bg} ${colors.text} rounded-md border ${colors.border}`}>
            <span className="text-xs font-medium uppercase">{report.exportFormat}</span>
          </div>

          {report.downloadCount > 0 && (
            <div className="flex items-center gap-1.5 ml-auto">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              <span>{report.downloadCount}</span>
            </div>
          )}
        </div>

        {/* Expiration warning */}
        {!expired && expiringSoon && report.expiresAt && (
          <div className="mt-3 p-2 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-xs text-amber-800">
              ⚠️ Expira {formatExpirationTime(report.expiresAt)}
            </p>
          </div>
        )}
      </div>

      {/* Actions */}
      {report.status === 'ready' && !expired && (
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center gap-2">
          {report.fileUrl && onDownload && (
            <button
              onClick={() => onDownload(report.id, report.fileUrl!)}
              className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors font-medium text-sm flex items-center justify-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              Descargar
            </button>
          )}

          {onShare && (
            <button
              onClick={() => onShare(report.id)}
              className="px-4 py-2 bg-white border-2 border-gray-200 text-gray-700 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-colors font-medium text-sm flex items-center justify-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                />
              </svg>
              Compartir
            </button>
          )}

          {onDelete && (
            <button
              onClick={() => onDelete(report.id)}
              className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-xl transition-colors"
              title="Eliminar reporte"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          )}
        </div>
      )}
    </motion.div>
  )
}
