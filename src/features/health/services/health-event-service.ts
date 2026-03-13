/**
 * Health Events Service
 * 
 * Servicio principal para gestión de eventos sanitarios
 */

import { addDays } from 'date-fns'
import type {
  HealthEvent,
  CreateHealthEventDTO,
  UpdateHealthEventDTO,
  HealthEventFilters,
  HealthStatistics,
  AnimalHealthSummary,
} from '../types'
import {
  HealthEventType,
  HealthCategory,
  HealthEventStatus,
  ApplicationRoute,
  Severity,
} from '../types'
import { calculateWithdrawalEndDate } from '../utils/health-helpers'
import { getMedicalProductById } from './medical-product-service'

// ============================================
// Mock Data
// ============================================

const MOCK_EVENTS: HealthEvent[] = [
  {
    id: 'event-001',
    companyId: 'company-001',
    animalId: 'animal-001',
    animalIdentifier: 'BOV-023',
    animalName: 'Luna',
    type: HealthEventType.VACCINATION,
    category: HealthCategory.PREVENTIVE,
    eventDate: '2026-03-06T10:30:00Z',
    title: 'Vacuna Fiebre Aftosa',
    description: 'Primera dosis del protocolo anual de vacunación',
    productId: 'prod-001',
    productName: 'Aftosa BioVac',
    dosage: '2 ml',
    applicationRoute: ApplicationRoute.INJECTABLE_IM,
    batchNumber: 'A2334-2026',
    withdrawalPeriod: 0,
    appliedBy: 'user-001',
    appliedByName: 'Juan Pérez',
    status: HealthEventStatus.COMPLETED,
    nextDoseDate: '2026-06-06T00:00:00Z', // 3 meses después
    followUpRequired: false,
    cost: 25000,
    currency: 'COP',
    notes: 'Animal en buen estado. Aplicación sin complicaciones.',
    createdAt: '2026-03-06T10:45:00Z',
    updatedAt: '2026-03-06T10:45:00Z',
    createdBy: 'user-001',
  },
  {
    id: 'event-002',
    companyId: 'company-001',
    animalId: 'animal-002',
    animalIdentifier: 'BOV-089',
    animalName: 'Estrella',
    type: HealthEventType.TREATMENT,
    category: HealthCategory.CURATIVE,
    eventDate: '2026-03-04T14:20:00Z',
    title: 'Tratamiento Mastitis',
    description: 'Mastitis clínica en cuarto trasero derecho',
    diagnosis: 'Mastitis Aguda',
    severity: Severity.MODERATE,
    productId: 'prod-003',
    productName: 'Penicilina G Procaínica',
    dosage: '20,000 UI/kg',
    applicationRoute: ApplicationRoute.INJECTABLE_IM,
    batchNumber: 'PEN-8822',
    withdrawalPeriod: 14,
    withdrawalEndDate: addDays(new Date('2026-03-04'), 14).toISOString(),
    appliedBy: 'user-002',
    appliedByName: 'Carlos Ruiz',
    veterinarianName: 'Dr. Roberto Sánchez',
    veterinarianLicense: 'VET-1234',
    status: HealthEventStatus.COMPLETED,
    followUpRequired: true,
    followUpDate: '2026-03-11T00:00:00Z',
    cost: 45000,
    currency: 'COP',
    notes: 'Iniciar con 3 dosis cada 24 horas. Revisar evolución en 7 días.',
    createdAt: '2026-03-04T14:35:00Z',
    updatedAt: '2026-03-04T14:35:00Z',
    createdBy: 'user-002',
  },
  {
    id: 'event-003',
    companyId: 'company-001',
    animalId: 'animal-003',
    animalIdentifier: 'BOV-045',
    animalName: 'Torito',
    type: HealthEventType.DEWORMING,
    category: HealthCategory.PREVENTIVE,
    eventDate: '2026-03-01T08:15:00Z',
    title: 'Desparasitación Trimestral',
    description: 'Control preventivo de parásitos internos y externos',
    productId: 'prod-002',
    productName: 'Ivermectina 1%',
    dosage: '10 ml',
    applicationRoute: ApplicationRoute.INJECTABLE_SC,
    batchNumber: 'IVM-9453',
    withdrawalPeriod: 35,
    withdrawalEndDate: addDays(new Date('2026-03-01'), 35).toISOString(),
    appliedBy: 'user-001',
    appliedByName: 'Juan Pérez',
    status: HealthEventStatus.COMPLETED,
    followUpRequired: false,
    cost: 18000,
    currency: 'COP',
    createdAt: '2026-03-01T08:30:00Z',
    updatedAt: '2026-03-01T08:30:00Z',
    createdBy: 'user-001',
  },
  {
    id: 'event-004',
    companyId: 'company-001',
    animalId: 'animal-004',
    animalIdentifier: 'BOV-067',
    animalName: 'Margarita',
    type: HealthEventType.DIAGNOSIS,
    category: HealthCategory.DIAGNOSTIC,
    eventDate: '2026-02-20T11:00:00Z',
    title: 'Chequeo Reproductivo',
    description: 'Examen ginecológico pre-servicio',
    diagnosis: 'Ciclando Normalmente',
    severity: Severity.MILD,
    veterinarianName: 'Dr. Roberto Sánchez',
    veterinarianLicense: 'VET-1234',
    appliedBy: 'user-002',
    appliedByName: 'Carlos Ruiz',
    status: HealthEventStatus.COMPLETED,
    followUpRequired: false,
    cost: 35000,
    currency: 'COP',
    labResults: 'Útero sin alteraciones. Ovarios con cuerpo lúteo en ovario derecho. Apta para servicio.',
    notes: 'Programar inseminación en próximo celo.',
    createdAt: '2026-02-20T11:30:00Z',
    updatedAt: '2026-02-20T11:30:00Z',
    createdBy: 'user-002',
  },
  {
    id: 'event-005',
    companyId: 'company-001',
    animalId: 'animal-001',
    animalIdentifier: 'BOV-023',
    animalName: 'Luna',
    type: HealthEventType.TREATMENT,
    category: HealthCategory.CURATIVE,
    eventDate: '2026-02-15T09:45:00Z',
    title: 'Tratamiento Cojera',
    description: 'Cojera en miembro posterior izquierdo',
    diagnosis: 'Pododermatitis Interdigital',
    severity: Severity.MODERATE,
    productId: 'prod-005',
    productName: 'Oxitetraciclina LA',
    dosage: '25 ml',
    applicationRoute: ApplicationRoute.INJECTABLE_IM,
    batchNumber: 'OXY-4567',
    withdrawalPeriod: 28,
    withdrawalEndDate: addDays(new Date('2026-02-15'), 28).toISOString(),
    veterinarianName: 'Dr. Roberto Sánchez',
    veterinarianLicense: 'VET-1234',
    appliedBy: 'user-002',
    appliedByName: 'Carlos Ruiz',
    status: HealthEventStatus.COMPLETED,
    followUpRequired: true,
    followUpDate: '2026-02-22T00:00:00Z',
    cost: 55000,
    currency: 'COP',
    notes: 'Recorte de cascos realizado. Pediluvio diario por 5 días. Evolución favorable.',
    createdAt: '2026-02-15T10:00:00Z',
    updatedAt: '2026-02-15T10:00:00Z',
    createdBy: 'user-002',
  },
]

// ============================================
// Service Functions
// ============================================

/**
 * Get all health events with optional filters
 */
export async function getHealthEvents(
  filters?: HealthEventFilters
): Promise<HealthEvent[]> {
  await new Promise((resolve) => setTimeout(resolve, 300))

  let filtered = [...MOCK_EVENTS]

  if (filters?.animalId) {
    filtered = filtered.filter((e) => e.animalId === filters.animalId)
  }

  if (filters?.type) {
    filtered = filtered.filter((e) => e.type === filters.type)
  }

  if (filters?.category) {
    filtered = filtered.filter((e) => e.category === filters.category)
  }

  if (filters?.status) {
    filtered = filtered.filter((e) => e.status === filters.status)
  }

  if (filters?.search) {
    const query = filters.search.toLowerCase()
    filtered = filtered.filter(
      (e) =>
        e.title.toLowerCase().includes(query) ||
        e.animalIdentifier.toLowerCase().includes(query) ||
        e.diagnosis?.toLowerCase().includes(query) ||
        e.productName?.toLowerCase().includes(query) ||
        e.notes?.toLowerCase().includes(query)
    )
  }

  // Sort by date descending (most recent first)
  filtered.sort(
    (a, b) =>
      new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime()
  )

  return filtered
}

/**
 * Get single health event by ID
 */
export async function getHealthEventById(
  id: string
): Promise<HealthEvent | null> {
  await new Promise((resolve) => setTimeout(resolve, 200))

  const event = MOCK_EVENTS.find((e) => e.id === id)
  return event || null
}

/**
 * Get health events for a specific animal
 */
export async function getAnimalHealthEvents(
  animalId: string
): Promise<HealthEvent[]> {
  return getHealthEvents({ animalId })
}

/**
 * Create new health event
 */
export async function createHealthEvent(
  data: CreateHealthEventDTO
): Promise<HealthEvent> {
  await new Promise((resolve) => setTimeout(resolve, 500))

  // Get product info for withdrawal period calculation
  let withdrawalEndDate: string | undefined
  let productName: string | undefined

  if (data.productId) {
    const product = await getMedicalProductById(data.productId)
    if (product) {
      productName = product.name
      const calculatedEndDate = calculateWithdrawalEndDate(
        data.eventDate,
        product
      )
      if (calculatedEndDate) {
        withdrawalEndDate = calculatedEndDate
      }
    }
  }

  // TODO: Amplify Integration - Replace with actual API call
  const newEvent: HealthEvent = {
    id: `event-${Date.now()}`,
    companyId: 'company-001', // TODO: Get from auth context
    animalId: data.animalId,
    animalIdentifier: '', // TODO: Get from animal
    animalName: undefined,
    type: data.type,
    category: data.category,
    eventDate: data.eventDate,
    title: data.title,
    description: data.description,
    productId: data.productId,
    productName,
    dosage: data.dosage,
    applicationRoute: data.applicationRoute,
    batchNumber: data.batchNumber,
    diagnosis: data.diagnosis,
    severity: data.severity,
    withdrawalEndDate,
    appliedBy: 'current-user', // TODO: Get from auth context
    appliedByName: 'Usuario Actual',
    veterinarianName: data.veterinarianName,
    veterinarianLicense: data.veterinarianLicense,
    status: HealthEventStatus.COMPLETED,
    nextDoseDate: data.nextDoseDate,
    followUpRequired: data.followUpRequired || false,
    followUpDate: data.followUpDate,
    cost: data.cost,
    currency: data.currency || 'COP',
    labResults: data.labResults,
    labResultsFile: data.labResultsFile,
    notes: data.notes,
    attachments: data.attachments,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    createdBy: 'current-user',
  }

  MOCK_EVENTS.unshift(newEvent) // Add to beginning (most recent)
  return newEvent
}

/**
 * Update health event
 */
export async function updateHealthEvent(
  id: string,
  data: UpdateHealthEventDTO
): Promise<HealthEvent> {
  await new Promise((resolve) => setTimeout(resolve, 500))

  // TODO: Amplify Integration - Replace with actual API call
  const index = MOCK_EVENTS.findIndex((e) => e.id === id)

  if (index === -1) {
    throw new Error('Evento no encontrado')
  }

  const updatedEvent: HealthEvent = {
    ...MOCK_EVENTS[index],
    ...data,
    updatedAt: new Date().toISOString(),
  }

  MOCK_EVENTS[index] = updatedEvent
  return updatedEvent
}

/**
 * Delete health event (soft delete)
 */
export async function deleteHealthEvent(id: string): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 400))

  // TODO: Amplify Integration - Replace with actual API call
  const index = MOCK_EVENTS.findIndex((e) => e.id === id)

  if (index === -1) {
    throw new Error('Evento no encontrado')
  }

  MOCK_EVENTS[index].status = HealthEventStatus.CANCELLED
  MOCK_EVENTS[index].updatedAt = new Date().toISOString()
}

/**
 * Get health statistics
 */
export async function getHealthStatistics(): Promise<HealthStatistics> {
  await new Promise((resolve) => setTimeout(resolve, 300))

  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
  const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000)

  const events = MOCK_EVENTS.filter((e) => e.status === HealthEventStatus.COMPLETED)

  const eventsToday = events.filter(
    (e) => new Date(e.eventDate) >= today
  ).length

  const eventsThisWeek = events.filter(
    (e) => new Date(e.eventDate) >= weekAgo
  ).length

  const eventsThisMonth = events.filter(
    (e) => new Date(e.eventDate) >= monthAgo
  ).length

  const eventsByType = events.reduce((acc, e) => {
    acc[e.type] = (acc[e.type] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const eventsByCategory = events.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const animalsInWithdrawal = events.filter(
    (e) =>
      e.withdrawalEndDate && new Date(e.withdrawalEndDate) > now
  ).length

  const totalCost = events.reduce((sum, e) => sum + (e.cost || 0), 0)
  const avgCostPerEvent = events.length > 0 ? totalCost / events.length : 0

  return {
    totalEvents: events.length,
    eventsToday,
    eventsThisWeek,
    eventsThisMonth,
    eventsByType: eventsByType as any,
    eventsByCategory: eventsByCategory as any,
    scheduledEventsUpcoming: 0, // TODO: Implement scheduled events
    scheduledEventsOverdue: 0,
    animalsInWithdrawal,
    topDiagnoses: [],
    topProducts: [],
    totalCost,
    avgCostPerEvent,
  }
}

/**
 * Get animal health summary
 */
export async function getAnimalHealthSummary(
  animalId: string
): Promise<AnimalHealthSummary> {
  await new Promise((resolve) => setTimeout(resolve, 200))

  const events = await getAnimalHealthEvents(animalId)
  const completedEvents = events.filter(
    (e) => e.status === HealthEventStatus.COMPLETED
  )

  const lastEvent = completedEvents[0]
  const now = new Date()

  const inWithdrawal = completedEvents.some(
    (e) =>
      e.withdrawalEndDate && new Date(e.withdrawalEndDate) > now
  )

  const withdrawalEvent = completedEvents.find(
    (e) =>
      e.withdrawalEndDate && new Date(e.withdrawalEndDate) > now
  )

  return {
    animalId,
    animalIdentifier: lastEvent?.animalIdentifier || '',
    animalName: lastEvent?.animalName,
    totalEvents: completedEvents.length,
    lastEventDate: lastEvent?.eventDate,
    nextScheduledEvent: undefined, // TODO: Implement scheduled events
    inWithdrawal,
    withdrawalEndDate: withdrawalEvent?.withdrawalEndDate,
    recentDiagnoses: completedEvents
      .filter((e) => e.diagnosis)
      .slice(0, 5)
      .map((e) => e.diagnosis!),
    upcomingEvents: 0, // TODO: Implement scheduled events
  }
}
