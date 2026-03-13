/**
 * Movement Module Utilities
 * 
 * Funciones auxiliares para el módulo de movimientos
 */

import { format, formatDistanceToNow, parseISO, differenceInDays } from 'date-fns'
import { es } from 'date-fns/locale'
import {
  Movement,
  Pasture,
  PastureCapacityStatus,
  MovementType,
  MovementStatus,
  Location,
  MOVEMENT_TYPE_LABELS,
  MOVEMENT_STATUS_LABELS,
  MOVEMENT_REASON_LABELS,
  PASTURE_STATUS_LABELS,
  HERD_PURPOSE_LABELS,
  MOVEMENT_LIMITS,
} from '../types'

// ============================================
// FORMATTERS - FECHAS
// ============================================

/**
 * Formatea fecha de movimiento de forma amigable
 * @example "hace 2 horas", "ayer 14:30", "20 Mar 14:30"
 */
export function formatMovementDate(dateString: string): string {
  const date = parseISO(dateString)
  const now = new Date()
  const diffDays = differenceInDays(now, date)

  if (diffDays === 0) {
    // Hoy: "hace X tiempo"
    return formatDistanceToNow(date, { locale: es, addSuffix: true })
  } else if (diffDays === 1) {
    // Ayer: "ayer 14:30"
    return `ayer ${format(date, 'HH:mm')}`
  } else if (diffDays < 7) {
    // Esta semana: "lunes 14:30"
    return format(date, "EEEE HH:mm", { locale: es })
  } else {
    // Hace más de una semana: "20 Mar 14:30"
    return format(date, 'd MMM HH:mm', { locale: es })
  }
}

/**
 * Formatea fecha completa para detalle
 * @example "20 de marzo de 2026, 14:30"
 */
export function formatMovementDateFull(dateString: string): string {
  const date = parseISO(dateString)
  return format(date, "d 'de' MMMM 'de' yyyy, HH:mm", { locale: es })
}

// ============================================
// FORMATTERS - UBICACIONES
// ============================================

/**
 * Formatea ubicación completa (finca + potrero + hato)
 */
export function formatLocation(location: Location): string {
  const parts: string[] = []

  if (location.farmName) {
    parts.push(`🏡 ${location.farmName}`)
  }
  if (location.pastureName) {
    parts.push(`🌾 ${location.pastureName}`)
  }
  if (location.herdName) {
    parts.push(`🐮 ${location.herdName}`)
  }

  return parts.join(' • ') || 'Sin ubicación'
}

/**
 * Formatea ubicación corta (solo último nivel)
 */
export function formatLocationShort(location: Location): string {
  if (location.pastureName) {
    return `🌾 ${location.pastureName}`
  }
  if (location.herdName) {
    return `🐮 ${location.herdName}`
  }
  if (location.farmName) {
    return `🏡 ${location.farmName}`
  }
  return 'Sin ubicación'
}

/**
 * Formatea resumen de movimiento para card
 */
export function formatMovementSummary(movement: Movement): {
  title: string
  subtitle: string
  origin: string
  destination: string
} {
  const animalText = movement.animalCount === 1
    ? `🐄 ${movement.animalIds[0]}` // TODO: Obtener identifier del animal
    : `🐄 ${movement.animalCount} animales`

  const origin = formatLocation({
    farmId: movement.originFarmId,
    farmName: movement.originFarmName,
    pastureId: movement.originPastureId,
    pastureName: movement.originPastureName,
    herdId: movement.originHerdId,
    herdName: movement.originHerdName,
  })

  const destination = formatLocation({
    farmId: movement.destinationFarmId,
    farmName: movement.destinationFarmName,
    pastureId: movement.destinationPastureId,
    pastureName: movement.destinationPastureName,
    herdId: movement.destinationHerdId,
    herdName: movement.destinationHerdName,
  })

  return {
    title: animalText,
    subtitle: MOVEMENT_TYPE_LABELS[movement.type],
    origin,
    destination,
  }
}

// ============================================
// CAPACITY HELPERS
// ============================================

/**
 * Calcula nivel de capacidad de un potrero
 */
export function calculateCapacityLevel(
  currentLoad: number,
  capacity: number
): 'ok' | 'warning' | 'critical' | 'full' {
  const percentage = (currentLoad / capacity) * 100

  if (percentage >= 100) return 'full'
  if (percentage >= 90) return 'critical'
  if (percentage >= 70) return 'warning'
  return 'ok'
}

/**
 * Calcula estado de capacidad completo
 */
export function calculateCapacityStatus(pasture: Pasture): PastureCapacityStatus {
  const percentage = (pasture.currentLoad / pasture.capacity) * 100
  const level = calculateCapacityLevel(pasture.currentLoad, pasture.capacity)
  const availableSpace = pasture.capacity - pasture.currentLoad

  return {
    pastureId: pasture.id,
    pastureName: pasture.name,
    currentLoad: pasture.currentLoad,
    capacity: pasture.capacity,
    percentage: Math.round(percentage),
    level,
    availableSpace,
  }
}

/**
 * Formatea capacidad para mostrar
 * @example "23/50 • 46%"
 */
export function formatCapacity(currentLoad: number, capacity: number): string {
  const percentage = Math.round((currentLoad / capacity) * 100)
  return `${currentLoad}/${capacity} • ${percentage}%`
}

/**
 * Obtiene emoji según nivel de capacidad
 */
export function getCapacityEmoji(level: 'ok' | 'warning' | 'critical' | 'full'): string {
  const emojis = {
    ok: '🟢',
    warning: '🟡',
    critical: '🔴',
    full: '🔴',
  }
  return emojis[level]
}

/**
 * Obtiene mensaje según nivel de capacidad
 */
export function getCapacityMessage(level: 'ok' | 'warning' | 'critical' | 'full'): string {
  const messages = {
    ok: 'Capacidad normal',
    warning: 'Cerca de capacidad máxima',
    critical: 'Capacidad crítica',
    full: 'CAPACIDAD MÁXIMA ALCANZADA',
  }
  return messages[level]
}

// ============================================
// VALIDATION HELPERS
// ============================================

/**
 * Verifica si un movimiento puede ser revertido
 */
export function canReverseMovement(movement: Movement): {
  allowed: boolean
  reason?: string
} {
  // Ya está revertido
  if (movement.status === MovementStatus.REVERSED) {
    return { allowed: false, reason: 'Este movimiento ya fue revertido' }
  }

  // Fuera de ventana de reversión
  const daysSince = differenceInDays(new Date(), parseISO(movement.executedAt))
  if (daysSince > MOVEMENT_LIMITS.REVERSAL_WINDOW_DAYS) {
    return {
      allowed: false,
      reason: `Solo se pueden reversar movimientos de los últimos ${MOVEMENT_LIMITS.REVERSAL_WINDOW_DAYS} días`,
    }
  }

  return { allowed: true }
}

/**
 * Verifica si un movimiento puede ser editado
 */
export function canEditMovement(movement: Movement): {
  allowed: boolean
  reason?: string
} {
  // Movimiento revertido no se puede editar
  if (movement.status === MovementStatus.REVERSED) {
    return { allowed: false, reason: 'No se pueden editar movimientos revertidos' }
  }

  // Fuera de ventana de edición
  const hoursSince = differenceInDays(new Date(), parseISO(movement.executedAt)) * 24
  if (hoursSince > MOVEMENT_LIMITS.EDIT_WINDOW_HOURS) {
    return {
      allowed: false,
      reason: `Solo se pueden editar movimientos de las últimas ${MOVEMENT_LIMITS.EDIT_WINDOW_HOURS} horas`,
    }
  }

  return { allowed: true }
}

/**
 * Valida que la fecha de movimiento sea válida
 */
export function validateMovementDate(
  dateString: string,
  animalBirthDate?: string
): { valid: boolean; error?: string } {
  const date = parseISO(dateString)
  const now = new Date()

  // No permitir fechas futuras
  if (date > now) {
    return { valid: false, error: 'No se pueden registrar movimientos futuros' }
  }

  // No permitir fechas antes del nacimiento del animal
  if (animalBirthDate) {
    const birthDate = parseISO(animalBirthDate)
    if (date < birthDate) {
      return { valid: false, error: 'El movimiento no puede ser antes del nacimiento del animal' }
    }
  }

  return { valid: true }
}

// ============================================
// FILTERING & SORTING
// ============================================

/**
 * Ordena movimientos por fecha (más recientes primero)
 */
export function sortMovementsByDate(movements: Movement[]): Movement[] {
  return [...movements].sort((a, b) => {
    return parseISO(b.executedAt).getTime() - parseISO(a.executedAt).getTime()
  })
}

/**
 * Filtra movimientos por rango de fechas
 */
export function filterMovementsByDateRange(
  movements: Movement[],
  fromDate?: string,
  toDate?: string
): Movement[] {
  let filtered = movements

  if (fromDate) {
    const from = parseISO(fromDate)
    filtered = filtered.filter(m => parseISO(m.executedAt) >= from)
  }

  if (toDate) {
    const to = parseISO(toDate)
    filtered = filtered.filter(m => parseISO(m.executedAt) <= to)
  }

  return filtered
}

/**
 * Filtra potreros con espacio disponible
 */
export function filterPasturesWithSpace(pastures: Pasture[]): Pasture[] {
  return pastures.filter(p => p.currentLoad < p.capacity)
}

/**
 * Ordena potreros por capacidad disponible (más espacio primero)
 */
export function sortPasturesByAvailableSpace(pastures: Pasture[]): Pasture[] {
  return [...pastures].sort((a, b) => {
    const spaceA = a.capacity - a.currentLoad
    const spaceB = b.capacity - b.currentLoad
    return spaceB - spaceA
  })
}

// ============================================
// SEARCH HELPERS
// ============================================

/**
 * Busca en texto (notas, razones, nombres)
 */
export function searchInText(text: string, query: string): boolean {
  if (!query) return true
  const normalizedText = text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  const normalizedQuery = query.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  return normalizedText.includes(normalizedQuery)
}

/**
 * Filtra movimientos por búsqueda de texto
 */
export function searchMovements(movements: Movement[], query: string): Movement[] {
  if (!query) return movements

  return movements.filter(movement => {
    // Buscar en notas
    if (movement.notes && searchInText(movement.notes, query)) return true
    
    // Buscar en motivo
    if (movement.reason && searchInText(movement.reason, query)) return true
    
    // Buscar en nombres de ubicaciones
    if (movement.originPastureName && searchInText(movement.originPastureName, query)) return true
    if (movement.destinationPastureName && searchInText(movement.destinationPastureName, query)) return true
    if (movement.originFarmName && searchInText(movement.originFarmName, query)) return true
    if (movement.destinationFarmName && searchInText(movement.destinationFarmName, query)) return true

    return false
  })
}

// ============================================
// STATISTICS HELPERS
// ============================================

/**
 * Calcula estadísticas básicas de movimientos
 */
export function calculateMovementStats(movements: Movement[]) {
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
  const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000)

  return {
    total: movements.length,
    today: movements.filter(m => parseISO(m.executedAt) >= today).length,
    thisWeek: movements.filter(m => parseISO(m.executedAt) >= weekAgo).length,
    thisMonth: movements.filter(m => parseISO(m.executedAt) >= monthAgo).length,
    animalsMoved: movements.reduce((sum, m) => sum + m.animalCount, 0),
  }
}

/**
 * Agrupa movimientos por tipo
 */
export function groupMovementsByType(movements: Movement[]): Record<MovementType, number> {
  const groups = {
    [MovementType.PASTURE]: 0,
    [MovementType.FARM]: 0,
    [MovementType.HERD_IN]: 0,
    [MovementType.HERD_OUT]: 0,
  }

  movements.forEach(m => {
    groups[m.type]++
  })

  return groups
}

// ============================================
// DISPLAY HELPERS
// ============================================

/**
 * Obtiene color para tipo de movimiento
 */
export function getMovementTypeColor(type: MovementType): string {
  const colors = {
    [MovementType.PASTURE]: 'text-green-600 bg-green-50',
    [MovementType.FARM]: 'text-blue-600 bg-blue-50',
    [MovementType.HERD_IN]: 'text-purple-600 bg-purple-50',
    [MovementType.HERD_OUT]: 'text-amber-600 bg-amber-50',
  }
  return colors[type]
}

/**
 * Obtiene color para estado de movimiento
 */
export function getMovementStatusColor(status: MovementStatus): string {
  const colors = {
    [MovementStatus.COMPLETED]: 'text-green-600 bg-green-50',
    [MovementStatus.REVERSED]: 'text-gray-600 bg-gray-50',
  }
  return colors[status]
}

/**
 * Genera ID corto para mostrar
 */
export function formatMovementId(id: string): string {
  return `MOV-${id.slice(0, 8).toUpperCase()}`
}
