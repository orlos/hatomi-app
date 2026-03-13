/**
 * Health Module - Utility Functions
 * 
 * Helpers para el módulo de sanidad
 */

import { addDays, differenceInDays, format, isAfter, isBefore, parseISO } from 'date-fns'
import { es } from 'date-fns/locale'
import type {
  HealthEvent,
  HealthEventType,
  ScheduledEvent,
  Severity,
  MedicalProduct,
  WithdrawalInfo,
  HealthEventFilters,
  ScheduledEventFilters,
} from '../types'
import { ScheduledEventStatus } from '../types'

// ============================================
// Date Formatting
// ============================================

export function formatHealthEventDate(dateString: string): string {
  try {
    const date = parseISO(dateString)
    const now = new Date()
    const diffInDays = differenceInDays(now, date)

    if (diffInDays === 0) {
      return `Hoy ${format(date, 'HH:mm')}`
    }
    if (diffInDays === 1) {
      return `Ayer ${format(date, 'HH:mm')}`
    }
    if (diffInDays < 7) {
      return `Hace ${diffInDays} días`
    }
    if (diffInDays < 30) {
      const weeks = Math.floor(diffInDays / 7)
      return `Hace ${weeks} ${weeks === 1 ? 'semana' : 'semanas'}`
    }

    return format(date, 'd MMM yyyy', { locale: es })
  } catch {
    return dateString
  }
}

export function formatScheduledDate(dateString: string): string {
  try {
    const date = parseISO(dateString)
    const now = new Date()
    const diffInDays = differenceInDays(date, now)

    if (diffInDays === 0) {
      return 'Hoy'
    }
    if (diffInDays === 1) {
      return 'Mañana'
    }
    if (diffInDays === -1) {
      return 'Ayer (vencido)'
    }
    if (diffInDays < 0) {
      return `Hace ${Math.abs(diffInDays)} días (vencido)`
    }
    if (diffInDays < 7) {
      return `En ${diffInDays} días`
    }
    if (diffInDays < 30) {
      const weeks = Math.floor(diffInDays / 7)
      return `En ${weeks} ${weeks === 1 ? 'semana' : 'semanas'}`
    }

    return format(date, 'd MMM yyyy', { locale: es })
  } catch {
    return dateString
  }
}

export function formatFullDate(dateString: string): string {
  try {
    const date = parseISO(dateString)
    return format(date, "d 'de' MMMM 'de' yyyy", { locale: es })
  } catch {
    return dateString
  }
}

export function formatDateTime(dateString: string): string {
  try {
    const date = parseISO(dateString)
    return format(date, "d MMM yyyy 'a las' HH:mm", { locale: es })
  } catch {
    return dateString
  }
}

// ============================================
// Withdrawal Period Calculations
// ============================================

export function calculateWithdrawalEndDate(
  eventDate: string,
  product?: MedicalProduct
): string | null {
  if (!product) return null

  const maxPeriod = Math.max(
    product.withdrawalPeriodMeat || 0,
    product.withdrawalPeriodMilk || 0
  )

  if (maxPeriod === 0) return null

  try {
    const startDate = parseISO(eventDate)
    const endDate = addDays(startDate, maxPeriod)
    return endDate.toISOString()
  } catch {
    return null
  }
}

export function isInWithdrawal(withdrawalEndDate?: string): boolean {
  if (!withdrawalEndDate) return false

  try {
    const endDate = parseISO(withdrawalEndDate)
    const now = new Date()
    return isAfter(endDate, now)
  } catch {
    return false
  }
}

export function getWithdrawalDaysRemaining(withdrawalEndDate: string): number {
  try {
    const endDate = parseISO(withdrawalEndDate)
    const now = new Date()
    const days = differenceInDays(endDate, now)
    return Math.max(0, days)
  } catch {
    return 0
  }
}

export function getWithdrawalPercentComplete(
  eventDate: string,
  withdrawalEndDate: string
): number {
  try {
    const start = parseISO(eventDate)
    const end = parseISO(withdrawalEndDate)
    const now = new Date()

    const totalDays = differenceInDays(end, start)
    const elapsedDays = differenceInDays(now, start)

    if (totalDays === 0) return 100
    if (elapsedDays >= totalDays) return 100
    if (elapsedDays <= 0) return 0

    return Math.round((elapsedDays / totalDays) * 100)
  } catch {
    return 0
  }
}

// ============================================
// Severity Helpers
// ============================================

export function getSeverityColor(severity: Severity): string {
  const colors = {
    mild: 'text-green-600 bg-green-100 border-green-200',
    moderate: 'text-amber-600 bg-amber-100 border-amber-200',
    severe: 'text-orange-600 bg-orange-100 border-orange-200',
    critical: 'text-red-600 bg-red-100 border-red-200',
  }
  return colors[severity] || colors.mild
}

export function getSeverityIcon(severity: Severity): string {
  const icons = {
    mild: '🟢',
    moderate: '🟡',
    severe: '🟠',
    critical: '🔴',
  }
  return icons[severity] || '⚪'
}

// ============================================
// Event Type Helpers
// ============================================

export function getHealthEventTypeColor(type: HealthEventType): string {
  const colors = {
    vaccination: 'border-purple-500 bg-purple-50 text-purple-900',
    deworming: 'border-amber-500 bg-amber-50 text-amber-900',
    treatment: 'border-red-500 bg-red-50 text-red-900',
    diagnosis: 'border-blue-500 bg-blue-50 text-blue-900',
    other: 'border-gray-500 bg-gray-50 text-gray-900',
  }
  return colors[type] || colors.other
}

export function getHealthEventTypeIcon(type: HealthEventType): string {
  const icons = {
    vaccination: '💉',
    deworming: '🪱',
    treatment: '💊',
    diagnosis: '🩺',
    other: '📋',
  }
  return icons[type] || '📋'
}

// ============================================
// Scheduled Event Status
// ============================================

export function getScheduledEventStatus(
  _scheduledDate: string,
  dueDate: string,
  currentStatus: ScheduledEventStatus
): ScheduledEventStatus {
  if (
    currentStatus === ScheduledEventStatus.COMPLETED ||
    currentStatus === ScheduledEventStatus.CANCELLED
  ) {
    return currentStatus
  }

  try {
    const now = new Date()
    const due = parseISO(dueDate)

    if (isAfter(now, due)) {
      return ScheduledEventStatus.OVERDUE
    }

    return ScheduledEventStatus.PENDING
  } catch {
    return currentStatus
  }
}

export function isScheduledEventOverdue(scheduledEvent: ScheduledEvent): boolean {
  try {
    const now = new Date()
    const dueDate = parseISO(scheduledEvent.dueDate)
    return (
      isAfter(now, dueDate) &&
      scheduledEvent.status !== 'completed' &&
      scheduledEvent.status !== 'cancelled'
    )
  } catch {
    return false
  }
}

// ============================================
// Search & Filter
// ============================================

export function searchHealthEvents(
  events: HealthEvent[],
  query: string
): HealthEvent[] {
  if (!query.trim()) return events

  const lowerQuery = query.toLowerCase()

  return events.filter(
    (event) =>
      event.title.toLowerCase().includes(lowerQuery) ||
      event.animalIdentifier.toLowerCase().includes(lowerQuery) ||
      event.animalName?.toLowerCase().includes(lowerQuery) ||
      event.diagnosis?.toLowerCase().includes(lowerQuery) ||
      event.productName?.toLowerCase().includes(lowerQuery) ||
      event.notes?.toLowerCase().includes(lowerQuery)
  )
}

export function filterHealthEvents(
  events: HealthEvent[],
  filters: HealthEventFilters
): HealthEvent[] {
  let filtered = [...events]

  if (filters.animalId) {
    filtered = filtered.filter((e) => e.animalId === filters.animalId)
  }

  if (filters.type) {
    filtered = filtered.filter((e) => e.type === filters.type)
  }

  if (filters.category) {
    filtered = filtered.filter((e) => e.category === filters.category)
  }

  if (filters.startDate) {
    const startDate = parseISO(filters.startDate)
    filtered = filtered.filter((e) => {
      const eventDate = parseISO(e.eventDate)
      return isAfter(eventDate, startDate) || eventDate.getTime() === startDate.getTime()
    })
  }

  if (filters.endDate) {
    const endDate = parseISO(filters.endDate)
    filtered = filtered.filter((e) => {
      const eventDate = parseISO(e.eventDate)
      return isBefore(eventDate, endDate) || eventDate.getTime() === endDate.getTime()
    })
  }

  if (filters.productId) {
    filtered = filtered.filter((e) => e.productId === filters.productId)
  }

  if (filters.status) {
    filtered = filtered.filter((e) => e.status === filters.status)
  }

  if (filters.hasWithdrawal !== undefined) {
    filtered = filtered.filter((e) => {
      const hasWithdrawal = isInWithdrawal(e.withdrawalEndDate)
      return hasWithdrawal === filters.hasWithdrawal
    })
  }

  if (filters.search) {
    filtered = searchHealthEvents(filtered, filters.search)
  }

  return filtered
}

export function filterScheduledEvents(
  events: ScheduledEvent[],
  filters: ScheduledEventFilters
): ScheduledEvent[] {
  let filtered = [...events]

  if (filters.status) {
    filtered = filtered.filter((e) => e.status === filters.status)
  }

  if (filters.type) {
    filtered = filtered.filter((e) => e.type === filters.type)
  }

  if (filters.animalId) {
    filtered = filtered.filter((e) => e.animalId === filters.animalId)
  }

  if (filters.overdueOnly) {
    filtered = filtered.filter((e) => isScheduledEventOverdue(e))
  }

  return filtered
}

// ============================================
// Sorting
// ============================================

export function sortHealthEventsByDate(
  events: HealthEvent[],
  order: 'asc' | 'desc' = 'desc'
): HealthEvent[] {
  return [...events].sort((a, b) => {
    const dateA = parseISO(a.eventDate)
    const dateB = parseISO(b.eventDate)

    if (order === 'desc') {
      return dateB.getTime() - dateA.getTime()
    }
    return dateA.getTime() - dateB.getTime()
  })
}

export function sortScheduledEventsByDate(
  events: ScheduledEvent[],
  order: 'asc' | 'desc' = 'asc'
): ScheduledEvent[] {
  return [...events].sort((a, b) => {
    const dateA = parseISO(a.scheduledDate)
    const dateB = parseISO(b.scheduledDate)

    if (order === 'asc') {
      return dateA.getTime() - dateB.getTime()
    }
    return dateB.getTime() - dateA.getTime()
  })
}

// ============================================
// Statistics
// ============================================

export function groupEventsByType(events: HealthEvent[]): Record<HealthEventType, number> {
  const counts: Record<string, number> = {
    vaccination: 0,
    deworming: 0,
    treatment: 0,
    diagnosis: 0,
    other: 0,
  }

  events.forEach((event) => {
    counts[event.type] = (counts[event.type] || 0) + 1
  })

  return counts as Record<HealthEventType, number>
}

export function getAnimalsInWithdrawal(events: HealthEvent[]): WithdrawalInfo[] {
  const withdrawalMap = new Map<string, HealthEvent>()

  // Get most recent event with active withdrawal per animal
  events.forEach((event) => {
    if (event.withdrawalEndDate && isInWithdrawal(event.withdrawalEndDate)) {
      const existing = withdrawalMap.get(event.animalId)
      if (
        !existing ||
        parseISO(event.eventDate) > parseISO(existing.eventDate)
      ) {
        withdrawalMap.set(event.animalId, event)
      }
    }
  })

  // Convert to WithdrawalInfo
  return Array.from(withdrawalMap.values()).map((event) => ({
    animalId: event.animalId,
    animalIdentifier: event.animalIdentifier,
    animalName: event.animalName,
    healthEventId: event.id,
    eventType: event.type,
    eventTitle: event.title,
    productName: event.productName,
    withdrawalReason: `${getHealthEventTypeIcon(event.type)} ${event.title}`,
    withdrawalStartDate: event.eventDate,
    withdrawalEndDate: event.withdrawalEndDate!,
    daysRemaining: getWithdrawalDaysRemaining(event.withdrawalEndDate!),
    percentComplete: getWithdrawalPercentComplete(
      event.eventDate,
      event.withdrawalEndDate!
    ),
  }))
}

// ============================================
// Validation Helpers
// ============================================

export function canEditHealthEvent(event: HealthEvent, userRole?: string): boolean {
  // Admins y veterinarios pueden editar siempre
  if (userRole === 'admin' || userRole === 'veterinarian') {
    return true
  }

  // Usuarios normales solo pueden editar eventos de las últimas 24 horas
  try {
    const createdAt = parseISO(event.createdAt)
    const now = new Date()
    const hoursDiff = differenceInDays(now, createdAt) * 24

    return hoursDiff < 24
  } catch {
    return false
  }
}

export function requiresFollowUp(event: HealthEvent): boolean {
  return (
    event.followUpRequired ||
    event.severity === 'critical' ||
    event.severity === 'severe'
  )
}

// ============================================
// Display Helpers
// ============================================

export function formatCost(cost: number, currency: string = 'COP'): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
  }).format(cost)
}

export function formatDosage(dosage?: string, unit?: string): string {
  if (!dosage) return 'No especificado'
  if (unit) return `${dosage} ${unit}`
  return dosage
}

export function getWithdrawalBadgeColor(daysRemaining: number): string {
  if (daysRemaining <= 3) {
    return 'bg-red-100 text-red-800 border-red-200'
  }
  if (daysRemaining <= 7) {
    return 'bg-amber-100 text-amber-800 border-amber-200'
  }
  return 'bg-orange-100 text-orange-800 border-orange-200'
}
