/**
 * Reports Module
 * 
 * Sistema de generación de reportes inteligentes
 */

// Types
export type {
  Report,
  ReportTemplate,
  ReportFilters,
  ReportData,
  ReportSummary,
  ReportKPI,
  ReportSection,
  ReportHistoryItem,
  CreateReportDTO,
  GenerateReportDTO,
  ShareReportDTO,
  ExportReportDTO,
  DatePreset,
  GroupByPeriod,
  TrendDirection,
  ReportStatus,
  ExportFormat,
  ProductionReportData,
  ReproductionReportData,
  HealthReportData,
  InventoryReportData,
  AnimalTraceabilityData,
} from './types'

// Services
export {
  createReport,
  getReports,
  getReportById,
  deleteReport,
  shareReport,
  incrementDownloadCount,
  getDateRangeFromPreset,
} from './services/report-service'

export {
  getAllTemplates,
  getTemplateById,
  getTemplatesByCategory,
  getPopularTemplates,
} from './services/report-templates'

// Hooks
export {
  useReports,
  useReportById,
  useGenerateReport,
  useDeleteReport,
  useShareReport,
  useDownloadReport,
  useTemplates,
  useTemplateById,
  useTemplatesByCategory,
  usePopularTemplates,
  reportKeys,
} from './hooks'

// Components
export { default as TemplateCard } from './components/TemplateCard'
export { default as ReportCard } from './components/ReportCard'
export { default as FilterModal } from './components/FilterModal'
export { default as ReportPreview } from './components/ReportPreview'
export { default as ExportButtons } from './components/ExportButtons'

// Utils
export {
  formatNumber,
  formatDecimal,
  formatPercent,
  formatCurrency,
  formatFileSize,
  formatDate,
  formatDateLong,
  formatDateTime,
  formatDateRange,
  formatDatePreset,
  formatAppliedFilters,
  formatRelativeTime,
  formatExpirationTime,
  generateExportFilename,
} from './utils/formatters'

export {
  validateDateRange,
  validateFilters,
  validateCreateReportDTO,
  validateExpirationDays,
  isReportExpired,
  isReportExpiringSoon,
} from './utils/validators'
