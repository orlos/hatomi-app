/**
 * Report Utilities - Validators
 * 
 * Funciones de validación para reportes
 */

import type { ReportFilters, CreateReportDTO } from '../types'

/**
 * Valida rango de fechas
 */
export function validateDateRange(startDate: string, endDate: string): { valid: boolean; error?: string } {
  const start = new Date(startDate)
  const end = new Date(endDate)
  
  // Validar formato
  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    return { valid: false, error: 'Formato de fecha inválido' }
  }
  
  // Validar orden
  if (end < start) {
    return { valid: false, error: 'La fecha de fin debe ser posterior a la fecha de inicio' }
  }
  
  // Validar rango máximo (1 año)
  const daysDiff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
  if (daysDiff > 365) {
    return { valid: false, error: 'El rango de fechas no puede exceder 1 año' }
  }
  
  // Validar que no sean fechas futuras
  const now = new Date()
  if (end > now) {
    return { valid: false, error: 'No se pueden seleccionar fechas futuras' }
  }
  
  return { valid: true }
}

/**
 * Valida filtros de reporte
 */
export function validateFilters(filters: ReportFilters): { valid: boolean; errors: string[] } {
  const errors: string[] = []
  
  // Validar fechas
  const dateValidation = validateDateRange(filters.startDate, filters.endDate)
  if (!dateValidation.valid && dateValidation.error) {
    errors.push(dateValidation.error)
  }
  
  // Validar arrays
  if (filters.animalIds && filters.animalIds.length > 100) {
    errors.push('No se pueden seleccionar más de 100 animales')
  }
  
  return {
    valid: errors.length === 0,
    errors,
  }
}

/**
 * Valida DTO de creación de reporte
 */
export function validateCreateReportDTO(dto: CreateReportDTO): { valid: boolean; errors: string[] } {
  const errors: string[] = []
  
  // Validar template
  if (!dto.templateId || dto.templateId.trim() === '') {
    errors.push('Debe seleccionar un template')
  }
  
  // Validar filtros
  const filterValidation = validateFilters(dto.filters)
  if (!filterValidation.valid) {
    errors.push(...filterValidation.errors)
  }
  
  // Validar formato de exportación
  const validFormats = ['pdf', 'csv', 'excel']
  if (!validFormats.includes(dto.exportFormat)) {
    errors.push('Formato de exportación inválido')
  }
  
  // Validar título si se proporciona
  if (dto.title && dto.title.length > 200) {
    errors.push('El título no puede exceder 200 caracteres')
  }
  
  return {
    valid: errors.length === 0,
    errors,
  }
}

/**
 * Valida días de expiración para compartir
 */
export function validateExpirationDays(days: number): { valid: boolean; error?: string } {
  if (days < 1) {
    return { valid: false, error: 'Los días de expiración deben ser al menos 1' }
  }
  
  if (days > 30) {
    return { valid: false, error: 'Los días de expiración no pueden exceder 30' }
  }
  
  return { valid: true }
}

/**
 * Verifica si un reporte ha expirado
 */
export function isReportExpired(expiresAt: string | undefined): boolean {
  if (!expiresAt) return false
  
  const expires = new Date(expiresAt)
  const now = new Date()
  
  return now > expires
}

/**
 * Verifica si un reporte está próximo a expirar (menos de 3 días)
 */
export function isReportExpiringSoon(expiresAt: string | undefined): boolean {
  if (!expiresAt) return false
  
  const expires = new Date(expiresAt)
  const now = new Date()
  const diffDays = Math.ceil((expires.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
  
  return diffDays > 0 && diffDays <= 3
}
