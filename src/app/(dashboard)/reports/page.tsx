/**
 * Reports Page
 * 
 * Página principal de gestión de reportes
 */

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import type { ReportFilters, CreateReportDTO } from '@/features/reports/types'
import { useReports, useTemplates, useGenerateReport, useDeleteReport, useShareReport, useDownloadReport } from '@/features/reports/hooks'
import TemplateCard from '@/features/reports/components/TemplateCard'
import ReportCard from '@/features/reports/components/ReportCard'
import FilterModal from '@/features/reports/components/FilterModal'
import { getDateRangeFromPreset } from '@/features/reports/services/report-service'
import { toast } from 'sonner'

// Mock companyId
const MOCK_COMPANY_ID = 'demo-company'

export default function ReportsPage() {
  const router = useRouter()
  const companyId = MOCK_COMPANY_ID

  // State
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(null)
  const [showFilterModal, setShowFilterModal] = useState(false)
  const [filters, setFilters] = useState<ReportFilters>(() => {
    const today = new Date().toISOString().split('T')[0]
    return {
      datePreset: 'this_month',
      startDate: today,
      endDate: today,
    }
  })
  const [exportFormat, setExportFormat] = useState<'pdf' | 'csv' | 'excel'>('pdf')

  // Queries
  const { data: templates, isLoading: loadingTemplates } = useTemplates()
  const { data: reports, isLoading: loadingReports } = useReports(companyId, 20)

  // Mutations
  const generateMutation = useGenerateReport()
  const deleteMutation = useDeleteReport()
  const shareMutation = useShareReport()
  const downloadMutation = useDownloadReport()

  // Obtener template seleccionado
  const selectedTemplate = templates?.find((t: any) => t.id === selectedTemplateId) || null

  // Handler: Seleccionar template y abrir filtros
  const handleSelectTemplate = (templateId: string) => {
    setSelectedTemplateId(templateId)
    const template = templates?.find((t: any) => t.id === templateId)
    
    if (template) {
      // Aplicar filtros por defecto del template
      const defaultPreset = template.defaultFilters.datePreset || 'this_month'
      const dateRange = getDateRangeFromPreset(defaultPreset)
      
      setFilters({
        datePreset: defaultPreset,
        startDate: dateRange.startDate,
        endDate: dateRange.endDate,
      })
      
      setShowFilterModal(true)
    }
  }

  // Handler: Generar reporte
  const handleGenerateReport = async (appliedFilters: ReportFilters) => {
    if (!selectedTemplateId) return

    const dto: CreateReportDTO = {
      templateId: selectedTemplateId as any,
      filters: appliedFilters,
      exportFormat,
      generateFile: true,
    }

    try {
      const report = await generateMutation.mutateAsync({ dto, companyId })
      
      toast.success('Reporte generado exitosamente', {
        description: 'Tu reporte está listo para descargar',
      })
      
      // Navegar al reporte
      router.push(`/reports/${report.id}`)
    } catch (error) {
      toast.error('Error al generar reporte', {
        description: error instanceof Error ? error.message : 'Intenta nuevamente',
      })
    }
  }

  // Handler: Eliminar reporte
  const handleDeleteReport = async (reportId: string) => {
    if (!confirm('¿Estás seguro de eliminar este reporte?')) return

    try {
      await deleteMutation.mutateAsync({ reportId, companyId })
      toast.success('Reporte eliminado')
    } catch (error) {
      toast.error('Error al eliminar reporte')
    }
  }

  // Handler: Compartir reporte
  const handleShareReport = async (reportId: string) => {
    try {
      const shareToken = await shareMutation.mutateAsync({ reportId, companyId, expirationDays: 7 })
      
      const shareUrl = `${window.location.origin}/reports/shared/${shareToken}`
      
      // Copiar al portapapeles
      await navigator.clipboard.writeText(shareUrl)
      
      toast.success('Link copiado al portapapeles', {
        description: 'El reporte puede compartirse durante 7 días',
      })
    } catch (error) {
      toast.error('Error al compartir reporte')
    }
  }

  // Handler: Descargar reporte
  const handleDownloadReport = async (reportId: string, fileUrl: string) => {
    try {
      await downloadMutation.mutateAsync({ reportId, fileUrl })
    } catch (error) {
      toast.error('Error al descargar reporte')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">📊 Reportes Inteligentes</h1>
          <p className="text-lg text-gray-600">
            Genera reportes profesionales en segundos con nuestros templates pre-configurados
          </p>
        </div>

        {/* Template Selection */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Selecciona un Template</h2>
            {selectedTemplateId && (
              <div className="flex items-center gap-3">
                <select
                  value={exportFormat}
                  onChange={(e) => setExportFormat(e.target.value as any)}
                  className="px-4 py-2 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="pdf">PDF</option>
                  <option value="csv">CSV</option>
                  <option value="excel">Excel</option>
                </select>
              </div>
            )}
          </div>

          {loadingTemplates ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-64 bg-gray-200 rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {templates?.map((template: any) => (
                <TemplateCard
                  key={template.id}
                  template={template}
                  selected={selectedTemplateId === template.id}
                  onSelect={handleSelectTemplate}
                />
              ))}
            </div>
          )}
        </div>

        {/* Recent Reports */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Reportes Recientes</h2>
            {reports && reports.length > 0 && (
              <span className="text-sm text-gray-600">{reports.length} reportes</span>
            )}
          </div>

          {loadingReports ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-48 bg-gray-200 rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : reports && reports.length > 0 ? (
            <div className="space-y-4">
              {reports.map((report: any) => (
                <ReportCard
                  key={report.id}
                  report={report}
                  onDownload={handleDownloadReport}
                  onDelete={handleDeleteReport}
                  onShare={handleShareReport}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 px-4">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No hay reportes aún</h3>
              <p className="text-gray-600 mb-6">
                Selecciona un template arriba para generar tu primer reporte
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Filter Modal */}
      <FilterModal
        isOpen={showFilterModal}
        onClose={() => setShowFilterModal(false)}
        template={selectedTemplate}
        initialFilters={filters}
        onApply={handleGenerateReport}
      />
    </div>
  )
}
