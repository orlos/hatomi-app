/**
 * Report Detail Page
 * 
 * Página de detalle y vista previa de un reporte individual
 */

'use client'

import { use } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useReportById, useDeleteReport, useShareReport, useDownloadReport } from '@/features/reports/hooks'
import ReportPreview from '@/features/reports/components/ReportPreview'
import ExportButtons from '@/features/reports/components/ExportButtons'
import { formatDateTime, formatExpirationTime } from '@/features/reports/utils/formatters'
import { isReportExpired, isReportExpiringSoon } from '@/features/reports/utils/validators'
import { toast } from 'sonner'

// Mock companyId
const MOCK_COMPANY_ID = 'demo-company'

export default function ReportDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const router = useRouter()
  const companyId = MOCK_COMPANY_ID

  // Queries
  const { data: report, isLoading, error } = useReportById(resolvedParams.id, companyId)

  // Mutations
  const deleteMutation = useDeleteReport()
  const shareMutation = useShareReport()
  const downloadMutation = useDownloadReport()

  // Handlers
  const handleDownload = async () => {
    if (!report?.fileUrl) return

    try {
      await downloadMutation.mutateAsync({
        reportId: report.id,
        fileUrl: report.fileUrl,
      })
    } catch (error) {
      toast.error('Error al descargar reporte')
    }
  }

  const handleShare = async () => {
    if (!report) return

    try {
      const shareToken = await shareMutation.mutateAsync({
        reportId: report.id,
        companyId,
        expirationDays: 7,
      })

      const shareUrl = `${window.location.origin}/reports/shared/${shareToken}`

      await navigator.clipboard.writeText(shareUrl)

      toast.success('Link copiado al portapapeles', {
        description: 'El reporte puede compartirse durante 7 días',
      })
    } catch (error) {
      toast.error('Error al compartir reporte')
    }
  }

  const handleDelete = async () => {
    if (!report) return
    if (!confirm('¿Estás seguro de eliminar este reporte?')) return

    try {
      await deleteMutation.mutateAsync({
        reportId: report.id,
        companyId,
      })

      toast.success('Reporte eliminado')
      router.push('/reports')
    } catch (error) {
      toast.error('Error al eliminar reporte')
    }
  }

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Cargando reporte...</p>
        </div>
      </div>
    )
  }

  // Error state
  if (error || !report) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Reporte no encontrado</h2>
          <p className="text-gray-600 mb-6">El reporte que buscas no existe o ha sido eliminado</p>
          <Link
            href="/reports"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors font-medium"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Volver a Reportes
          </Link>
        </div>
      </div>
    )
  }

  const expired = isReportExpired(report.expiresAt)
  const expiringSoon = isReportExpiringSoon(report.expiresAt)

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Navigation */}
        <Link
          href="/reports"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span className="font-medium">Volver a Reportes</span>
        </Link>

        {/* Page Header */}
        <div className="bg-white rounded-3xl border-2 border-gray-100 p-8 mb-8">
          <div className="flex items-start justify-between gap-6 mb-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <h1 className="text-3xl font-bold text-gray-900">{report.title}</h1>
                
                {/* Status Badge */}
                {report.status === 'generating' && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 text-sm font-medium rounded-full">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                    Generando
                  </span>
                )}
                {report.status === 'ready' && !expired && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-700 text-sm font-medium rounded-full">
                    ✓ Listo
                  </span>
                )}
                {expired && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-50 text-gray-700 text-sm font-medium rounded-full">
                    ⏱ Expirado
                  </span>
                )}
              </div>

              <p className="text-gray-600 mb-4">{report.templateName}</p>

              {/* Metadata */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span>Generado el {formatDateTime(report.generatedAt)}</span>
                </div>

                {report.fileSize && (
                  <>
                    <span className="text-gray-400">•</span>
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                        />
                      </svg>
                      <span className="uppercase font-medium">{report.exportFormat}</span>
                    </div>
                  </>
                )}

                {report.downloadCount > 0 && (
                  <>
                    <span className="text-gray-400">•</span>
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                        />
                      </svg>
                      <span>{report.downloadCount} descargas</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            {report.status === 'ready' && !expired && (
              <ExportButtons
                report={report}
                onDownload={handleDownload}
                onShare={handleShare}
                onDelete={handleDelete}
              />
            )}
          </div>

          {/* Expiration Warning */}
          {!expired && expiringSoon && report.expiresAt && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3"
            >
              <svg className="w-6 h-6 text-amber-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              <div className="flex-1">
                <h4 className="font-medium text-amber-900 mb-1">Reporte próximo a expirar</h4>
                <p className="text-sm text-amber-800">
                  Este reporte expira {formatExpirationTime(report.expiresAt)}. Descárgalo antes de que sea eliminado automáticamente.
                </p>
              </div>
            </motion.div>
          )}

          {expired && (
            <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl flex items-start gap-3">
              <svg className="w-6 h-6 text-gray-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 mb-1">Reporte expirado</h4>
                <p className="text-sm text-gray-600">
                  Este reporte ha expirado y el archivo ya no está disponible. Genera un nuevo reporte con los mismos filtros.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Report Content */}
        <ReportPreview report={report} />
      </div>
    </div>
  )
}
