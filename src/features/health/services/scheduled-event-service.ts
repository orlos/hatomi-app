/**
 * Scheduled Events Service
 * 
 * Servicio para gestión de eventos programados (calendario sanitario)
 */

import { addDays, parseISO, isBefore } from 'date-fns'
import type {
  ScheduledEvent,
  CreateScheduledEventDTO,
  CompleteScheduledEventDTO,
  RescheduleEventDTO,
  ScheduledEventFilters,
  HealthEvent,
} from '../types'
import { ScheduledEventStatus, HealthEventType } from '../types'
import { createHealthEvent } from './health-event-service'

// ============================================
// Mock Data
// ============================================

const MOCK_SCHEDULED_EVENTS: ScheduledEvent[] = [
  {
    id: 'scheduled-001',
    companyId: 'company-001',
    animalId: 'animal-001',
    animalIdentifier: 'BOV-023',
    animalName: 'Luna',
    healthEventId: 'event-001',
    type: HealthEventType.VACCINATION,
    title: 'Vacuna Fiebre Aftosa (Refuerzo)',
    description: 'Segunda dosis del protocolo anual',
    productId: 'prod-001',
    productName: 'Aftosa BioVac',
    scheduledDate: '2026-06-06T10:00:00Z',
    dueDate: '2026-06-13T10:00:00Z', // 7 días después
    status: ScheduledEventStatus.PENDING,
    createdAt: '2026-03-06T10:45:00Z',
    updatedAt: '2026-03-06T10:45:00Z',
    createdBy: 'user-001',
  },
  {
    id: 'scheduled-002',
    companyId: 'company-001',
    animalId: 'animal-003',
    animalIdentifier: 'BOV-045',
    animalName: 'Torito',
    type: HealthEventType.DEWORMING,
    title: 'Desparasitación Trimestral',
    description: 'Control preventivo cada 90 días',
    productId: 'prod-002',
    productName: 'Ivermectina 1%',
    scheduledDate: '2026-06-01T08:00:00Z',
    dueDate: '2026-06-08T08:00:00Z',
    status: ScheduledEventStatus.PENDING,
    createdAt: '2026-03-01T08:30:00Z',
    updatedAt: '2026-03-01T08:30:00Z',
    createdBy: 'user-001',
  },
  {
    id: 'scheduled-003',
    companyId: 'company-001',
    animalId: 'animal-002',
    animalIdentifier: 'BOV-089',
    animalName: 'Estrella',
    healthEventId: 'event-002',
    type: HealthEventType.TREATMENT,
    title: 'Seguimiento Mastitis',
    description: 'Revisión post-tratamiento',
    scheduledDate: '2026-03-11T14:00:00Z',
    dueDate: '2026-03-18T14:00:00Z',
    status: ScheduledEventStatus.PENDING,
    createdAt: '2026-03-04T14:35:00Z',
    updatedAt: '2026-03-04T14:35:00Z',
    createdBy: 'user-002',
  },
  {
    id: 'scheduled-004',
    companyId: 'company-001',
    animalId: 'animal-001',
    animalIdentifier: 'BOV-023',
    animalName: 'Luna',
    healthEventId: 'event-005',
    type: HealthEventType.TREATMENT,
    title: 'Seguimiento Pododermatitis',
    description: 'Revisión evolución cojera',
    scheduledDate: '2026-02-22T09:00:00Z',
    dueDate: '2026-03-01T09:00:00Z',
    status: ScheduledEventStatus.OVERDUE,
    createdAt: '2026-02-15T10:00:00Z',
    updatedAt: '2026-03-06T00:00:00Z',
    createdBy: 'user-002',
  },
  {
    id: 'scheduled-005',
    companyId: 'company-001',
    animalId: 'animal-005',
    animalIdentifier: 'BOV-112',
    animalName: 'Clarita',
    type: HealthEventType.VACCINATION,
    title: 'Vacuna Rabia',
    description: 'Primera dosis - protocolo preventivo',
    productId: 'prod-004',
    productName: 'Vacuna Rabia',
    scheduledDate: '2026-03-15T11:00:00Z',
    dueDate: '2026-03-22T11:00:00Z',
    status: ScheduledEventStatus.PENDING,
    createdAt: '2026-02-28T16:20:00Z',
    updatedAt: '2026-02-28T16:20:00Z',
    createdBy: 'user-001',
  },
]

// ============================================
// Service Functions
// ============================================

/**
 * Get all scheduled events with optional filters
 */
export async function getScheduledEvents(
  filters?: ScheduledEventFilters
): Promise<ScheduledEvent[]> {
  await new Promise((resolve) => setTimeout(resolve, 300))

  let filtered = [...MOCK_SCHEDULED_EVENTS]

  // Update statuses based on current date
  const now = new Date()
  filtered = filtered.map((event) => {
    if (
      event.status === ScheduledEventStatus.PENDING &&
      isBefore(parseISO(event.dueDate), now)
    ) {
      return { ...event, status: ScheduledEventStatus.OVERDUE }
    }
    return event
  })

  if (filters?.animalId) {
    filtered = filtered.filter((e) => e.animalId === filters.animalId)
  }

  if (filters?.type) {
    filtered = filtered.filter((e) => e.type === filters.type)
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
        e.description?.toLowerCase().includes(query) ||
        e.productName?.toLowerCase().includes(query)
    )
  }

  // Sort by scheduled date ascending (soonest first)
  filtered.sort(
    (a, b) =>
      new Date(a.scheduledDate).getTime() -
      new Date(b.scheduledDate).getTime()
  )

  return filtered
}

/**
 * Get single scheduled event by ID
 */
export async function getScheduledEventById(
  id: string
): Promise<ScheduledEvent | null> {
  await new Promise((resolve) => setTimeout(resolve, 200))

  const event = MOCK_SCHEDULED_EVENTS.find((e) => e.id === id)

  if (!event) return null

  // Update status based on current date
  const now = new Date()
  if (
    event.status === ScheduledEventStatus.PENDING &&
    isBefore(parseISO(event.dueDate), now)
  ) {
    return { ...event, status: ScheduledEventStatus.OVERDUE }
  }

  return event
}

/**
 * Get upcoming scheduled events (next N days)
 */
export async function getUpcomingEvents(days: number = 7): Promise<ScheduledEvent[]> {
  const now = new Date()
  const futureDate = addDays(now, days)

  const allEvents = await getScheduledEvents({
    status: ScheduledEventStatus.PENDING,
  })

  return allEvents.filter((event) => {
    const scheduledDate = parseISO(event.scheduledDate)
    return scheduledDate >= now && scheduledDate <= futureDate
  })
}

/**
 * Get overdue scheduled events
 */
export async function getOverdueEvents(): Promise<ScheduledEvent[]> {
  return getScheduledEvents({ status: ScheduledEventStatus.OVERDUE })
}

/**
 * Get scheduled events for a specific animal
 */
export async function getAnimalScheduledEvents(
  animalId: string
): Promise<ScheduledEvent[]> {
  return getScheduledEvents({ animalId })
}

/**
 * Create new scheduled event
 */
export async function createScheduledEvent(
  data: CreateScheduledEventDTO
): Promise<ScheduledEvent> {
  await new Promise((resolve) => setTimeout(resolve, 400))

  // Calculate due date (7 days after scheduled date)
  const scheduledDate = parseISO(data.scheduledDate)
  const dueDate = addDays(scheduledDate, 7).toISOString()

  // TODO: Amplify Integration - Replace with actual API call
  const newEvent: ScheduledEvent = {
    id: `scheduled-${Date.now()}`,
    companyId: 'company-001', // TODO: Get from auth context
    animalId: data.animalId,
    animalIdentifier: '', // TODO: Get from animal
    animalName: undefined,
    healthEventId: data.healthEventId,
    protocolId: data.protocolId,
    type: data.type,
    title: data.title,
    description: data.description,
    productId: data.productId,
    productName: data.productName,
    scheduledDate: data.scheduledDate,
    dueDate,
    status: ScheduledEventStatus.PENDING,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    createdBy: 'current-user',
  }

  MOCK_SCHEDULED_EVENTS.push(newEvent)
  return newEvent
}

/**
 * Complete scheduled event (creates actual health event)
 */
export async function completeScheduledEvent(
  id: string,
  data: CompleteScheduledEventDTO
): Promise<HealthEvent> {
  await new Promise((resolve) => setTimeout(resolve, 500))

  // TODO: Amplify Integration - Replace with actual API call
  const scheduledEvent = await getScheduledEventById(id)

  if (!scheduledEvent) {
    throw new Error('Evento programado no encontrado')
  }

  if (scheduledEvent.status === ScheduledEventStatus.COMPLETED) {
    throw new Error('Este evento ya fue completado')
  }

  if (scheduledEvent.status === ScheduledEventStatus.CANCELLED) {
    throw new Error('Este evento fue cancelado')
  }

  // Create the actual health event
  const healthEvent = await createHealthEvent({
    animalId: scheduledEvent.animalId,
    type: scheduledEvent.type,
    category: data.category,
    eventDate: data.actualDate || new Date().toISOString(),
    title: scheduledEvent.title,
    description: scheduledEvent.description,
    productId: scheduledEvent.productId,
    dosage: data.dosage,
    applicationRoute: data.applicationRoute,
    batchNumber: data.batchNumber,
    diagnosis: data.diagnosis,
    severity: data.severity,
    veterinarianName: data.veterinarianName,
    veterinarianLicense: data.veterinarianLicense,
    nextDoseDate: data.nextDoseDate,
    followUpRequired: data.followUpRequired,
    followUpDate: data.followUpDate,
    cost: data.cost,
    currency: data.currency,
    notes: data.notes,
    attachments: data.attachments,
  })

  // Mark scheduled event as completed
  const index = MOCK_SCHEDULED_EVENTS.findIndex((e) => e.id === id)
  if (index !== -1) {
    MOCK_SCHEDULED_EVENTS[index] = {
      ...MOCK_SCHEDULED_EVENTS[index],
      status: ScheduledEventStatus.COMPLETED,
      completedAt: new Date().toISOString(),
      completedHealthEventId: healthEvent.id,
      updatedAt: new Date().toISOString(),
    }
  }

  return healthEvent
}

/**
 * Reschedule an event
 */
export async function rescheduleEvent(
  id: string,
  data: RescheduleEventDTO
): Promise<ScheduledEvent> {
  await new Promise((resolve) => setTimeout(resolve, 400))

  // TODO: Amplify Integration - Replace with actual API call
  const index = MOCK_SCHEDULED_EVENTS.findIndex((e) => e.id === id)

  if (index === -1) {
    throw new Error('Evento programado no encontrado')
  }

  const event = MOCK_SCHEDULED_EVENTS[index]

  if (event.status === ScheduledEventStatus.COMPLETED) {
    throw new Error('No se puede reprogramar un evento completado')
  }

  // Calculate new due date
  const newScheduledDate = parseISO(data.newScheduledDate)
  const newDueDate = addDays(newScheduledDate, 7).toISOString()

  const updatedEvent: ScheduledEvent = {
    ...event,
    scheduledDate: data.newScheduledDate,
    dueDate: newDueDate,
    status: ScheduledEventStatus.PENDING,
    notes: data.reason,
    updatedAt: new Date().toISOString(),
  }

  MOCK_SCHEDULED_EVENTS[index] = updatedEvent
  return updatedEvent
}

/**
 * Cancel scheduled event
 */
export async function cancelScheduledEvent(
  id: string,
  reason: string
): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 400))

  // TODO: Amplify Integration - Replace with actual API call
  const index = MOCK_SCHEDULED_EVENTS.findIndex((e) => e.id === id)

  if (index === -1) {
    throw new Error('Evento programado no encontrado')
  }

  const event = MOCK_SCHEDULED_EVENTS[index]

  if (event.status === ScheduledEventStatus.COMPLETED) {
    throw new Error('No se puede cancelar un evento ya completado')
  }

  MOCK_SCHEDULED_EVENTS[index] = {
    ...event,
    status: ScheduledEventStatus.CANCELLED,
    notes: reason,
    updatedAt: new Date().toISOString(),
  }
}

/**
 * Bulk create scheduled events (for protocol application)
 */
export async function bulkCreateScheduledEvents(
  events: CreateScheduledEventDTO[]
): Promise<ScheduledEvent[]> {
  await new Promise((resolve) => setTimeout(resolve, 800))

  const createdEvents: ScheduledEvent[] = []

  for (const eventData of events) {
    const event = await createScheduledEvent(eventData)
    createdEvents.push(event)
  }

  return createdEvents
}
