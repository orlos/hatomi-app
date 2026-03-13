/**
 * Alert Service
 * 
 * CRUD de alertas + lógica de auto-resolución
 * TODO: Migrar a Amplify Gen 2 GraphQL
 */

import type {
  Alert,
  CreateAlertDTO,
  UpdateAlertDTO,
  ResolveAlertDTO,
  DismissAlertDTO,
  AlertFilters,
  AlertStats,
  AlertType,
} from '../types'
import {
  AlertStatus as AS,
  AlertSeverity as ASev,
  AlertCategory as AC,
  AlertType as AT,
  RelatedEntityType,
} from '../types'
import { calculateUrgencyScore } from '../utils'

// ============================================
// Mock Data Store
// ============================================

let mockAlerts: Alert[] = [
  {
    id: 'alert-001',
    companyId: 'company-1',
    type: AT.CALVING_IMMINENT,
    category: AC.REPRODUCTIVE,
    severity: ASev.CRITICAL,
    title: 'Parto inminente',
    message: 'Vaca #1018 (Luciana) parirá en 3 días',
    actionSuggested: 'Trasladar a potrero maternal, preparar área de parto',
    relatedEntityType: RelatedEntityType.ANIMAL,
    relatedEntityId: 'animal-001',
    relatedEntityName: 'Luciana #1018',
    triggeredAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // Hace 2 horas
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(), // En 3 días
    status: AS.ACTIVE,
    urgencyScore: 85,
    metadata: {
      animalId: 'animal-001',
      daysRemaining: 3,
      expectedCalvingDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'alert-002',
    companyId: 'company-1',
    type: AT.MASTITIS_SUSPECTED,
    category: AC.PRODUCTION,
    severity: ASev.CRITICAL,
    title: 'Mastitis sospechada',
    message: 'Vaca #1032 (Valentina) - Caída de producción del 40%',
    actionSuggested: 'Aislar animal, aplicar tratamiento intramamario',
    relatedEntityType: RelatedEntityType.ANIMAL,
    relatedEntityId: 'animal-003',
    relatedEntityName: 'Valentina #1032',
    triggeredAt: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(), // Hace 18 horas
    dueDate: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(), // En 6 horas
    status: AS.ACTIVE,
    urgencyScore: 88,
    metadata: {
      animalId: 'animal-003',
      currentLiters: 4.2,
      averageLiters: 7.0,
      dropPercentage: 40,
      quality: 'poor',
      abnormalities: ['grumos'],
    },
    createdAt: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'alert-003',
    companyId: 'company-1',
    type: AT.LOW_STOCK,
    category: AC.INVENTORY,
    severity: ASev.WARNING,
    title: 'Stock bajo',
    message: 'Ivermectina 1% - Actual: 45ml, Mínimo: 100ml',
    actionSuggested: 'Reabastecer inventario',
    relatedEntityType: RelatedEntityType.INVENTORY_ITEM,
    relatedEntityId: 'item-001',
    relatedEntityName: 'Ivermectina 1%',
    triggeredAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // Hace 5 días
    status: AS.ACTIVE,
    urgencyScore: 45,
    metadata: {
      itemId: 'item-001',
      currentStock: 45,
      minStock: 100,
      unit: 'ml',
    },
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'alert-004',
    companyId: 'company-1',
    type: AT.VACCINATION_DUE_SOON,
    category: AC.SANITARY,
    severity: ASev.WARNING,
    title: 'Vacunación próxima',
    message: '12 animales requieren vacuna antiaftosa en 7 días',
    actionSuggested: 'Programar jornada de vacunación',
    affectedCount: 12,
    affectedEntityIds: Array.from({ length: 12 }, (_, i) => `animal-${i + 10}`),
    triggeredAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // Hace 1 día
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // En 7 días
    status: AS.ACTIVE,
    urgencyScore: 42,
    metadata: {
      vaccineName: 'Antiaftosa',
      animalCount: 12,
    },
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'alert-005',
    companyId: 'company-1',
    type: AT.PRODUCTION_DROP,
    category: AC.PRODUCTION,
    severity: ASev.WARNING,
    title: 'Caída de producción',
    message: 'Vaca #1025 - Producción bajó 25% (últimos 7 días)',
    actionSuggested: 'Revisar alimentación y salud del animal',
    relatedEntityType: RelatedEntityType.ANIMAL,
    relatedEntityId: 'animal-005',
    relatedEntityName: 'Vaca #1025',
    triggeredAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    status: AS.ACKNOWLEDGED,
    acknowledgedBy: 'user-1',
    acknowledgedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    urgencyScore: 48,
    metadata: {
      currentAverage: 18.5,
      previousAverage: 24.7,
      dropPercentage: 25,
    },
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
  },
]

// ============================================
// CRUD Operations
// ============================================

/**
 * Obtiene todas las alertas con filtros
 */
export async function getAlerts(
  companyId: string,
  filters?: AlertFilters
): Promise<Alert[]> {
  await new Promise((resolve) => setTimeout(resolve, 100))
  
  let filtered = mockAlerts.filter((a) => a.companyId === companyId)
  
  if (!filters) return filtered
  
  // Filtro por status
  if (filters.status) {
    const statuses = Array.isArray(filters.status) ? filters.status : [filters.status]
    filtered = filtered.filter((a) => statuses.includes(a.status))
  }
  
  // Filtro por severity
  if (filters.severity) {
    const severities = Array.isArray(filters.severity) ? filters.severity : [filters.severity]
    filtered = filtered.filter((a) => severities.includes(a.severity))
  }
  
  // Filtro por category
  if (filters.category) {
    const categories = Array.isArray(filters.category) ? filters.category : [filters.category]
    filtered = filtered.filter((a) => categories.includes(a.category))
  }
  
  // Filtro por type
  if (filters.type) {
    const types = Array.isArray(filters.type) ? filters.type : [filters.type]
    filtered = filtered.filter((a) => types.includes(a.type))
  }
  
  // Filtro por entidad relacionada
  if (filters.relatedEntityType) {
    filtered = filtered.filter((a) => a.relatedEntityType === filters.relatedEntityType)
  }
  
  if (filters.relatedEntityId) {
    filtered = filtered.filter((a) => a.relatedEntityId === filters.relatedEntityId)
  }
  
  // Búsqueda de texto
  if (filters.search) {
    const search = filters.search.toLowerCase()
    filtered = filtered.filter(
      (a) =>
        a.title.toLowerCase().includes(search) ||
        a.message.toLowerCase().includes(search) ||
        a.relatedEntityName?.toLowerCase().includes(search)
    )
  }
  
  // Ordenar por urgencyScore descendente
  filtered.sort((a, b) => b.urgencyScore - a.urgencyScore)
  
  return filtered
}

/**
 * Obtiene una alerta por ID
 */
export async function getAlertById(id: string, companyId: string): Promise<Alert | null> {
  await new Promise((resolve) => setTimeout(resolve, 50))
  return mockAlerts.find((a) => a.id === id && a.companyId === companyId) || null
}

/**
 * Obtiene alertas activas
 */
export async function getActiveAlerts(companyId: string): Promise<Alert[]> {
  return getAlerts(companyId, { status: AS.ACTIVE })
}

/**
 * Obtiene alertas críticas activas
 */
export async function getCriticalAlerts(companyId: string): Promise<Alert[]> {
  return getAlerts(companyId, {
    status: AS.ACTIVE,
    severity: [ASev.URGENT, ASev.CRITICAL],
  })
}

/**
 * Obtiene estadísticas de alertas
 */
export async function getAlertStats(companyId: string): Promise<AlertStats> {
  await new Promise((resolve) => setTimeout(resolve, 100))
  
  const alerts = await getAlerts(companyId)
  
  const stats: AlertStats = {
    total: alerts.length,
    byStatus: {
      [AS.ACTIVE]: 0,
      [AS.ACKNOWLEDGED]: 0,
      [AS.RESOLVED]: 0,
      [AS.DISMISSED]: 0,
      [AS.EXPIRED]: 0,
    },
    bySeverity: {
      [ASev.URGENT]: 0,
      [ASev.CRITICAL]: 0,
      [ASev.WARNING]: 0,
      [ASev.INFO]: 0,
    },
    byCategory: {
      [AC.SANITARY]: 0,
      [AC.REPRODUCTIVE]: 0,
      [AC.PRODUCTION]: 0,
      [AC.INVENTORY]: 0,
      [AC.OPERATIONAL]: 0,
      [AC.FINANCIAL]: 0,
    },
  }
  
  for (const alert of alerts) {
    stats.byStatus[alert.status]++
    stats.bySeverity[alert.severity]++
    stats.byCategory[alert.category]++
  }
  
  // Calcular tiempo promedio de resolución
  const resolvedAlerts = alerts.filter((a) => a.status === AS.RESOLVED && a.resolvedAt)
  if (resolvedAlerts.length > 0) {
    const totalHours = resolvedAlerts.reduce((sum, alert) => {
      const created = new Date(alert.createdAt).getTime()
      const resolved = new Date(alert.resolvedAt!).getTime()
      return sum + (resolved - created) / (1000 * 60 * 60)
    }, 0)
    stats.averageResolutionTimeHours = totalHours / resolvedAlerts.length
  }
  
  // Calcular tasa de ignoradas
  const dismissedCount = stats.byStatus[AS.DISMISSED]
  stats.dismissalRate = alerts.length > 0 ? (dismissedCount / alerts.length) * 100 : 0
  
  return stats
}

/**
 * Crea una nueva alerta
 */
export async function createAlert(
  dto: CreateAlertDTO,
  companyId: string,
  userId?: string
): Promise<Alert> {
  await new Promise((resolve) => setTimeout(resolve, 100))
  
  const now = new Date().toISOString()
  
  const newAlert: Alert = {
    id: `alert-${Date.now()}`,
    companyId,
    ...dto,
    triggeredAt: now,
    status: AS.ACTIVE,
    urgencyScore: calculateUrgencyScore({
      severity: dto.severity,
      dueDate: dto.dueDate,
      triggeredAt: now,
    }),
    createdAt: now,
    updatedAt: now,
    createdBy: userId,
  }
  
  mockAlerts.push(newAlert)
  return newAlert
}

/**
 * Actualiza una alerta
 */
export async function updateAlert(
  id: string,
  dto: UpdateAlertDTO,
  companyId: string
): Promise<Alert> {
  await new Promise((resolve) => setTimeout(resolve, 100))
  
  const index = mockAlerts.findIndex((a) => a.id === id && a.companyId === companyId)
  if (index === -1) throw new Error('Alert not found')
  
  const alert = mockAlerts[index]
  const updated: Alert = {
    ...alert,
    ...dto,
    updatedAt: new Date().toISOString(),
  }
  
  // Recalcular urgencyScore si cambió severidad o dueDate
  if (dto.severity || dto.dueDate) {
    updated.urgencyScore = calculateUrgencyScore({
      severity: updated.severity,
      dueDate: updated.dueDate,
      triggeredAt: updated.triggeredAt,
    })
  }
  
  mockAlerts[index] = updated
  return updated
}

/**
 * Marca alerta como vista (acknowledge)
 */
export async function acknowledgeAlert(
  id: string,
  companyId: string,
  userId: string
): Promise<Alert> {
  await new Promise((resolve) => setTimeout(resolve, 100))
  
  const index = mockAlerts.findIndex((a) => a.id === id && a.companyId === companyId)
  if (index === -1) throw new Error('Alert not found')
  
  const alert = mockAlerts[index]
  if (alert.status !== AS.ACTIVE) {
    throw new Error('Only active alerts can be acknowledged')
  }
  
  const updated: Alert = {
    ...alert,
    status: AS.ACKNOWLEDGED,
    acknowledgedBy: userId,
    acknowledgedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  
  mockAlerts[index] = updated
  return updated
}

/**
 * Resuelve una alerta
 */
export async function resolveAlert(
  id: string,
  dto: ResolveAlertDTO,
  companyId: string,
  userId: string
): Promise<Alert> {
  await new Promise((resolve) => setTimeout(resolve, 100))
  
  const index = mockAlerts.findIndex((a) => a.id === id && a.companyId === companyId)
  if (index === -1) throw new Error('Alert not found')
  
  const alert = mockAlerts[index]
  
  const updated: Alert = {
    ...alert,
    status: AS.RESOLVED,
    resolvedBy: userId,
    resolvedAt: new Date().toISOString(),
    resolution: dto.resolution,
    updatedAt: new Date().toISOString(),
  }
  
  mockAlerts[index] = updated
  
  // TODO: Si createRelatedEvent = true, crear evento automático
  
  return updated
}

/**
 * Ignora una alerta (dismiss)
 */
export async function dismissAlert(
  id: string,
  dto: DismissAlertDTO,
  companyId: string,
  userId: string
): Promise<Alert> {
  await new Promise((resolve) => setTimeout(resolve, 100))
  
  const index = mockAlerts.findIndex((a) => a.id === id && a.companyId === companyId)
  if (index === -1) throw new Error('Alert not found')
  
  const alert = mockAlerts[index]
  
  const updated: Alert = {
    ...alert,
    status: AS.DISMISSED,
    dismissedBy: userId,
    dismissedAt: new Date().toISOString(),
    dismissalReason: dto.dismissalReason,
    updatedAt: new Date().toISOString(),
  }
  
  mockAlerts[index] = updated
  return updated
}

/**
 * Elimina una alerta (soft delete)
 */
export async function deleteAlert(id: string, companyId: string): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 100))
  
  const index = mockAlerts.findIndex((a) => a.id === id && a.companyId === companyId)
  if (index === -1) throw new Error('Alert not found')
  
  mockAlerts.splice(index, 1)
}

/**
 * Auto-resuelve alertas basado en condiciones
 */
export async function autoResolveAlerts(
  companyId: string,
  type: AlertType,
  relatedEntityId: string,
  resolution: string
): Promise<number> {
  await new Promise((resolve) => setTimeout(resolve, 100))
  
  const alertsToResolve = mockAlerts.filter(
    (a) =>
      a.companyId === companyId &&
      a.type === type &&
      a.relatedEntityId === relatedEntityId &&
      a.status === AS.ACTIVE
  )
  
  for (const alert of alertsToResolve) {
    await resolveAlert(
      alert.id,
      { resolution },
      companyId,
      'system'
    )
  }
  
  return alertsToResolve.length
}

/**
 * Marca alertas vencidas como expiradas (job diario)
 */
export async function expireOverdueAlerts(companyId: string): Promise<number> {
  await new Promise((resolve) => setTimeout(resolve, 100))
  
  const now = new Date()
  let expiredCount = 0
  
  for (const alert of mockAlerts) {
    if (
      alert.companyId === companyId &&
      alert.status === AS.ACTIVE &&
      alert.expiresAt &&
      new Date(alert.expiresAt) < now
    ) {
      const index = mockAlerts.findIndex((a) => a.id === alert.id)
      if (index !== -1) {
        mockAlerts[index] = {
          ...alert,
          status: AS.EXPIRED,
          updatedAt: now.toISOString(),
        }
        expiredCount++
      }
    }
  }
  
  return expiredCount
}

// ============================================
// Mock Data Utilities
// ============================================

export function resetMockAlerts() {
  mockAlerts = []
}

export function addMockAlerts(alerts: Alert[]) {
  mockAlerts.push(...alerts)
}
