/**
 * Alert Service
 * 
 * Generación y gestión de alertas de producción
 * RN-03: Alertas automáticas
 */

import type { ProductionAlert, AlertType, AlertSeverity } from '../types'
import { DEFAULT_DROP_THRESHOLD, AlertType as AT, AlertSeverity as AS } from '../types'
import { getRecentProduction } from './daily-production-service'
import { getCurrentLactationCycle, getCyclesNearDryDate } from './lactation-cycle-service'
import { getMilkRecords } from './milk-record-service'
import { detectProductionDrop } from '../utils'

// ============================================
// Mock Data Store
// ============================================

let mockAlerts: ProductionAlert[] = [
  {
    id: 'alert-001',
    companyId: 'company-1',
    animalId: 'animal-003',
    type: AT.MASTITIS_SUSPECTED,
    severity: AS.CRITICAL,
    message: 'Posible mastitis detectada - Revisar animal inmediatamente',
    details: JSON.stringify({
      abnormalities: ['bloody', 'mastitis_suspected'],
      quality: 'poor',
      liters: 5.2,
      date: '2024-01-16',
    }),
    acknowledged: false,
    resolved: false,
    createdAt: '2024-01-16T07:05:00.000Z',
    updatedAt: '2024-01-16T07:05:00.000Z',
  },
  {
    id: 'alert-002',
    companyId: 'company-1',
    animalId: 'animal-001',
    type: AT.PRODUCTION_DROP,
    severity: AS.WARNING,
    message: 'Caída de producción del 15% detectada',
    details: JSON.stringify({
      currentLiters: 21.3,
      averageLiters: 25.0,
      dropPercentage: 15,
      date: '2024-01-16',
    }),
    acknowledged: false,
    resolved: false,
    createdAt: '2024-01-16T15:10:00.000Z',
    updatedAt: '2024-01-16T15:10:00.000Z',
  },
]

// ============================================
// Alert Generation
// ============================================

/**
 * Genera alertas automáticas para un animal
 * Se llama al crear nuevos registros
 */
export async function generateAlertsForAnimal(
  animalId: string,
  companyId: string,
  userId: string
): Promise<ProductionAlert[]> {
  const alerts: ProductionAlert[] = []

  // RN-03: Verificar caída de producción
  const productionAlert = await checkProductionDrop(animalId, companyId)
  if (productionAlert) {
    alerts.push(productionAlert)
  }

  // RN-03: Verificar mastitis
  const mastitisAlert = await checkMastitis(animalId, companyId)
  if (mastitisAlert) {
    alerts.push(mastitisAlert)
  }

  // RN-04: Verificar fecha de secado cercana
  const dryDateAlert = await checkDryDateApproaching(animalId, companyId)
  if (dryDateAlert) {
    alerts.push(dryDateAlert)
  }

  // Guardar alertas nuevas
  for (const alert of alerts) {
    await createAlert(alert, companyId)
  }

  return alerts
}

/**
 * Verifica caída de producción
 * RN-03: Alerta si < (Promedio × 0.8)
 */
async function checkProductionDrop(
  animalId: string,
  companyId: string
): Promise<ProductionAlert | null> {
  // Obtener producción últimos 7 días
  const { daily, average } = await getRecentProduction(companyId, 7, animalId)

  if (daily.length < 3) return null // Necesita al menos 3 días de datos

  // Producción de hoy
  const today = daily[0]
  const drop = detectProductionDrop(today.totalLiters, average, DEFAULT_DROP_THRESHOLD)

  if (!drop) return null

  const dropPercentage = ((average - today.totalLiters) / average) * 100

  // Verificar si ya existe alerta reciente
  const existingAlert = mockAlerts.find(
    (a) =>
      a.animalId === animalId &&
      a.type === 'production_drop' &&
      !a.resolved &&
      new Date(a.createdAt).toISOString().split('T')[0] === today.date
  )

  if (existingAlert) return null

  return {
    id: `alert-${Date.now()}`,
    companyId,
    animalId,
    type: AT.PRODUCTION_DROP,
    severity: dropPercentage > 30 ? AS.CRITICAL : AS.WARNING,
    message: `Caída de producción del ${dropPercentage.toFixed(0)}% detectada`,
    details: JSON.stringify({
      currentLiters: today.totalLiters,
      averageLiters: average,
      dropPercentage,
      date: today.date,
    }),
    acknowledged: false,
    resolved: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
}

/**
 * Verifica sospecha de mastitis
 * RN-03: Detectar anormalidades + calidad mala
 */
async function checkMastitis(
  animalId: string,
  companyId: string
): Promise<ProductionAlert | null> {
  // Obtener registros recientes (últimos 2 días)
  const endDate = new Date().toISOString().split('T')[0]
  const startDate = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split('T')[0]

  const records = await getMilkRecords(companyId, {
    animalId,
    startDate,
    endDate,
  })

  // Buscar registros con mastitis sospechada
  const mastitisRecords = records.filter(
    (r) => r.abnormalities?.includes('mastitis_suspected') && r.quality === 'poor'
  )

  if (mastitisRecords.length === 0) return null

  const latestRecord = mastitisRecords[0]

  // Verificar si ya existe alerta
  const existingAlert = mockAlerts.find(
    (a) =>
      a.animalId === animalId &&
      a.type === 'mastitis_suspected' &&
      !a.resolved &&
      new Date(a.createdAt).toISOString().split('T')[0] === latestRecord.eventDate
  )

  if (existingAlert) return null

  return {
    id: `alert-${Date.now()}`,
    companyId,
    animalId,
    type: AT.MASTITIS_SUSPECTED,
    severity: AS.CRITICAL,
    message: 'Posible mastitis detectada - Revisar animal inmediatamente',
    details: JSON.stringify({
      abnormalities: latestRecord.abnormalities,
      quality: latestRecord.quality,
      liters: latestRecord.liters,
      date: latestRecord.eventDate,
    }),
    acknowledged: false,
    resolved: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
}

/**
 * Verifica fecha de secado cercana
 * RN-04: Alertar 30 y 7 días antes
 */
async function checkDryDateApproaching(
  animalId: string,
  companyId: string
): Promise<ProductionAlert | null> {
  const cycle = await getCurrentLactationCycle(animalId, companyId)
  if (!cycle || !cycle.expectedDryDate) return null

  const today = new Date()
  const dryDate = new Date(cycle.expectedDryDate)
  const daysUntilDry = Math.ceil((dryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

  // Solo alertar en 30 y 7 días
  if (daysUntilDry !== 30 && daysUntilDry !== 7 && daysUntilDry > 0) return null

  // Verificar si ya existe alerta
  const existingAlert = mockAlerts.find(
    (a) =>
      a.animalId === animalId &&
      a.type === 'dry_date_approaching' &&
      !a.resolved &&
      new Date(a.createdAt).toISOString().split('T')[0] === today.toISOString().split('T')[0]
  )

  if (existingAlert) return null

  return {
    id: `alert-${Date.now()}`,
    companyId,
    animalId,
    type: AT.DRY_DATE_APPROACHING,
    severity: daysUntilDry <= 7 ? AS.WARNING : AS.INFO,
    message: `Fecha de secado en ${daysUntilDry} días`,
    details: JSON.stringify({
      expectedDryDate: cycle.expectedDryDate,
      daysUntilDry,
      currentDIM: cycle.daysInMilk,
    }),
    acknowledged: false,
    resolved: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
}

// ============================================
// CRUD Operations
// ============================================

/**
 * Obtiene todas las alertas con filtros
 */
export async function getAlerts(
  companyId: string,
  animalId?: string,
  type?: AlertType,
  severity?: AlertSeverity,
  acknowledged?: boolean,
  resolved?: boolean
): Promise<ProductionAlert[]> {
  await new Promise((resolve) => setTimeout(resolve, 50))

  let filtered = mockAlerts.filter((a) => a.companyId === companyId)

  if (animalId) {
    filtered = filtered.filter((a) => a.animalId === animalId)
  }

  if (type) {
    filtered = filtered.filter((a) => a.type === type)
  }

  if (severity) {
    filtered = filtered.filter((a) => a.severity === severity)
  }

  if (acknowledged !== undefined) {
    filtered = filtered.filter((a) => a.acknowledged === acknowledged)
  }

  if (resolved !== undefined) {
    filtered = filtered.filter((a) => a.resolved === resolved)
  }

  return filtered.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

/**
 * Obtiene alertas activas (no resueltas)
 */
export async function getActiveAlerts(companyId: string): Promise<ProductionAlert[]> {
  return getAlerts(companyId, undefined, undefined, undefined, undefined, false)
}

/**
 * Obtiene alertas críticas activas
 */
export async function getCriticalAlerts(companyId: string): Promise<ProductionAlert[]> {
  return getAlerts(companyId, undefined, undefined, AS.CRITICAL, undefined, false)
}

/**
 * Crea una nueva alerta
 */
export async function createAlert(
  alert: ProductionAlert,
  companyId: string
): Promise<ProductionAlert> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  mockAlerts.push(alert)
  return alert
}

/**
 * Marca una alerta como reconocida
 */
export async function acknowledgeAlert(
  id: string,
  companyId: string,
  userId: string
): Promise<ProductionAlert> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  const index = mockAlerts.findIndex((a) => a.id === id && a.companyId === companyId)

  if (index === -1) {
    throw new Error('Alerta no encontrada')
  }

  const updated: ProductionAlert = {
    ...mockAlerts[index],
    acknowledged: true,
    acknowledgedBy: userId,
    acknowledgedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  mockAlerts[index] = updated
  return updated
}

/**
 * Marca una alerta como resuelta
 */
export async function resolveAlert(
  id: string,
  companyId: string,
  userId: string,
  resolution?: string
): Promise<ProductionAlert> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  const index = mockAlerts.findIndex((a) => a.id === id && a.companyId === companyId)

  if (index === -1) {
    throw new Error('Alerta no encontrada')
  }

  const updated: ProductionAlert = {
    ...mockAlerts[index],
    resolved: true,
    resolvedBy: userId,
    resolvedAt: new Date().toISOString(),
    resolution,
    updatedAt: new Date().toISOString(),
  }

  mockAlerts[index] = updated
  return updated
}

/**
 * Elimina una alerta
 */
export async function deleteAlert(id: string, companyId: string): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  const index = mockAlerts.findIndex((a) => a.id === id && a.companyId === companyId)

  if (index === -1) {
    throw new Error('Alerta no encontrada')
  }

  mockAlerts.splice(index, 1)
}

// ============================================
// Statistics
// ============================================

/**
 * Cuenta alertas por tipo
 */
export async function countAlertsByType(
  companyId: string
): Promise<Record<AlertType, number>> {
  const alerts = await getActiveAlerts(companyId)

  return {
    production_drop: alerts.filter((a) => a.type === 'production_drop').length,
    mastitis_suspected: alerts.filter((a) => a.type === 'mastitis_suspected').length,
    dry_date_approaching: alerts.filter((a) => a.type === 'dry_date_approaching').length,
    quality_issue: alerts.filter((a) => a.type === 'quality_issue').length,
  }
}

// ============================================
// Test Helpers
// ============================================

/**
 * Resetea datos mock (solo para testing)
 */
export function resetMockAlerts(): void {
  mockAlerts = []
}

/**
 * Agrega datos mock (solo para testing)
 */
export function addMockAlerts(alerts: ProductionAlert[]): void {
  mockAlerts.push(...alerts)
}
