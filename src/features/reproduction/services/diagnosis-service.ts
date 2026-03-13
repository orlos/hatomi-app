/**
 * Reproduction Module - Diagnosis Service
 * 
 * Handles CRUD operations for pregnancy diagnoses
 * Implements RN-05 (auto-calculate FPP) and RN-08 (update reproductive status)
 */

import {
  type Diagnosis,
  type CreateDiagnosisDTO,
  type UpdateDiagnosisDTO,
  type DiagnosisFilters,
  DiagnosisResult,
  DiagnosisMethod,
  ReproductiveEventType,
} from '../types'
import { calculateExpectedBirthDate, calculateDaysBetween } from '../utils'
import { getServiceById } from './service-service'

// Mock data store
let mockDiagnoses: Diagnosis[] = []
let nextId = 1

// ============================================
// Initialize Mock Data
// ============================================

function initializeMockData() {
  if (mockDiagnoses.length > 0) return // Already initialized

  const baseDate = new Date('2024-01-01')
  
  // Crear 15 diagnósticos de ejemplo
  mockDiagnoses = [
    // Diagnósticos preñadas
    {
      id: '1',
      companyId: 'company-1',
      animalId: 'animal-3', // Rosa
      serviceId: '1',
      type: ReproductiveEventType.DIAGNOSIS,
      eventDate: new Date(baseDate.getTime() + 40 * 24 * 60 * 60 * 1000).toISOString(),
      result: DiagnosisResult.PREGNANT,
      method: DiagnosisMethod.PALPATION,
      gestationDays: 30,
      expectedBirthDate: new Date(baseDate.getTime() + 290 * 24 * 60 * 60 * 1000).toISOString(),
      notes: 'Preñez confirmada por palpación',
      performedBy: 'Dr. María González',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'user-1',
    },
    {
      id: '2',
      companyId: 'company-1',
      animalId: 'animal-5', // Luna
      serviceId: '2',
      type: ReproductiveEventType.DIAGNOSIS,
      eventDate: new Date(baseDate.getTime() + 50 * 24 * 60 * 60 * 1000).toISOString(),
      result: DiagnosisResult.PREGNANT,
      method: DiagnosisMethod.ULTRASOUND,
      gestationDays: 35,
      expectedBirthDate: new Date(baseDate.getTime() + 295 * 24 * 60 * 60 * 1000).toISOString(),
      fetusCount: 1,
      notes: 'Ecografía confirma un feto sano',
      performedBy: 'Dr. Carlos Ruiz',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'user-1',
    },
    {
      id: '3',
      companyId: 'company-1',
      animalId: 'animal-7', // Estrella
      serviceId: '3',
      type: ReproductiveEventType.DIAGNOSIS,
      eventDate: new Date(baseDate.getTime() + 55 * 24 * 60 * 60 * 1000).toISOString(),
      result: DiagnosisResult.PREGNANT,
      method: DiagnosisMethod.PALPATION,
      gestationDays: 35,
      expectedBirthDate: new Date(baseDate.getTime() + 300 * 24 * 60 * 60 * 1000).toISOString(),
      notes: 'Preñez confirmada',
      performedBy: 'Dr. María González',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'user-1',
    },
    // Diagnósticos vacías
    {
      id: '4',
      companyId: 'company-1',
      animalId: 'animal-9', // Perla
      serviceId: '4',
      type: ReproductiveEventType.DIAGNOSIS,
      eventDate: new Date(baseDate.getTime() + 60 * 24 * 60 * 60 * 1000).toISOString(),
      result: DiagnosisResult.EMPTY,
      method: DiagnosisMethod.PALPATION,
      gestationDays: 35,
      notes: 'Vacía, programar re-servicio',
      performedBy: 'Dr. María González',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'user-1',
    },
    // Diagnósticos dudosos
    {
      id: '5',
      companyId: 'company-1',
      animalId: 'animal-11', // Mariposa
      serviceId: '5',
      type: ReproductiveEventType.DIAGNOSIS,
      eventDate: new Date(baseDate.getTime() + 55 * 24 * 60 * 60 * 1000).toISOString(),
      result: DiagnosisResult.DOUBTFUL,
      method: DiagnosisMethod.PALPATION,
      gestationDays: 25,
      notes: 'Diagnóstico dudoso, repetir en 14 días',
      performedBy: 'Dr. María González',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'user-1',
    },
    // Diagnósticos recientes
    {
      id: '6',
      companyId: 'company-1',
      animalId: 'animal-13', // Flor
      serviceId: '6',
      type: ReproductiveEventType.DIAGNOSIS,
      eventDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      result: DiagnosisResult.PREGNANT,
      method: DiagnosisMethod.ULTRASOUND,
      gestationDays: 35,
      expectedBirthDate: new Date(Date.now() + 245 * 24 * 60 * 60 * 1000).toISOString(),
      fetusCount: 1,
      notes: 'Preñez confirmada por ecografía',
      performedBy: 'Dr. Carlos Ruiz',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'user-1',
    },
    {
      id: '7',
      companyId: 'company-1',
      animalId: 'animal-15', // Bella
      serviceId: '7',
      type: ReproductiveEventType.DIAGNOSIS,
      eventDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      result: DiagnosisResult.PREGNANT,
      method: DiagnosisMethod.PALPATION,
      gestationDays: 35,
      expectedBirthDate: new Date(Date.now() + 245 * 24 * 60 * 60 * 1000).toISOString(),
      notes: 'Preñez confirmada',
      performedBy: 'Dr. María González',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'user-1',
    },
    {
      id: '8',
      companyId: 'company-1',
      animalId: 'animal-17', // Princesa
      serviceId: '8',
      type: ReproductiveEventType.DIAGNOSIS,
      eventDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      result: DiagnosisResult.EMPTY,
      method: DiagnosisMethod.PALPATION,
      gestationDays: 32,
      notes: 'Vacía, programar nuevo servicio',
      performedBy: 'Dr. María González',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'user-1',
    },
  ]

  nextId = mockDiagnoses.length + 1
}

// ============================================
// CRUD Operations
// ============================================

/**
 * Obtiene todos los diagnósticos de una compañía con filtros opcionales
 */
export async function getDiagnoses(
  companyId: string,
  filters?: DiagnosisFilters
): Promise<Diagnosis[]> {
  initializeMockData()

  let results = mockDiagnoses.filter((d) => d.companyId === companyId)

  // Aplicar filtros
  if (filters) {
    if (filters.animalId) {
      results = results.filter((d) => d.animalId === filters.animalId)
    }
    if (filters.serviceId) {
      results = results.filter((d) => d.serviceId === filters.serviceId)
    }
    if (filters.result) {
      results = results.filter((d) => d.result === filters.result)
    }
    if (filters.method) {
      results = results.filter((d) => d.method === filters.method)
    }
    if (filters.dateFrom) {
      results = results.filter((d) => d.eventDate >= filters.dateFrom!)
    }
    if (filters.dateTo) {
      results = results.filter((d) => d.eventDate <= filters.dateTo!)
    }
  }

  // Ordenar por fecha descendente
  results.sort((a, b) => new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime())

  return results
}

/**
 * Obtiene un diagnóstico por ID
 */
export async function getDiagnosisById(
  companyId: string,
  diagnosisId: string
): Promise<Diagnosis | null> {
  initializeMockData()

  const diagnosis = mockDiagnoses.find(
    (d) => d.id === diagnosisId && d.companyId === companyId
  )

  return diagnosis || null
}

/**
 * Obtiene el último diagnóstico de un animal específico
 */
export async function getLastDiagnosisByAnimalId(
  companyId: string,
  animalId: string
): Promise<Diagnosis | null> {
  initializeMockData()

  const diagnoses = mockDiagnoses
    .filter((d) => d.companyId === companyId && d.animalId === animalId)
    .sort((a, b) => new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime())

  return diagnoses[0] || null
}

/**
 * Obtiene diagnóstico de un servicio específico
 */
export async function getDiagnosisByServiceId(
  companyId: string,
  serviceId: string
): Promise<Diagnosis | null> {
  initializeMockData()

  const diagnosis = mockDiagnoses.find(
    (d) => d.companyId === companyId && d.serviceId === serviceId
  )

  return diagnosis || null
}

/**
 * RN-05 & RN-08: Crea un nuevo diagnóstico con auto-cálculo de FPP
 * @param companyId ID de la compañía
 * @param data Datos del diagnóstico
 * @param userId ID del usuario que crea el diagnóstico
 * @returns Diagnóstico creado con FPP calculado si preñada
 */
export async function createDiagnosis(
  companyId: string,
  data: CreateDiagnosisDTO,
  userId: string
): Promise<Diagnosis> {
  initializeMockData()

  // Obtener el servicio relacionado para calcular FPP
  const service = await getServiceById(companyId, data.serviceId)

  if (!service) {
    throw new Error('Servicio no encontrado')
  }

  // RN-05: Auto-calcular FPP si el resultado es PREGNANT
  let expectedBirthDate: string | undefined = undefined
  let gestationDays: number | undefined = data.gestationDays

  if (data.result === DiagnosisResult.PREGNANT) {
    // Calcular días desde el servicio
    if (!gestationDays) {
      gestationDays = calculateDaysBetween(service.eventDate, data.eventDate)
    }

    // Calcular FPP (280 días desde el servicio)
    expectedBirthDate = calculateExpectedBirthDate(service.eventDate)
  }

  const newDiagnosis: Diagnosis = {
    id: `diagnosis-${nextId++}`,
    companyId,
    type: ReproductiveEventType.DIAGNOSIS,
    animalId: data.animalId,
    serviceId: data.serviceId,
    eventDate: data.eventDate,
    result: data.result,
    method: data.method,
    gestationDays,
    expectedBirthDate,
    fetusCount: data.fetusCount,
    complications: data.complications,
    notes: data.notes,
    performedBy: data.performedBy,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    createdBy: userId,
  }

  mockDiagnoses.push(newDiagnosis)

  // RN-08: Actualizar estado reproductivo del animal
  // TODO: Integrar con Animal Service para actualizar:
  // - Si PREGNANT: reproductiveStatus = PREGNANT, estimatedCalvingDate = FPP
  // - Si EMPTY: reproductiveStatus = OPEN, estimatedCalvingDate = null
  // - Si DOUBTFUL: no cambiar estado (mantener SERVICED)

  return newDiagnosis
}

/**
 * Actualiza un diagnóstico existente
 */
export async function updateDiagnosis(
  companyId: string,
  diagnosisId: string,
  data: UpdateDiagnosisDTO
): Promise<Diagnosis | null> {
  initializeMockData()

  const index = mockDiagnoses.findIndex(
    (d) => d.id === diagnosisId && d.companyId === companyId
  )

  if (index === -1) return null

  const currentDiagnosis = mockDiagnoses[index]

  // Si se cambia el resultado a PREGNANT, recalcular FPP
  let updates: Partial<Diagnosis> = { ...data }

  if (data.result === DiagnosisResult.PREGNANT && !currentDiagnosis.expectedBirthDate) {
    const service = await getServiceById(companyId, currentDiagnosis.serviceId)
    if (service) {
      updates.expectedBirthDate = calculateExpectedBirthDate(service.eventDate)
    }
  }

  mockDiagnoses[index] = {
    ...currentDiagnosis,
    ...updates,
    updatedAt: new Date().toISOString(),
  }

  return mockDiagnoses[index]
}

/**
 * Elimina un diagnóstico
 */
export async function deleteDiagnosis(
  companyId: string,
  diagnosisId: string
): Promise<boolean> {
  initializeMockData()

  const index = mockDiagnoses.findIndex(
    (d) => d.id === diagnosisId && d.companyId === companyId
  )

  if (index === -1) return false

  mockDiagnoses.splice(index, 1)
  return true
}

/**
 * Obtiene hembras preñadas próximas a parir (≤30 días)
 */
export async function getPregnantNearCalving(
  companyId: string,
  daysThreshold: number = 30
): Promise<Diagnosis[]> {
  initializeMockData()

  const today = new Date()
  const threshold = new Date()
  threshold.setDate(threshold.getDate() + daysThreshold)

  return mockDiagnoses.filter(
    (d) =>
      d.companyId === companyId &&
      d.result === DiagnosisResult.PREGNANT &&
      d.expectedBirthDate &&
      new Date(d.expectedBirthDate) <= threshold &&
      new Date(d.expectedBirthDate) >= today
  )
}

/**
 * Obtiene hembras con parto atrasado (pasó FPP)
 */
export async function getOverdueCalvings(companyId: string): Promise<Diagnosis[]> {
  initializeMockData()

  const today = new Date()

  return mockDiagnoses.filter(
    (d) =>
      d.companyId === companyId &&
      d.result === DiagnosisResult.PREGNANT &&
      d.expectedBirthDate &&
      new Date(d.expectedBirthDate) < today
  )
}

/**
 * Obtiene total de diagnósticos preñadas en un período
 */
export async function getPregnantCount(
  companyId: string,
  dateFrom?: string,
  dateTo?: string
): Promise<number> {
  const diagnoses = await getDiagnoses(companyId, {
    result: DiagnosisResult.PREGNANT,
    dateFrom,
    dateTo,
  })
  return diagnoses.length
}

/**
 * Obtiene total de diagnósticos vacías en un período
 */
export async function getEmptyCount(
  companyId: string,
  dateFrom?: string,
  dateTo?: string
): Promise<number> {
  const diagnoses = await getDiagnoses(companyId, {
    result: DiagnosisResult.EMPTY,
    dateFrom,
    dateTo,
  })
  return diagnoses.length
}
