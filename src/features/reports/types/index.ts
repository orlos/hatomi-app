/**
 * Reports Module - Types
 * 
 * Interfaces y tipos para el módulo de reportes
 */

// ============================================
// Report Templates
// ============================================

export type ReportTemplateId = 
  | 'production_milk'
  | 'reproduction_summary'
  | 'health_treatments'
  | 'inventory_movements'
  | 'general_summary'
  | 'animal_traceability'

export type ReportCategory = 'production' | 'financial' | 'operational' | 'compliance'

export type ReportStatus = 'generating' | 'ready' | 'failed'

export type ExportFormat = 'pdf' | 'csv' | 'excel'

export type GroupByPeriod = 'day' | 'week' | 'month'

export interface ReportTemplate {
  id: ReportTemplateId
  name: string
  description: string
  icon: string // emoji
  category: ReportCategory
  
  // Configuración
  defaultFilters: Partial<ReportFilters>
  availableFilters: string[] // Qué filtros aplican
  
  // Estructura
  sections: ReportSection[]
  
  // Exportación
  supportedFormats: ExportFormat[]
  
  // UI
  color: string
  bgColor: string
  estimatedTime: number // segundos
  
  // Stats
  lastGenerated?: string
  popularity: number // 0-100
}

export interface ReportSection {
  id: string
  title: string
  type: 'kpi' | 'table' | 'chart' | 'text'
  dataSource: string // Nombre de la función que obtiene los datos
  config?: any // Configuración específica del tipo
}

// ============================================
// Report Entity
// ============================================

export interface Report {
  id: string
  companyId: string
  
  // Template Configuration
  templateId: ReportTemplateId
  templateName: string
  
  // Metadata
  title: string // "Reporte de Producción - Enero 2026"
  description?: string
  
  // Filters Applied
  filters: ReportFilters
  
  // Generation
  status: ReportStatus
  generatedAt: string
  generatedBy: string // userId
  generatedByName?: string
  
  // Results
  data?: ReportData // JSON con los datos procesados
  summary?: ReportSummary // KPIs principales
  
  // Export
  exportFormat: ExportFormat
  fileUrl?: string // URL del archivo generado
  fileSize?: number // bytes
  expiresAt?: string // 30 días después
  
  // Sharing
  shareToken?: string
  sharedAt?: string
  downloadCount: number
  
  // Timestamps
  createdAt: string
  updatedAt: string
}

// ============================================
// Report Filters
// ============================================

export interface ReportFilters {
  // Fecha
  startDate: string
  endDate: string
  
  // Presets de fecha
  datePreset?: DatePreset
  
  // Entidades
  animalIds?: string[] // Filtrar por animales específicos
  farmIds?: string[] // Filtrar por fincas
  pastureIds?: string[] // Filtrar por potreros
  
  // Categorías
  categories?: string[] // Ej: ['health', 'reproduction']
  types?: string[] // Tipos específicos de eventos
  
  // Agrupación
  groupBy?: GroupByPeriod // Para reportes de tendencia
  
  // Opciones
  includeGraphics?: boolean
  includeDetails?: boolean // Tabla detallada vs solo resumen
  includeInactive?: boolean // Incluir animales inactivos
}

export type DatePreset = 
  | 'today'
  | 'yesterday'
  | 'this_week'
  | 'last_week'
  | 'this_month'
  | 'last_month'
  | 'this_year'
  | 'custom'

// ============================================
// Report Data
// ============================================

export interface ReportData {
  // Metadata
  generatedAt: string
  period: {
    startDate: string
    endDate: string
    days: number
  }
  
  // KPIs principales
  kpis: ReportKPI[]
  
  // Secciones de datos
  sections: ReportDataSection[]
  
  // Totales
  totals?: Record<string, number>
}

export interface ReportKPI {
  id: string
  label: string
  value: string | number
  unit?: string
  icon?: string
  trend?: TrendDirection
  trendValue?: number
  changePercent?: number
  color?: string
}

export type TrendDirection = 'up' | 'down' | 'stable'

export interface ReportDataSection {
  id: string
  title: string
  type: 'table' | 'chart' | 'list' | 'text'
  data: any // Depende del tipo
  config?: any
}

// ============================================
// Report Summary
// ============================================

export interface ReportSummary {
  totalRecords: number
  dateRange: {
    start: string
    end: string
    days: number
  }
  
  // KPIs principales (depende del tipo de reporte)
  mainKpis: {
    [key: string]: number | string
  }
  
  // Alertas o insights
  insights?: ReportInsight[]
}

export interface ReportInsight {
  type: 'warning' | 'info' | 'success'
  message: string
  highlight?: boolean
}

// ============================================
// DTOs
// ============================================

export interface CreateReportDTO {
  templateId: ReportTemplateId
  title?: string
  filters: ReportFilters
  exportFormat: ExportFormat
  generateFile?: boolean // Si false, solo genera data sin archivo
}

export interface GenerateReportDTO {
  templateId: ReportTemplateId
  filters: ReportFilters
}

export interface ShareReportDTO {
  reportId: string
  expirationDays?: number // Default: 7
}

export interface ExportReportDTO {
  reportId: string
  format: ExportFormat
}

// ============================================
// Production Report Data
// ============================================

export interface ProductionReportData extends ReportData {
  sections: [
    {
      id: 'daily_production'
      title: string
      type: 'table'
      data: DailyProductionRow[]
    },
    {
      id: 'production_chart'
      title: string
      type: 'chart'
      data: ChartDataPoint[]
    },
    {
      id: 'animal_summary'
      title: string
      type: 'table'
      data: AnimalProductionRow[]
    }
  ]
  totals?: {
    totalLiters: number
    totalAnimals: number
  }
}

export interface DailyProductionRow {
  date: string
  totalLiters: number
  morningLiters: number
  afternoonLiters: number
  nightLiters: number
  animalsCount: number
  averagePerAnimal: number
}

export interface AnimalProductionRow {
  animalId: string
  identifier: string
  totalLiters: number
  averageDaily: number
  daysRecorded: number
  daysInMilk: number
  trend: TrendDirection
}

export interface ChartDataPoint {
  date: string
  value: number
  label?: string
}

// ============================================
// Reproduction Report Data
// ============================================

export interface ReproductionReportData extends ReportData {
  sections: [
    {
      id: 'services'
      title: string
      type: 'table'
      data: ServiceRow[]
    },
    {
      id: 'diagnoses'
      title: string
      type: 'table'
      data: DiagnosisRow[]
    },
    {
      id: 'calvings'
      title: string
      type: 'table'
      data: CalvingRow[]
    }
  ]
  totals?: {
    totalServices: number
    conceptionRate: number
  }
}

export interface ServiceRow {
  date: string
  animalId: string
  identifier: string
  serviceType: string
  technicianName?: string
  notes?: string
}

export interface DiagnosisRow {
  date: string
  animalId: string
  identifier: string
  result: string
  gestationDays?: number
  serviceDate?: string
}

export interface CalvingRow {
  date: string
  animalId: string
  identifier: string
  calfSex: string
  calfStatus: string
  complications?: string
}

// ============================================
// Health Report Data
// ============================================

export interface HealthReportData extends ReportData {
  sections: [
    {
      id: 'treatments'
      title: string
      type: 'table'
      data: TreatmentRow[]
    },
    {
      id: 'diagnoses'
      title: string
      type: 'table'
      data: HealthDiagnosisRow[]
    },
    {
      id: 'costs_chart'
      title: string
      type: 'chart'
      data: ChartDataPoint[]
    }
  ]
  totals?: {
    totalTreatments: number
    totalCost: number
  }
}

export interface TreatmentRow {
  date: string
  animalId: string
  identifier: string
  diagnosis: string
  product: string
  dose: string
  withdrawalDays?: number
  veterinarian?: string
  cost?: number
}

export interface HealthDiagnosisRow {
  date: string
  animalId: string
  identifier: string
  diagnosis: string
  severity: string
  treatment?: string
  resolved: boolean
}

// ============================================
// Inventory Report Data
// ============================================

export interface InventoryReportData extends ReportData {
  sections: [
    {
      id: 'movements'
      title: string
      type: 'table'
      data: InventoryMovementRow[]
    },
    {
      id: 'stock_by_category'
      title: string
      type: 'table'
      data: StockByCategoryRow[]
    }
  ]
  totals?: {
    totalMovements: number
    totalValue: number
  }
}

export interface InventoryMovementRow {
  date: string
  itemName: string
  category: string
  movementType: string // 'in' | 'out' | 'adjustment'
  quantity: number
  unit: string
  cost?: number
  notes?: string
}

export interface StockByCategoryRow {
  category: string
  itemCount: number
  totalValue: number
  lowStockItems: number
}

// ============================================
// Animal Traceability Report
// ============================================

export interface AnimalTraceabilityData extends ReportData {
  animalInfo: {
    id: string
    identifier: string
    name?: string
    birthDate: string
    breed: string
    sex: string
    status: string
  }
  
  timeline: TraceabilityEvent[]
}

export interface TraceabilityEvent {
  date: string
  type: string
  category: string
  description: string
  details?: Record<string, any>
  icon: string
  color: string
}

// ============================================
// Report History
// ============================================

export interface ReportHistoryItem {
  id: string
  templateId: ReportTemplateId
  templateName: string
  title: string
  status: ReportStatus
  exportFormat: ExportFormat
  fileSize?: number
  generatedAt: string
  expiresAt?: string
  downloadCount: number
  fileUrl?: string
}

// ============================================
// Template Stats
// ============================================

export interface TemplateStats {
  templateId: ReportTemplateId
  totalGenerated: number
  lastGenerated?: string
  averageGenerationTime: number // segundos
  popularityScore: number // 0-100
}
