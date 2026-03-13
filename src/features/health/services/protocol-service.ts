/**
 * Health Protocols Service
 * 
 * Servicio para gestión de protocolos sanitarios (programas de tratamiento reutilizables)
 */

import { addDays, parseISO } from 'date-fns'
import type {
  HealthProtocol,
  CreateHealthProtocolDTO,
  UpdateHealthProtocolDTO,
  ApplyProtocolDTO,
  HealthProtocolFilters,
  ScheduledEvent,
  ProtocolEvent,
} from '../types'
import { HealthEventType, HealthCategory } from '../types'
import { bulkCreateScheduledEvents } from './scheduled-event-service'

// ============================================
// Mock Data
// ============================================

const MOCK_PROTOCOLS: HealthProtocol[] = [
  {
    id: 'protocol-001',
    companyId: 'company-001',
    name: 'Protocolo Anual de Vacunación',
    description:
      'Programa completo de vacunación preventiva para bovinos adultos',
    category: HealthCategory.PREVENTIVE,
    events: [
      {
        dayOffset: 0,
        type: HealthEventType.VACCINATION,
        title: 'Vacuna Fiebre Aftosa',
        description: 'Primera dosis',
        productId: 'prod-001',
        dosage: '2 ml',
      },
      {
        dayOffset: 90,
        type: HealthEventType.VACCINATION,
        title: 'Vacuna Fiebre Aftosa (Refuerzo)',
        description: 'Segunda dosis - refuerzo 3 meses',
        productId: 'prod-001',
        dosage: '2 ml',
      },
      {
        dayOffset: 180,
        type: HealthEventType.VACCINATION,
        title: 'Vacuna Rabia',
        description: 'Dosis anual',
        productId: 'prod-004',
        dosage: '2 ml',
      },
    ],
    targetSpecies: ['Bovino'],
    targetAge: {
      min: 6, // meses
      max: 240, // meses (20 años)
    },
    frequency: 'ANUAL',
    isActive: true,
    createdAt: '2026-01-15T10:00:00Z',
    updatedAt: '2026-01-15T10:00:00Z',
    createdBy: 'user-001',
  },
  {
    id: 'protocol-002',
    companyId: 'company-001',
    name: 'Desparasitación Trimestral',
    description: 'Control preventivo de parásitos cada 3 meses',
    category: HealthCategory.PREVENTIVE,
    events: [
      {
        dayOffset: 0,
        type: HealthEventType.DEWORMING,
        title: 'Desparasitación',
        description: 'Control de parásitos internos y externos',
        productId: 'prod-002',
        dosage: '1 ml/50 kg',
      },
      {
        dayOffset: 90,
        type: HealthEventType.DEWORMING,
        title: 'Desparasitación',
        description: 'Control de parásitos - segunda aplicación',
        productId: 'prod-002',
        dosage: '1 ml/50 kg',
      },
      {
        dayOffset: 180,
        type: HealthEventType.DEWORMING,
        title: 'Desparasitación',
        description: 'Control de parásitos - tercera aplicación',
        productId: 'prod-002',
        dosage: '1 ml/50 kg',
      },
      {
        dayOffset: 270,
        type: HealthEventType.DEWORMING,
        title: 'Desparasitación',
        description: 'Control de parásitos - cuarta aplicación',
        productId: 'prod-002',
        dosage: '1 ml/50 kg',
      },
    ],
    targetSpecies: ['Bovino'],
    frequency: 'TRIMESTRAL',
    isActive: true,
    createdAt: '2026-01-20T14:30:00Z',
    updatedAt: '2026-01-20T14:30:00Z',
    createdBy: 'user-001',
  },
  {
    id: 'protocol-003',
    companyId: 'company-001',
    name: 'Chequeo Reproductivo Pre-Servicio',
    description:
      'Examen ginecológico y evaluación de condición reproductiva',
    category: HealthCategory.DIAGNOSTIC,
    events: [
      {
        dayOffset: 0,
        type: HealthEventType.DIAGNOSIS,
        title: 'Examen Ginecológico',
        description: 'Evaluación del tracto reproductivo',
      },
      {
        dayOffset: 30,
        type: HealthEventType.DIAGNOSIS,
        title: 'Confirmación de Preñez',
        description: 'Diagnóstico de gestación',
      },
      {
        dayOffset: 60,
        type: HealthEventType.DIAGNOSIS,
        title: 'Seguimiento Gestacional',
        description: 'Evaluación desarrollo fetal',
      },
    ],
    targetSpecies: ['Bovino'],
    targetAge: {
      min: 18, // meses (primera inseminación)
      max: 120, // meses (10 años)
    },
    frequency: 'POR_CICLO',
    isActive: true,
    createdAt: '2026-02-05T09:15:00Z',
    updatedAt: '2026-02-05T09:15:00Z',
    createdBy: 'user-002',
  },
]

// ============================================
// Service Functions
// ============================================

/**
 * Get all protocols with optional filters
 */
export async function getProtocols(
  filters?: HealthProtocolFilters
): Promise<HealthProtocol[]> {
  await new Promise((resolve) => setTimeout(resolve, 300))

  let filtered = [...MOCK_PROTOCOLS]

  if (filters?.category) {
    filtered = filtered.filter((p) => p.category === filters.category)
  }

  if (filters?.isActive !== undefined) {
    filtered = filtered.filter((p) => p.isActive === filters.isActive)
  }

  if (filters?.search) {
    const query = filters.search.toLowerCase()
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.description?.toLowerCase().includes(query)
    )
  }

  // Sort by name
  filtered.sort((a, b) => a.name.localeCompare(b.name))

  return filtered
}

/**
 * Get single protocol by ID
 */
export async function getProtocolById(
  id: string
): Promise<HealthProtocol | null> {
  await new Promise((resolve) => setTimeout(resolve, 200))

  const protocol = MOCK_PROTOCOLS.find((p) => p.id === id)
  return protocol || null
}

/**
 * Create new protocol
 */
export async function createProtocol(
  data: CreateHealthProtocolDTO
): Promise<HealthProtocol> {
  await new Promise((resolve) => setTimeout(resolve, 500))

  // TODO: Amplify Integration - Replace with actual API call
  const newProtocol: HealthProtocol = {
    id: `protocol-${Date.now()}`,
    companyId: 'company-001', // TODO: Get from auth context
    name: data.name,
    description: data.description,
    category: data.category,
    events: data.events,
    targetSpecies: data.targetSpecies,
    targetAge: data.targetAge,
    frequency: data.frequency,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    createdBy: 'current-user',
  }

  MOCK_PROTOCOLS.push(newProtocol)
  return newProtocol
}

/**
 * Update protocol
 */
export async function updateProtocol(
  id: string,
  data: UpdateHealthProtocolDTO
): Promise<HealthProtocol> {
  await new Promise((resolve) => setTimeout(resolve, 500))

  // TODO: Amplify Integration - Replace with actual API call
  const index = MOCK_PROTOCOLS.findIndex((p) => p.id === id)

  if (index === -1) {
    throw new Error('Protocolo no encontrado')
  }

  const updatedProtocol: HealthProtocol = {
    ...MOCK_PROTOCOLS[index],
    ...data,
    updatedAt: new Date().toISOString(),
  }

  MOCK_PROTOCOLS[index] = updatedProtocol
  return updatedProtocol
}

/**
 * Delete protocol (soft delete)
 */
export async function deleteProtocol(id: string): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 400))

  // TODO: Amplify Integration - Replace with actual API call
  const index = MOCK_PROTOCOLS.findIndex((p) => p.id === id)

  if (index === -1) {
    throw new Error('Protocolo no encontrado')
  }

  MOCK_PROTOCOLS[index].isActive = false
  MOCK_PROTOCOLS[index].updatedAt = new Date().toISOString()
}

/**
 * Validate if animal is eligible for protocol
 */
export async function validateAnimalEligibility(
  animalId: string,
  protocolId: string
): Promise<{ eligible: boolean; reason?: string }> {
  await new Promise((resolve) => setTimeout(resolve, 200))

  const protocol = await getProtocolById(protocolId)

  if (!protocol) {
    return { eligible: false, reason: 'Protocolo no encontrado' }
  }

  // TODO: Get actual animal data
  // For now, return eligible
  return { eligible: true }
}

/**
 * Apply protocol to multiple animals (creates scheduled events)
 */
export async function applyProtocol(
  data: ApplyProtocolDTO
): Promise<ScheduledEvent[]> {
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const protocol = await getProtocolById(data.protocolId)

  if (!protocol) {
    throw new Error('Protocolo no encontrado')
  }

  if (!protocol.isActive) {
    throw new Error('Este protocolo está inactivo')
  }

  // Validate number of animals
  if (data.animalIds.length > 500) {
    throw new Error('Máximo 500 animales por aplicación')
  }

  // Create scheduled events for each animal and each protocol event
  const allScheduledEvents: ScheduledEvent[] = []
  const startDate = parseISO(data.startDate)

  for (const animalId of data.animalIds) {
    // Validate eligibility
    const eligibility = await validateAnimalEligibility(
      animalId,
      data.protocolId
    )

    if (!eligibility.eligible) {
      console.warn(
        `Animal ${animalId} no elegible: ${eligibility.reason}`
      )
      continue
    }

    // Create scheduled event for each protocol event
    const eventsToCreate = protocol.events.map((protocolEvent) => {
      const scheduledDate = addDays(
        startDate,
        protocolEvent.dayOffset
      ).toISOString()

      return {
        animalId,
        protocolId: protocol.id,
        type: protocolEvent.type,
        title: protocolEvent.title,
        description: protocolEvent.description,
        productId: protocolEvent.productId,
        productName: undefined, // Will be populated by service
        scheduledDate,
      }
    })

    const createdEvents = await bulkCreateScheduledEvents(eventsToCreate)
    allScheduledEvents.push(...createdEvents)
  }

  return allScheduledEvents
}

/**
 * Get protocols by category
 */
export async function getProtocolsByCategory(
  category: HealthCategory
): Promise<HealthProtocol[]> {
  return getProtocols({ category })
}

/**
 * Get active protocols
 */
export async function getActiveProtocols(): Promise<HealthProtocol[]> {
  return getProtocols({ isActive: true })
}

/**
 * Clone protocol (create copy)
 */
export async function cloneProtocol(
  id: string,
  newName: string
): Promise<HealthProtocol> {
  await new Promise((resolve) => setTimeout(resolve, 400))

  const original = await getProtocolById(id)

  if (!original) {
    throw new Error('Protocolo no encontrado')
  }

  return createProtocol({
    name: newName,
    description: original.description,
    category: original.category,
    events: [...original.events],
    targetSpecies: original.targetSpecies,
    targetAge: original.targetAge,
    frequency: original.frequency,
  })
}
