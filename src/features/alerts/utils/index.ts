/**
 * Alerts Module - Utilities
 * 
 * Funciones utilitarias para cálculos y formateo
 */

import { differenceInDays, differenceInHours, format, formatDistanceToNow } from 'date-fns'
import { es } from 'date-fns/locale'
import type { AlertSeverity, AlertCategory, AlertType } from '../types'
import {
  AlertSeverity as ASev,
  URGENCY_SCORE_THRESHOLDS,
  ALERT_SEVERITY_LABELS,
  ALERT_CATEGORY_LABELS,
  ALERT_TYPE_LABELS,
} from '../types'

// ============================================
// Urgency Score Calculation
// ============================================

interface UrgencyScoreInput {
  severity: AlertSeverity
  dueDate?: string
  triggeredAt: string
}

/**
 * Calcula el score de urgencia combinando severidad + tiempo restante
 * Score: 0-100 (mayor = más urgente)
 */
export function calculateUrgencyScore(input: UrgencyScoreInput): number {
  let baseScore = 0
  
  // Severidad base
  switch (input.severity) {
    case ASev.URGENT:
      baseScore = 90
      break
    case ASev.CRITICAL:
      baseScore = 70
      break
    case ASev.WARNING:
      baseScore = 40
      break
    case ASev.INFO:
      baseScore = 10
      break
  }
  
  // Ajuste por tiempo restante
  if (input.dueDate) {
    const now = new Date()
    const due = new Date(input.dueDate)
    const daysRemaining = differenceInDays(due, now)
    const hoursRemaining = differenceInHours(due, now)
    
    if (daysRemaining < 0) {
      // Ya venció
      baseScore += 10
    } else if (hoursRemaining <= 6) {
      // Vence en menos de 6 horas
      baseScore += 8
    } else if (hoursRemaining <= 24) {
      // Vence hoy
      baseScore += 6
    } else if (daysRemaining <= 1) {
      // Vence mañana
      baseScore += 5
    } else if (daysRemaining <= 3) {
      // Vence en 2-3 días
      baseScore += 3
    } else if (daysRemaining <= 7) {
      // Vence esta semana
      baseScore += 1
    }
  }
  
  // Factor de antigüedad (alertas más antiguas son más urgentes)
  const triggered = new Date(input.triggeredAt)
  const daysSinceTriggered = differenceInDays(new Date(), triggered)
  
  if (daysSinceTriggered >= 7) {
    baseScore += 5 // Lleva más de una semana sin atención
  } else if (daysSinceTriggered >= 3) {
    baseScore += 2
  }
  
  return Math.min(100, baseScore)
}

/**
 * Devuelve nivel de urgencia basado en score
 */
export function getUrgencyLevel(score: number): 'urgent' | 'high' | 'medium' | 'low' {
  if (score >= URGENCY_SCORE_THRESHOLDS.URGENT) return 'urgent'
  if (score >= URGENCY_SCORE_THRESHOLDS.CRITICAL) return 'high'
  if (score >= URGENCY_SCORE_THRESHOLDS.WARNING) return 'medium'
  return 'low'
}

// ============================================
// Formateo
// ============================================

/**
 * Formatea fecha de alerta de manera relativa
 */
export function formatAlertDate(date: string): string {
  try {
    return formatDistanceToNow(new Date(date), { addSuffix: true, locale: es })
  } catch {
    return format(new Date(date), 'dd/MM/yyyy HH:mm')
  }
}

/**
 * Formatea fecha límite (dueDate)
 */
export function formatDueDate(dueDate: string): {
  text: string
  isOverdue: boolean
  daysRemaining: number
} {
  const now = new Date()
  const due = new Date(dueDate)
  const daysRemaining = differenceInDays(due, now)
  const isOverdue = daysRemaining < 0
  
  let text = ''
  if (isOverdue) {
    text = `Vencida hace ${Math.abs(daysRemaining)} días`
  } else if (daysRemaining === 0) {
    text = 'Vence hoy'
  } else if (daysRemaining === 1) {
    text = 'Vence mañana'
  } else if (daysRemaining <= 7) {
    text = `Vence en ${daysRemaining} días`
  } else {
    text = format(due, 'dd/MM/yyyy', { locale: es })
  }
  
  return { text, isOverdue, daysRemaining }
}

/**
 * Obtiene color de severidad
 */
export function getSeverityColor(severity: AlertSeverity): {
  bg: string
  border: string
  text: string
  badge: string
} {
  switch (severity) {
    case ASev.URGENT:
      return {
        bg: 'bg-red-50',
        border: 'border-red-200',
        text: 'text-red-900',
        badge: 'bg-red-100 text-red-700',
      }
    case ASev.CRITICAL:
      return {
        bg: 'bg-orange-50',
        border: 'border-orange-200',
        text: 'text-orange-900',
        badge: 'bg-orange-100 text-orange-700',
      }
    case ASev.WARNING:
      return {
        bg: 'bg-yellow-50',
        border: 'border-yellow-200',
        text: 'text-yellow-900',
        badge: 'bg-yellow-100 text-yellow-700',
      }
    case ASev.INFO:
      return {
        bg: 'bg-blue-50',
        border: 'border-blue-200',
        text: 'text-blue-900',
        badge: 'bg-blue-100 text-blue-700',
      }
  }
}

/**
 * Obtiene icono de categoría
 */
export function getCategoryIcon(category: AlertCategory): string {
  switch (category) {
    case 'sanitary':
      return '💉'
    case 'reproductive':
      return '🐄'
    case 'production':
      return '🍼'
    case 'inventory':
      return '📦'
    case 'operational':
      return '⚙️'
    case 'financial':
      return '💰'
    default:
      return '🔔'
  }
}

/**
 * Obtiene etiqueta legible de un tipo de alerta
 */
export function getAlertTypeLabel(type: AlertType): string {
  return ALERT_TYPE_LABELS[type] || type
}

/**
 * Obtiene etiqueta legible de categoría
 */
export function getAlertCategoryLabel(category: AlertCategory): string {
  return ALERT_CATEGORY_LABELS[category] || category
}

/**
 * Obtiene etiqueta legible de severidad
 */
export function getAlertSeverityLabel(severity: AlertSeverity): string {
  return ALERT_SEVERITY_LABELS[severity] || severity
}

// ============================================
// Exportar todo
// ============================================

export {
  ALERT_CATEGORY_LABELS,
  ALERT_TYPE_LABELS,
  ALERT_SEVERITY_LABELS,
} from '../types'
