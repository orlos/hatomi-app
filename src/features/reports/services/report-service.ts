/**
 * Reports Service
 * 
 * Servicio principal para generación y gestión de reportes
 */

import type {
  Report,
  ReportData,
  ReportSummary,
  CreateReportDTO,
  ReportFilters,
  ReportKPI,
  ReportHistoryItem,
  DatePreset,
} from '../types'
import { getTemplateById } from './report-templates'
import { getProductionStatistics, getProductionTrend } from '@/features/milk/services/stats-service'
import { getDailyProduction } from '@/features/milk/services/daily-production-service'
import { getReproductiveStatistics } from '@/features/reproduction/services/stats-service'

// Mock data storage
const reportsStorage: Report[] = []

// ============================================
// Date Presets
// ============================================

/**
 * Convierte un preset de fecha a rango de fechas
 */
export function getDateRangeFromPreset(preset: DatePreset): { startDate: string; endDate: string } {
  const today = new Date()
  const endDate = today.toISOString().split('T')[0]
  let startDate: Date

  switch (preset) {
    case 'today':
      startDate = today
      break
    case 'yesterday':
      startDate = new Date(today)
      startDate.setDate(startDate.getDate() - 1)
      return {
        startDate: startDate.toISOString().split('T')[0],
        endDate: startDate.toISOString().split('T')[0],
      }
    case 'this_week':
      startDate = new Date(today)
      startDate.setDate(today.getDate() - today.getDay()) // Domingo
      break
    case 'last_week':
      startDate = new Date(today)
      startDate.setDate(today.getDate() - today.getDay() - 7)
      const lastWeekEnd = new Date(startDate)
      lastWeekEnd.setDate(lastWeekEnd.getDate() + 6)
      return {
        startDate: startDate.toISOString().split('T')[0],
        endDate: lastWeekEnd.toISOString().split('T')[0],
      }
    case 'this_month':
      startDate = new Date(today.getFullYear(), today.getMonth(), 1)
      break
    case 'last_month':
      startDate = new Date(today.getFullYear(), today.getMonth() - 1, 1)
      const lastMonthEnd = new Date(today.getFullYear(), today.getMonth(), 0)
      return {
        startDate: startDate.toISOString().split('T')[0],
        endDate: lastMonthEnd.toISOString().split('T')[0],
      }
    case 'this_year':
      startDate = new Date(today.getFullYear(), 0, 1)
      break
    default:
      // custom - no modificar
      return { startDate: endDate, endDate }
  }

  return {
    startDate: startDate.toISOString().split('T')[0],
    endDate,
  }
}

// ============================================
// Report Generation
// ============================================

/**
 * RN-REP-02: Genera un nuevo reporte
 */
export async function createReport(dto: CreateReportDTO, companyId: string, userId: string): Promise<Report> {
  await new Promise((resolve) => setTimeout(resolve, 2000)) // Simular generación

  // Validar filtros
  validateFilters(dto.filters)

  // Obtener template
  const template = getTemplateById(dto.templateId)
  if (!template) {
    throw new Error('Template no encontrado')
  }

  // Aplicar preset de fecha si existe
  let filters = { ...dto.filters }
  if (filters.datePreset && filters.datePreset !== 'custom') {
    const dateRange = getDateRangeFromPreset(filters.datePreset)
    filters = { ...filters, ...dateRange }
  }

  // Generar datos según template
  const data = await generateReportData(dto.templateId, filters, companyId)
  const summary = generateReportSummary(data)

  // Crear reporte
  const report: Report = {
    id: `report-${Date.now()}`,
    companyId,
    templateId: dto.templateId,
    templateName: template.name,
    title: dto.title || generateDefaultTitle(template.name, filters),
    filters,
    status: 'ready',
    generatedAt: new Date().toISOString(),
    generatedBy: userId,
    data,
    summary,
    exportFormat: dto.exportFormat,
    downloadCount: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  // Generar archivo si se solicita
  if (dto.generateFile) {
    const fileUrl = await generateFile(report, dto.exportFormat)
    report.fileUrl = fileUrl
    report.fileSize = Math.floor(Math.random() * 500000) + 100000 // Mock
    report.expiresAt = getExpirationDate(30) // 30 días
  }

  // Guardar en storage (mock)
  reportsStorage.push(report)

  return report
}

/**
 * RN-REP-01: Valida filtros de reporte
 */
function validateFilters(filters: ReportFilters): void {
  const start = new Date(filters.startDate)
  const end = new Date(filters.endDate)

  if (end < start) {
    throw new Error('La fecha de fin debe ser posterior a la fecha de inicio')
  }

  const daysDiff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
  if (daysDiff > 365) {
    throw new Error('El rango de fechas no puede exceder 1 año')
  }
}

/**
 * Genera datos del reporte según el template
 */
async function generateReportData(
  templateId: string,
  filters: ReportFilters,
  companyId: string
): Promise<ReportData> {
  const startDate = filters.startDate
  const endDate = filters.endDate
  const daysDiff = Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24))

  switch (templateId) {
    case 'production_milk':
      return await generateProductionReport(companyId, filters)

    case 'reproduction_summary':
      return await generateReproductionReport(companyId, filters)

    case 'health_treatments':
      return await generateHealthReport(companyId, filters)

    case 'inventory_movements':
      return await generateInventoryReport(companyId, filters)

    case 'general_summary':
      return await generateGeneralReport(companyId, filters)

    case 'animal_traceability':
      return await generateTraceabilityReport(companyId, filters)

    default:
      return {
        generatedAt: new Date().toISOString(),
        period: { startDate, endDate, days: daysDiff },
        kpis: [],
        sections: [],
      }
  }
}

/**
 * Genera reporte de producción
 */
async function generateProductionReport(companyId: string, filters: ReportFilters): Promise<ReportData> {
  const [stats, trend, daily] = await Promise.all([
    getProductionStatistics(companyId, filters.startDate, filters.endDate),
    getProductionTrend(companyId, 30),
    getDailyProduction(companyId, { startDate: filters.startDate, endDate: filters.endDate }),
  ])

  const daysDiff = Math.ceil(
    (new Date(filters.endDate).getTime() - new Date(filters.startDate).getTime()) / (1000 * 60 * 60 * 24)
  )

  const kpis: ReportKPI[] = [
    {
      id: 'total_liters',
      label: 'Total Litros',
      value: Math.round(stats.totalProduction),
      unit: 'L',
      icon: '🥛',
      color: '#3B82F6',
    },
    {
      id: 'average_daily',
      label: 'Promedio Diario',
      value: Math.round(stats.totalProduction / (daysDiff || 1)),
      unit: 'L/día',
      icon: '📊',
      color: '#10B981',
    },
    {
      id: 'animals_in_milk',
      label: 'Animales en Ordeño',
      value: stats.animalsInMilk,
      icon: '🐄',
      color: '#F59E0B',
    },
    {
      id: 'average_per_animal',
      label: 'Promedio por Animal',
      value: Math.round(stats.averagePerAnimal),
      unit: 'L',
      icon: '📈',
      trend: stats.percentageChange > 0 ? 'up' : stats.percentageChange < 0 ? 'down' : 'stable',
      changePercent: stats.percentageChange,
      color: '#8B5CF6',
    },
  ]

  return {
    generatedAt: new Date().toISOString(),
    period: {
      startDate: filters.startDate,
      endDate: filters.endDate,
      days: daysDiff,
    },
    kpis,
    sections: [
      {
        id: 'daily_production',
        title: 'Producción Diaria',
        type: 'table',
        data: daily.map((d) => ({
          date: d.date,
          totalLiters: d.totalLiters,
          morningLiters: d.morningLiters,
          afternoonLiters: d.afternoonLiters,
          nightLiters: d.nightLiters,
          animalsCount: 1, // Mock
          averagePerAnimal: d.totalLiters,
        })),
      },
      {
        id: 'production_chart',
        title: 'Tendencia',
        type: 'chart',
        data: trend.map((t) => ({
          date: t.date,
          value: t.totalLiters,
        })),
      },
    ],
    totals: {
      totalLiters: stats.totalProduction,
      totalAnimals: stats.animalsInMilk,
    },
  }
}

/**
 * Genera reporte reproductivo
 */
async function generateReproductionReport(companyId: string, filters: ReportFilters): Promise<ReportData> {
  const stats = await getReproductiveStatistics(companyId)

  const daysDiff = Math.ceil(
    (new Date(filters.endDate).getTime() - new Date(filters.startDate).getTime()) / (1000 * 60 * 60 * 24)
  )

  const kpis: ReportKPI[] = [
    {
      id: 'total_services',
      label: 'Servicios',
      value: stats.servicesThisMonth,
      icon: '🎯',
      color: '#EC4899',
    },
    {
      id: 'conception_rate',
      label: 'Tasa de Concepción',
      value: Math.round(stats.conceptionRate * 100),
      unit: '%',
      icon: '✅',
      color: '#10B981',
    },
    {
      id: 'pregnant',
      label: 'Preñadas',
      value: stats.pregnantFemales,
      icon: '🤰',
      color: '#8B5CF6',
    },
    {
      id: 'calvings_soon',
      label: 'Partos Próximos',
      value: stats.calvingSoon,
      unit: '(30 días)',
      icon: '🍼',
      color: '#F59E0B',
    },
  ]

  return {
    generatedAt: new Date().toISOString(),
    period: {
      startDate: filters.startDate,
      endDate: filters.endDate,
      days: daysDiff,
    },
    kpis,
    sections: [],
  }
}

/**
 * Genera reportes mock para otros tipos
 */
async function generateHealthReport(_companyId: string, filters: ReportFilters): Promise<ReportData> {
  const daysDiff = Math.ceil(
    (new Date(filters.endDate).getTime() - new Date(filters.startDate).getTime()) / (1000 * 60 * 60 * 24)
  )

  return {
    generatedAt: new Date().toISOString(),
    period: { startDate: filters.startDate, endDate: filters.endDate, days: daysDiff },
    kpis: [
      { id: 'treatments', label: 'Tratamientos', value: 12, icon: '💊', color: '#10B981' },
      { id: 'animals_treated', label: 'Animales Tratados', value: 8, icon: '🐄', color: '#3B82F6' },
      { id: 'total_cost', label: 'Costo Total', value: '$1,250', icon: '💰', color: '#F59E0B' },
    ],
    sections: [],
  }
}

async function generateInventoryReport(_companyId: string, filters: ReportFilters): Promise<ReportData> {
  const daysDiff = Math.ceil(
    (new Date(filters.endDate).getTime() - new Date(filters.startDate).getTime()) / (1000 * 60 * 60 * 24)
  )

  return {
    generatedAt: new Date().toISOString(),
    period: { startDate: filters.startDate, endDate: filters.endDate, days: daysDiff },
    kpis: [
      { id: 'movements', label: 'Movimientos', value: 45, icon: '📦', color: '#8B5CF6' },
      { id: 'items_low', label: 'Items Bajo Stock', value: 3, icon: '⚠️', color: '#EF4444' },
    ],
    sections: [],
  }
}

async function generateGeneralReport(companyId: string, filters: ReportFilters): Promise<ReportData> {
  const daysDiff = Math.ceil(
    (new Date(filters.endDate).getTime() - new Date(filters.startDate).getTime()) / (1000 * 60 * 60 * 24)
  )

  const [prodStats, reproStats] = await Promise.all([
    getProductionStatistics(companyId, filters.startDate, filters.endDate),
    getReproductiveStatistics(companyId),
  ])

  return {
    generatedAt: new Date().toISOString(),
    period: { startDate: filters.startDate, endDate: filters.endDate, days: daysDiff },
    kpis: [
      { id: 'production', label: 'Producción Total', value: `${Math.round(prodStats.totalProduction)}L`, icon: '🥛' },
      { id: 'reproduction', label: 'Servicios', value: reproStats.servicesThisMonth, icon: '🎯' },
      { id: 'health', label: 'Tratamientos', value: 12, icon: '💊' },
    ],
    sections: [],
  }
}

async function generateTraceabilityReport(_companyId: string, filters: ReportFilters): Promise<ReportData> {
  const daysDiff = Math.ceil(
    (new Date(filters.endDate).getTime() - new Date(filters.startDate).getTime()) / (1000 * 60 * 60 * 24)
  )

  return {
    generatedAt: new Date().toISOString(),
    period: { startDate: filters.startDate, endDate: filters.endDate, days: daysDiff },
    kpis: [
      { id: 'total_events', label: 'Total Eventos', value: 47, icon: '📋', color: '#6B7280' },
    ],
    sections: [],
  }
}

/**
 * Genera resumen del reporte
 */
function generateReportSummary(data: ReportData): ReportSummary {
  return {
    totalRecords: data.sections.reduce((sum, section) => sum + (Array.isArray(section.data) ? section.data.length : 0), 0),
    dateRange: {
      start: data.period.startDate,
      end: data.period.endDate,
      days: data.period.days,
    },
    mainKpis: data.kpis.reduce((acc, kpi) => {
      acc[kpi.id] = kpi.value
      return acc
    }, {} as Record<string, any>),
  }
}

/**
 * Genera título por defecto
 */
function generateDefaultTitle(templateName: string, filters: ReportFilters): string {
  const startDate = new Date(filters.startDate).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })
  return `${templateName} - ${startDate}`
}

/**
 * Mock: Genera archivo exportado
 */
async function generateFile(_report: Report, format: string): Promise<string> {
  await new Promise((resolve) => setTimeout(resolve, 1000))
  return `https://storage.example.com/reports/${Date.now()}.${format}`
}

/**
 * Calcula fecha de expiración
 */
function getExpirationDate(days: number): string {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return date.toISOString()
}

// ============================================
// Report Management
// ============================================

/**
 * Obtiene lista de reportes generados
 */
export async function getReports(companyId: string, limit: number = 20): Promise<ReportHistoryItem[]> {
  await new Promise((resolve) => setTimeout(resolve, 200))

  return reportsStorage
    .filter((r) => r.companyId === companyId)
    .sort((a, b) => new Date(b.generatedAt).getTime() - new Date(a.generatedAt).getTime())
    .slice(0, limit)
    .map((r) => ({
      id: r.id,
      templateId: r.templateId,
      templateName: r.templateName,
      title: r.title,
      status: r.status,
      exportFormat: r.exportFormat,
      fileSize: r.fileSize,
      generatedAt: r.generatedAt,
      expiresAt: r.expiresAt,
      downloadCount: r.downloadCount,
      fileUrl: r.fileUrl,
    }))
}

/**
 * Obtiene un reporte por ID
 */
export async function getReportById(reportId: string, companyId: string): Promise<Report | null> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  const report = reportsStorage.find((r) => r.id === reportId && r.companyId === companyId)
  return report || null
}

/**
 * Elimina un reporte
 */
export async function deleteReport(reportId: string, companyId: string): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  const index = reportsStorage.findIndex((r) => r.id === reportId && r.companyId === companyId)
  if (index !== -1) {
    reportsStorage.splice(index, 1)
  }
}

/**
 * Incrementa contador de descargas
 */
export async function incrementDownloadCount(reportId: string): Promise<void> {
  const report = reportsStorage.find((r) => r.id === reportId)
  if (report) {
    report.downloadCount++
  }
}

/**
 * RN-REP-06: Genera token de compartir
 */
export async function shareReport(reportId: string, _expirationDays: number = 7): Promise<string> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  const report = reportsStorage.find((r) => r.id === reportId)
  if (!report) {
    throw new Error('Reporte no encontrado')
  }

  const shareToken = `share-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
  report.shareToken = shareToken
  report.sharedAt = new Date().toISOString()

  return shareToken
}
