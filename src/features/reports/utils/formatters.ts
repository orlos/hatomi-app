/**
 * Report Utilities - Formatters
 * 
 * Funciones de formateo para reportes
 */

import type { DatePreset, ReportFilters } from '../types'

/**
 * Formatea un número con separadores de miles
 */
export function formatNumber(value: number): string {
  return value.toLocaleString('es-ES')
}

/**
 * Formatea un número decimal
 */
export function formatDecimal(value: number, decimals: number = 2): string {
  return value.toLocaleString('es-ES', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

/**
 * Formatea un porcentaje
 */
export function formatPercent(value: number, decimals: number = 1): string {
  return `${formatDecimal(value, decimals)}%`
}

/**
 * Formatea moneda
 */
export function formatCurrency(value: number, currency: string = 'COP'): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

/**
 * Formatea tamaño de archivo
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B'
  
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`
}

/**
 * Formatea fecha en formato corto
 */
export function formatDate(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  
  return d.toLocaleDateString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

/**
 * Formatea fecha en formato largo
 */
export function formatDateLong(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  
  return d.toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

/**
 * Formatea fecha y hora
 */
export function formatDateTime(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  
  return d.toLocaleString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

/**
 * Formatea rango de fechas
 */
export function formatDateRange(startDate: string, endDate: string): string {
  const start = new Date(startDate)
  const end = new Date(endDate)
  
  const startMonth = start.toLocaleDateString('es-ES', { month: 'short', year: 'numeric' })
  const endMonth = end.toLocaleDateString('es-ES', { month: 'short', year: 'numeric' })
  
  if (startMonth === endMonth) {
    return `${start.getDate()}-${end.getDate()} ${startMonth}`
  }
  
  return `${formatDate(start)} - ${formatDate(end)}`
}

/**
 * Formatea preset de fecha a texto legible
 */
export function formatDatePreset(preset: DatePreset): string {
  const presetLabels: Record<DatePreset, string> = {
    today: 'Hoy',
    yesterday: 'Ayer',
    this_week: 'Esta Semana',
    last_week: 'Semana Pasada',
    this_month: 'Este Mes',
    last_month: 'Mes Pasado',
    this_year: 'Este Año',
    custom: 'Personalizado',
  }
  
  return presetLabels[preset]
}

/**
 * Formatea filtros aplicados a texto legible
 */
export function formatAppliedFilters(filters: ReportFilters): string[] {
  const applied: string[] = []
  
  // Periodo
  if (filters.datePreset && filters.datePreset !== 'custom') {
    applied.push(formatDatePreset(filters.datePreset))
  } else {
    applied.push(formatDateRange(filters.startDate, filters.endDate))
  }
  
  // Categorías
  if (filters.categories && filters.categories.length > 0) {
    applied.push(`${filters.categories.length} categoría(s)`)
  }
  
  // Animales
  if (filters.animalIds && filters.animalIds.length > 0) {
    applied.push(`${filters.animalIds.length} animal(es)`)
  }
  
  return applied
}

/**
 * Formatea duración relativa (tiempo transcurrido)
 */
export function formatRelativeTime(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  const now = new Date()
  const diffMs = now.getTime() - d.getTime()
  const diffMins = Math.floor(diffMs / (1000 * 60))
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
  
  if (diffMins < 1) return 'Hace un momento'
  if (diffMins < 60) return `Hace ${diffMins} min`
  if (diffHours < 24) return `Hace ${diffHours}h`
  if (diffDays < 7) return `Hace ${diffDays}d`
  
  return formatDate(d)
}

/**
 * Formatea tiempo restante hasta expiración
 */
export function formatExpirationTime(expiresAt: string): string {
  const expires = new Date(expiresAt)
  const now = new Date()
  const diffMs = expires.getTime() - now.getTime()
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  
  if (diffMs < 0) return 'Expirado'
  if (diffDays > 7) return `${diffDays} días`
  if (diffDays > 0) return `${diffDays}d restantes`
  if (diffHours > 0) return `${diffHours}h restantes`
  
  return 'Expira pronto'
}

/**
 * Genera nombre de archivo para exportación
 */
export function generateExportFilename(
  templateName: string,
  format: string,
  _filters: ReportFilters
): string {
  const date = new Date()
  const dateStr = date.toISOString().split('T')[0]
  
  // Limpiar nombre del template
  const cleanName = templateName
    .toLowerCase()
    .replace(/\s+/g, '_')
    .replace(/[^a-z0-9_]/g, '')
  
  return `${cleanName}_${dateStr}.${format}`
}
