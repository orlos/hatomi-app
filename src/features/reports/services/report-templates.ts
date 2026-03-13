/**
 * Report Templates Service
 * 
 * Definición de templates pre-configurados
 */

import type { ReportTemplate, ReportTemplateId } from '../types'

export const REPORT_TEMPLATES: Record<ReportTemplateId, ReportTemplate> = {
  production_milk: {
    id: 'production_milk',
    name: 'Producción de Leche',
    description: 'Reporte completo de producción lechera con totales, promedios y tendencias',
    icon: '🥛',
    category: 'production',
    defaultFilters: {
      datePreset: 'this_month',
      includeGraphics: true,
      includeDetails: true,
      groupBy: 'day',
    },
    availableFilters: ['dateRange', 'animals', 'groupBy', 'graphics', 'details'],
    sections: [
      {
        id: 'summary_kpis',
        title: 'Resumen General',
        type: 'kpi',
        dataSource: 'getProductionKPIs',
      },
      {
        id: 'daily_chart',
        title: 'Tendencia Diaria',
        type: 'chart',
        dataSource: 'getProductionTrend',
        config: { chartType: 'line' },
      },
      {
        id: 'daily_table',
        title: 'Detalle por Día',
        type: 'table',
        dataSource: 'getDailyProduction',
      },
      {
        id: 'animal_summary',
        title: 'Resumen por Animal',
        type: 'table',
        dataSource: 'getAnimalProduction',
      },
    ],
    supportedFormats: ['pdf', 'csv', 'excel'],
    color: '#3B82F6',
    bgColor: '#EFF6FF',
    estimatedTime: 3,
    popularity: 95,
  },

  reproduction_summary: {
    id: 'reproduction_summary',
    name: 'Resumen Reproductivo',
    description: 'Servicios, diagnósticos, partos y tasas de concepción',
    icon: '🐄',
    category: 'operational',
    defaultFilters: {
      datePreset: 'this_month',
      includeGraphics: true,
      includeDetails: true,
    },
    availableFilters: ['dateRange', 'animals', 'graphics', 'details'],
    sections: [
      {
        id: 'reproductive_kpis',
        title: 'KPIs Reproductivos',
        type: 'kpi',
        dataSource: 'getReproductiveKPIs',
      },
      {
        id: 'services_table',
        title: 'Servicios Realizados',
        type: 'table',
        dataSource: 'getServices',
      },
      {
        id: 'diagnoses_table',
        title: 'Diagnósticos',
        type: 'table',
        dataSource: 'getDiagnoses',
      },
      {
        id: 'calvings_table',
        title: 'Partos',
        type: 'table',
        dataSource: 'getCalvings',
      },
    ],
    supportedFormats: ['pdf', 'csv', 'excel'],
    color: '#EC4899',
    bgColor: '#FDF2F8',
    estimatedTime: 2,
    popularity: 85,
  },

  health_treatments: {
    id: 'health_treatments',
    name: 'Salud y Tratamientos',
    description: 'Tratamientos aplicados, diagnósticos y costos sanitarios',
    icon: '💊',
    category: 'operational',
    defaultFilters: {
      datePreset: 'this_month',
      includeGraphics: true,
      includeDetails: true,
    },
    availableFilters: ['dateRange', 'animals', 'graphics', 'details'],
    sections: [
      {
        id: 'health_kpis',
        title: 'Resumen de Salud',
        type: 'kpi',
        dataSource: 'getHealthKPIs',
      },
      {
        id: 'treatments_table',
        title: 'Tratamientos Aplicados',
        type: 'table',
        dataSource: 'getTreatments',
      },
      {
        id: 'diagnoses_table',
        title: 'Diagnósticos',
        type: 'table',
        dataSource: 'getHealthDiagnoses',
      },
      {
        id: 'costs_chart',
        title: 'Costos por Mes',
        type: 'chart',
        dataSource: 'getHealthCosts',
        config: { chartType: 'bar' },
      },
    ],
    supportedFormats: ['pdf', 'csv', 'excel'],
    color: '#10B981',
    bgColor: '#ECFDF5',
    estimatedTime: 2,
    popularity: 75,
  },

  inventory_movements: {
    id: 'inventory_movements',
    name: 'Movimientos de Inventario',
    description: 'Entradas, salidas y stock actual de productos',
    icon: '📦',
    category: 'operational',
    defaultFilters: {
      datePreset: 'this_month',
      includeDetails: true,
    },
    availableFilters: ['dateRange', 'categories', 'details'],
    sections: [
      {
        id: 'inventory_kpis',
        title: 'Resumen de Inventario',
        type: 'kpi',
        dataSource: 'getInventoryKPIs',
      },
      {
        id: 'movements_table',
        title: 'Movimientos',
        type: 'table',
        dataSource: 'getInventoryMovements',
      },
      {
        id: 'stock_by_category',
        title: 'Stock por Categoría',
        type: 'table',
        dataSource: 'getStockByCategory',
      },
    ],
    supportedFormats: ['pdf', 'csv', 'excel'],
    color: '#8B5CF6',
    bgColor: '#F5F3FF',
    estimatedTime: 2,
    popularity: 65,
  },

  general_summary: {
    id: 'general_summary',
    name: 'Resumen General',
    description: 'Vista consolidada de toda la operación ganadera',
    icon: '📊',
    category: 'operational',
    defaultFilters: {
      datePreset: 'this_month',
      includeGraphics: true,
    },
    availableFilters: ['dateRange', 'graphics'],
    sections: [
      {
        id: 'general_kpis',
        title: 'KPIs Generales',
        type: 'kpi',
        dataSource: 'getGeneralKPIs',
      },
      {
        id: 'production_summary',
        title: 'Producción',
        type: 'text',
        dataSource: 'getProductionSummary',
      },
      {
        id: 'reproduction_summary',
        title: 'Reproducción',
        type: 'text',
        dataSource: 'getReproductionSummary',
      },
      {
        id: 'health_summary',
        title: 'Salud',
        type: 'text',
        dataSource: 'getHealthSummary',
      },
    ],
    supportedFormats: ['pdf'],
    color: '#6B7280',
    bgColor: '#F9FAFB',
    estimatedTime: 4,
    popularity: 90,
  },

  animal_traceability: {
    id: 'animal_traceability',
    name: 'Trazabilidad Animal',
    description: 'Historial completo de actividades de un animal específico',
    icon: '📋',
    category: 'compliance',
    defaultFilters: {
      datePreset: 'this_year',
      includeDetails: true,
    },
    availableFilters: ['dateRange', 'animal', 'details'],
    sections: [
      {
        id: 'animal_info',
        title: 'Información del Animal',
        type: 'text',
        dataSource: 'getAnimalInfo',
      },
      {
        id: 'timeline',
        title: 'Línea de Tiempo',
        type: 'table',
        dataSource: 'getAnimalTimeline',
      },
    ],
    supportedFormats: ['pdf'],
    color: '#F59E0B',
    bgColor: '#FFFBEB',
    estimatedTime: 2,
    popularity: 70,
  },
}

/**
 * Obtiene todos los templates disponibles
 */
export function getAllTemplates(): ReportTemplate[] {
  return Object.values(REPORT_TEMPLATES)
}

/**
 * Obtiene un template por ID
 */
export function getTemplateById(templateId: ReportTemplateId): ReportTemplate | undefined {
  return REPORT_TEMPLATES[templateId]
}

/**
 * Obtiene templates por categoría
 */
export function getTemplatesByCategory(category: string): ReportTemplate[] {
  return getAllTemplates().filter(t => t.category === category)
}

/**
 * Obtiene los templates más populares
 */
export function getPopularTemplates(limit: number = 4): ReportTemplate[] {
  return getAllTemplates()
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, limit)
}
