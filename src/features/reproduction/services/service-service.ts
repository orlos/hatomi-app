/**
 * Reproduction Module - Service Service
 * 
 * Handles CRUD operations for reproductive services (natural mating and AI)
 */

import {
  type Service,
  type CreateServiceDTO,
  type UpdateServiceDTO,
  type ServiceFilters,
  ServiceType,
  HeatDetectionMethod,
  ReproductiveEventType,
} from '../types'

// Mock data store
let mockServices: Service[] = []
let nextId = 1

// ============================================
// Initialize Mock Data
// ============================================

function initializeMockData() {
  if (mockServices.length > 0) return // Already initialized

  const baseDate = new Date('2024-01-01')
  
  // Crear 20 servicios de ejemplo
  mockServices = [
    // Servicios naturales
    {
      id: '1',
      companyId: 'company-1',
      animalId: 'animal-3', // Rosa (hembra)
      type: ReproductiveEventType.SERVICE,
      serviceType: ServiceType.NATURAL,
      eventDate: new Date(baseDate.getTime() + 10 * 24 * 60 * 60 * 1000).toISOString(),
      bullId: 'animal-1', // Titan (toro)
      heatDetectionMethod: HeatDetectionMethod.VISUAL,
      notes: 'Servicio natural detectado por observación',
      performedBy: 'Juan Pérez',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'user-1',
    },
    {
      id: '2',
      companyId: 'company-1',
      animalId: 'animal-5', // Luna
      type: ReproductiveEventType.SERVICE,
      serviceType: ServiceType.AI,
      eventDate: new Date(baseDate.getTime() + 15 * 24 * 60 * 60 * 1000).toISOString(),
      semenCode: 'ANGUS-2024-001',
      semenBreed: 'Angus',
      heatDetectionMethod: HeatDetectionMethod.SENSOR,
      technicianId: 'vet-1',
      cost: 50,
      currency: 'USD',
      notes: 'IA con semen certificado Angus',
      performedBy: 'Dr. María González',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'user-1',
    },
    {
      id: '3',
      companyId: 'company-1',
      animalId: 'animal-7', // Estrella
      type: ReproductiveEventType.SERVICE,
      serviceType: ServiceType.NATURAL,
      eventDate: new Date(baseDate.getTime() + 20 * 24 * 60 * 60 * 1000).toISOString(),
      bullId: 'animal-1', // Titan
      heatDetectionMethod: HeatDetectionMethod.MOUNT_DETECTOR,
      notes: 'Detector de monta activado',
      performedBy: 'Juan Pérez',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'user-1',
    },
    {
      id: '4',
      companyId: 'company-1',
      animalId: 'animal-9', // Perla
      type: ReproductiveEventType.SERVICE,
      serviceType: ServiceType.AI,
      eventDate: new Date(baseDate.getTime() + 25 * 24 * 60 * 60 * 1000).toISOString(),
      semenCode: 'HOLSTEIN-2024-042',
      semenBreed: 'Holstein',
      heatDetectionMethod: HeatDetectionMethod.VISUAL,
      technicianId: 'vet-1',
      cost: 45,
      currency: 'USD',
      notes: 'Primer servicio de Perla',
      performedBy: 'Dr. María González',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'user-1',
    },
    {
      id: '5',
      companyId: 'company-1',
      animalId: 'animal-11', // Mariposa
      type: ReproductiveEventType.SERVICE,
      serviceType: ServiceType.NATURAL,
      eventDate: new Date(baseDate.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      bullId: 'animal-1', // Titan
      heatDetectionMethod: HeatDetectionMethod.MANUAL,
      notes: 'Servicio programado',
      performedBy: 'Juan Pérez',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'user-1',
    },
    // Servicios más recientes (últimos 60 días)
    {
      id: '6',
      companyId: 'company-1',
      animalId: 'animal-13', // Flor
      type: ReproductiveEventType.SERVICE,
      serviceType: ServiceType.AI,
      eventDate: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
      semenCode: 'ANGUS-2024-015',
      semenBreed: 'Angus',
      heatDetectionMethod: HeatDetectionMethod.SENSOR,
      technicianId: 'vet-1',
      cost: 50,
      currency: 'USD',
      notes: 'Servicio con semen premium',
      performedBy: 'Dr. María González',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'user-1',
    },
    {
      id: '7',
      companyId: 'company-1',
      animalId: 'animal-15', // Bella
      type: ReproductiveEventType.SERVICE,
      serviceType: ServiceType.NATURAL,
      eventDate: new Date(Date.now() - 40 * 24 * 60 * 60 * 1000).toISOString(),
      bullId: 'animal-1', // Titan
      heatDetectionMethod: HeatDetectionMethod.VISUAL,
      notes: 'Servicio natural',
      performedBy: 'Juan Pérez',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'user-1',
    },
    {
      id: '8',
      companyId: 'company-1',
      animalId: 'animal-17', // Princesa
      type: ReproductiveEventType.SERVICE,
      serviceType: ServiceType.AI,
      eventDate: new Date(Date.now() - 35 * 24 * 60 * 60 * 1000).toISOString(),
      semenCode: 'BRAHMAN-2024-008',
      semenBreed: 'Brahman',
      heatDetectionMethod: HeatDetectionMethod.SENSOR,
      technicianId: 'vet-1',
      cost: 55,
      currency: 'USD',
      notes: 'IA con Brahman certificado',
      performedBy: 'Dr. María González',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'user-1',
    },
    {
      id: '9',
      companyId: 'company-1',
      animalId: 'animal-19', // Reina
      type: ReproductiveEventType.SERVICE,
      serviceType: ServiceType.NATURAL,
      eventDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      bullId: 'animal-1', // Titan
      heatDetectionMethod: HeatDetectionMethod.MOUNT_DETECTOR,
      notes: 'Detector de monta',
      performedBy: 'Juan Pérez',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'user-1',
    },
    {
      id: '10',
      companyId: 'company-1',
      animalId: 'animal-21', // Daisy
      type: ReproductiveEventType.SERVICE,
      serviceType: ServiceType.AI,
      eventDate: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
      semenCode: 'HOLSTEIN-2024-055',
      semenBreed: 'Holstein',
      heatDetectionMethod: HeatDetectionMethod.VISUAL,
      technicianId: 'vet-1',
      cost: 45,
      currency: 'USD',
      notes: 'Servicio rutinario',
      performedBy: 'Dr. María González',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'user-1',
    },
  ]

  nextId = mockServices.length + 1
}

// ============================================
// CRUD Operations
// ============================================

/**
 * Obtiene todos los servicios de una compañía con filtros opcionales
 */
export async function getServices(
  companyId: string,
  filters?: ServiceFilters
): Promise<Service[]> {
  initializeMockData()

  let results = mockServices.filter((s) => s.companyId === companyId)

  // Aplicar filtros
  if (filters) {
    if (filters.animalId) {
      results = results.filter((s) => s.animalId === filters.animalId)
    }
    if (filters.serviceType) {
      results = results.filter((s) => s.serviceType === filters.serviceType)
    }
    if (filters.bullId) {
      results = results.filter((s) => s.bullId === filters.bullId)
    }
    if (filters.technicianId) {
      results = results.filter((s) => s.technicianId === filters.technicianId)
    }
    if (filters.dateFrom) {
      results = results.filter((s) => s.eventDate >= filters.dateFrom!)
    }
    if (filters.dateTo) {
      results = results.filter((s) => s.eventDate <= filters.dateTo!)
    }
  }

  // Ordenar por fecha descendente
  results.sort((a, b) => new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime())

  return results
}

/**
 * Obtiene un servicio por ID
 */
export async function getServiceById(
  companyId: string,
  serviceId: string
): Promise<Service | null> {
  initializeMockData()

  const service = mockServices.find(
    (s) => s.id === serviceId && s.companyId === companyId
  )

  return service || null
}

/**
 * Obtiene el último servicio de un animal específico
 */
export async function getLastServiceByAnimalId(
  companyId: string,
  animalId: string
): Promise<Service | null> {
  initializeMockData()

  const services = mockServices
    .filter((s) => s.companyId === companyId && s.animalId === animalId)
    .sort((a, b) => new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime())

  return services[0] || null
}

/**
 * Crea un nuevo servicio
 */
export async function createService(
  companyId: string,
  data: CreateServiceDTO,
  userId: string
): Promise<Service> {
  initializeMockData()

  const newService: Service = {
    id: `service-${nextId++}`,
    companyId,
    type: ReproductiveEventType.SERVICE,
    ...data,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    createdBy: userId,
  }

  mockServices.push(newService)

  return newService
}

/**
 * Actualiza un servicio existente
 */
export async function updateService(
  companyId: string,
  serviceId: string,
  data: UpdateServiceDTO
): Promise<Service | null> {
  initializeMockData()

  const index = mockServices.findIndex(
    (s) => s.id === serviceId && s.companyId === companyId
  )

  if (index === -1) return null

  mockServices[index] = {
    ...mockServices[index],
    ...data,
    updatedAt: new Date().toISOString(),
  }

  return mockServices[index]
}

/**
 * Elimina un servicio
 */
export async function deleteService(
  companyId: string,
  serviceId: string
): Promise<boolean> {
  initializeMockData()

  const index = mockServices.findIndex(
    (s) => s.id === serviceId && s.companyId === companyId
  )

  if (index === -1) return false

  mockServices.splice(index, 1)
  return true
}

/**
 * Obtiene servicios pendientes de diagnóstico (>30 días sin diagnóstico)
 */
export async function getServicesPendingDiagnosis(
  companyId: string
): Promise<Service[]> {
  initializeMockData()

  const thirtyDaysAgo = new Date()
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

  return mockServices.filter(
    (s) =>
      s.companyId === companyId &&
      new Date(s.eventDate) <= thirtyDaysAgo
    // TODO: Filtrar los que YA tienen diagnóstico (requiere cross-reference con diagnosis service)
  )
}

/**
 * Obtiene total de servicios por period (útil para estadísticas)
 */
export async function getServiceCount(
  companyId: string,
  dateFrom?: string,
  dateTo?: string
): Promise<number> {
  const services = await getServices(companyId, { dateFrom, dateTo })
  return services.length
}

/**
 * Obtiene servicios de un toro específico (para tracking de uso)
 */
export async function getServicesByBull(
  companyId: string,
  bullId: string
): Promise<Service[]> {
  return getServices(companyId, { bullId })
}
