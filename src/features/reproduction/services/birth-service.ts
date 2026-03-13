/**
 * Reproduction Module - Birth Service
 * 
 * Handles CRUD operations for births
 * Implements RN-11 (auto-create calf animal on birth registration)
 */

import {
  type Birth,
  type CreateBirthDTO,
  type UpdateBirthDTO,
  type BirthFilters,
  type CalfInfo,
  BirthType,
  CalfStatus,
  CalfVigor,
  DamCondition,
  AssistanceType,
  ReproductiveEventType,
} from '../types'
import { calculateDaysBetween } from '../utils'
import { getServiceById } from './service-service'

// Mock data store
let mockBirths: Birth[] = []
let nextId = 1

// ============================================
// Initialize Mock Data
// ============================================

function initializeMockData() {
  if (mockBirths.length > 0) return // Already initialized

  const baseDate = new Date('2024-01-01')
  
  // Crear 10 partos de ejemplo
  mockBirths = [
    // Partos normales con crías vivas
    {
      id: '1',
      companyId: 'company-1',
      animalId: 'animal-3', // Rosa (madre)
      diagnosisId: '1',
      serviceId: '1',
      type: ReproductiveEventType.BIRTH,
      eventDate: new Date(baseDate.getTime() + 280 * 24 * 60 * 60 * 1000).toISOString(),
      birthType: BirthType.NORMAL,
      assisted: false,
      damCondition: DamCondition.GOOD,
      calves: [
        {
          animalId: 'animal-101', // Cría auto-creada
          sex: 'female',
          status: CalfStatus.ALIVE,
          weight: 32,
          vigor: CalfVigor.STRONG,
        },
      ],
      notes: 'Parto sin complicaciones',
      performedBy: 'Juan Pérez',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'user-1',
    },
    {
      id: '2',
      companyId: 'company-1',
      animalId: 'animal-5', // Luna
      diagnosisId: '2',
      serviceId: '2',
      type: ReproductiveEventType.BIRTH,
      eventDate: new Date(baseDate.getTime() + 285 * 24 * 60 * 60 * 1000).toISOString(),
      birthType: BirthType.NORMAL,
      assisted: false,
      damCondition: DamCondition.GOOD,
      calves: [
        {
          animalId: 'animal-102',
          sex: 'male',
          status: CalfStatus.ALIVE,
          weight: 35,
          vigor: CalfVigor.STRONG,
        },
      ],
      notes: 'Parto normal, ternero vigoroso',
      performedBy: 'Juan Pérez',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'user-1',
    },
    {
      id: '3',
      companyId: 'company-1',
      animalId: 'animal-7', // Estrella
      diagnosisId: '3',
      serviceId: '3',
      type: ReproductiveEventType.BIRTH,
      eventDate: new Date(baseDate.getTime() + 282 * 24 * 60 * 60 * 1000).toISOString(),
      birthType: BirthType.ASSISTED,
      assisted: true,
      assistanceType: AssistanceType.MILD,
      damCondition: DamCondition.GOOD,
      calves: [
        {
          animalId: 'animal-103',
          sex: 'female',
          status: CalfStatus.ALIVE,
          weight: 38,
          vigor: CalfVigor.MODERATE,
        },
      ],
      notes: 'Asistencia leve con tracción',
      performedBy: 'Dr. María González',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'user-1',
    },
    // Partos gemelares
    {
      id: '4',
      companyId: 'company-1',
      animalId: 'animal-13', // Flor
      diagnosisId: '6',
      serviceId: '6',
      type: ReproductiveEventType.BIRTH,
      eventDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      birthType: BirthType.ASSISTED,
      assisted: true,
      assistanceType: AssistanceType.MODERATE,
      damCondition: DamCondition.FAIR,
      calves: [
        {
          animalId: 'animal-104',
          sex: 'male',
          status: CalfStatus.ALIVE,
          weight: 28,
          vigor: CalfVigor.MODERATE,
        },
        {
          animalId: 'animal-105',
          sex: 'female',
          status: CalfStatus.WEAK,
          weight: 25,
          vigor: CalfVigor.WEAK,
        },
      ],
      notes: 'Parto gemelar, segunda cría débil',
      performedBy: 'Dr. María González',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'user-1',
    },
    // Parto con complicaciones
    {
      id: '5',
      companyId: 'company-1',
      animalId: 'animal-15', // Bella
      diagnosisId: '7',
      serviceId: '7',
      type: ReproductiveEventType.BIRTH,
      eventDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
      birthType: BirthType.CESAREAN,
      assisted: true,
      assistanceType: AssistanceType.SEVERE,
      damCondition: DamCondition.FAIR,
      calves: [
        {
          animalId: 'animal-106',
          sex: 'male',
          status: CalfStatus.ALIVE,
          weight: 42,
          vigor: CalfVigor.MODERATE,
        },
      ],
      complications: 'Distocia por tamaño excesivo del ternero',
      notes: 'Cesárea programada por tamaño fetal',
      performedBy: 'Dr. Carlos Ruiz',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'user-1',
    },
    // Mortinato
    {
      id: '6',
      companyId: 'company-1',
      animalId: 'animal-19', // Reina
      serviceId: '9',
      type: ReproductiveEventType.BIRTH,
      eventDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      birthType: BirthType.STILLBIRTH,
      assisted: false,
      damCondition: DamCondition.GOOD,
      calves: [
        {
          animalId: 'animal-107',
          sex: 'female',
          status: CalfStatus.DEAD,
          weight: 30,
        },
      ],
      complications: 'Muerte fetal intrauterina',
      notes: 'Ternero muerto al nacer',
      performedBy: 'Juan Pérez',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'user-1',
    },
  ]

  nextId = mockBirths.length + 1
}

// ============================================
// CRUD Operations
// ============================================

/**
 * Obtiene todos los partos de una compañía con filtros opcionales
 */
export async function getBirths(
  companyId: string,
  filters?: BirthFilters
): Promise<Birth[]> {
  initializeMockData()

  let results = mockBirths.filter((b) => b.companyId === companyId)

  // Aplicar filtros
  if (filters) {
    if (filters.animalId) {
      results = results.filter((b) => b.animalId === filters.animalId)
    }
    if (filters.birthType) {
      results = results.filter((b) => b.birthType === filters.birthType)
    }
    if (filters.damCondition) {
      results = results.filter((b) => b.damCondition === filters.damCondition)
    }
    if (filters.dateFrom) {
      results = results.filter((b) => b.eventDate >= filters.dateFrom!)
    }
    if (filters.dateTo) {
      results = results.filter((b) => b.eventDate <= filters.dateTo!)
    }
  }

  // Ordenar por fecha descendente
  results.sort((a, b) => new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime())

  return results
}

/**
 * Obtiene un parto por ID
 */
export async function getBirthById(
  companyId: string,
  birthId: string
): Promise<Birth | null> {
  initializeMockData()

  const birth = mockBirths.find(
    (b) => b.id === birthId && b.companyId === companyId
  )

  return birth || null
}

/**
 * Obtiene el último parto de un animal específico
 */
export async function getLastBirthByAnimalId(
  companyId: string,
  animalId: string
): Promise<Birth | null> {
  initializeMockData()

  const births = mockBirths
    .filter((b) => b.companyId === companyId && b.animalId === animalId)
    .sort((a, b) => new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime())

  return births[0] || null
}

/**
 * Obtiene todos los partos de un animal (historial completo)
 */
export async function getBirthsByAnimalId(
  companyId: string,
  animalId: string
): Promise<Birth[]> {
  return getBirths(companyId, { animalId })
}

/**
 * RN-11: Crea un nuevo parto con auto-creación de crías
 * 
 * Flujo:
 * 1. Validar datos del parto
 * 2. Obtener padre desde el servicio (si existe)
 * 3. Para cada cría:
 *    - Crear nuevo Animal (registro completo con genealogía)
 *    - Actualizar calfInfo con animalId creado
 * 4. Crear registro de Birth
 * 5. Actualizar madre: reproductiveStatus = OPEN, lastCalvingDate, totalCalvings++
 * 
 * @param companyId ID de la compañía
 * @param data Datos del parto
 * @param userId ID del usuario que registra el parto
 * @returns Parto creado con crías referenciadas
 */
export async function createBirth(
  companyId: string,
  data: CreateBirthDTO,
  userId: string
): Promise<Birth> {
  initializeMockData()

  // Obtener padre desde el servicio (si existe)
  let fatherId: string | undefined = undefined

  if (data.serviceId) {
    const service = await getServiceById(companyId, data.serviceId)
    if (service) {
      fatherId = service.bullId || undefined
    }
  }

  // Guardar fatherId para usarlo en creación de crías
  void fatherId // Evitar warning de variable no usada

  // RN-11: Auto-crear Animal para cada cría
  const processedCalves: CalfInfo[] = []

  for (const calfData of data.calves) {
    // TODO: Integrar con Animal Service para crear registro completo
    // const newAnimal = await createAnimal(companyId, {
    //   identifier: generateCalfIdentifier(calfData.sex),
    //   species: 'bovine', // Copiar de madre
    //   sex: calfData.sex,
    //   birthDate: data.eventDate,
    //   motherId: data.animalId,
    //   fatherId: fatherId,
    //   origin: 'born',
    //   status: calfData.status === CalfStatus.ALIVE ? 'active' : 'dead',
    //   weight: calfData.weight,
    //   currentFarmId: '[copiar de madre]',
    //   currentPastureId: '[copiar de madre]',
    // }, userId)

    // Por ahora, simular el ID del animal creado
    const mockCalfId = `animal-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`

    processedCalves.push({
      animalId: mockCalfId, // ID del Animal recién creado
      sex: calfData.sex,
      status: calfData.status,
      weight: calfData.weight,
      vigor: calfData.vigor,
    })
  }

  const newBirth: Birth = {
    id: `birth-${nextId++}`,
    companyId,
    type: ReproductiveEventType.BIRTH,
    animalId: data.animalId, // Madre
    diagnosisId: data.diagnosisId,
    serviceId: data.serviceId,
    eventDate: data.eventDate,
    birthType: data.birthType,
    assisted: data.assisted,
    assistanceType: data.assistanceType,
    damCondition: data.damCondition,
    calves: processedCalves,
    complications: data.complications,
    notes: data.notes,
    performedBy: data.performedBy,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    createdBy: userId,
  }

  mockBirths.push(newBirth)

  // RN-11: Actualizar madre
  // TODO: Integrar con Animal Service para actualizar:
  // - reproductiveStatus = OPEN
  // - lastCalvingDate = data.eventDate
  // - totalCalvings = totalCalvings + 1
  // - daysOpen = 0
  // - estimatedCalvingDate = null

  return newBirth
}

/**
 * Actualiza un parto existente
 * Nota: No permite actualizar las crías (eso se hace en Animal Service)
 */
export async function updateBirth(
  companyId: string,
  birthId: string,
  data: UpdateBirthDTO
): Promise<Birth | null> {
  initializeMockData()

  const index = mockBirths.findIndex(
    (b) => b.id === birthId && b.companyId === companyId
  )

  if (index === -1) return null

  mockBirths[index] = {
    ...mockBirths[index],
    ...data,
    updatedAt: new Date().toISOString(),
  }

  return mockBirths[index]
}

/**
 * Elimina un parto
 * ADVERTENCIA: Esto NO elimina los animales hijos creados
 */
export async function deleteBirth(
  companyId: string,
  birthId: string
): Promise<boolean> {
  initializeMockData()

  const index = mockBirths.findIndex(
    (b) => b.id === birthId && b.companyId === companyId
  )

  if (index === -1) return false

  mockBirths.splice(index, 1)
  return true
}

/**
 * Obtiene partos recientes (últimos N días)
 */
export async function getRecentBirths(
  companyId: string,
  days: number = 30
): Promise<Birth[]> {
  const dateFrom = new Date()
  dateFrom.setDate(dateFrom.getDate() - days)

  return getBirths(companyId, { dateFrom: dateFrom.toISOString() })
}

/**
 * Obtiene total de partos en un período
 */
export async function getBirthCount(
  companyId: string,
  dateFrom?: string,
  dateTo?: string
): Promise<number> {
  const births = await getBirths(companyId, { dateFrom, dateTo })
  return births.length
}

/**
 * Obtiene total de crías nacidas en un período
 */
export async function getCalfCount(
  companyId: string,
  dateFrom?: string,
  dateTo?: string
): Promise<number> {
  const births = await getBirths(companyId, { dateFrom, dateTo })
  
  return births.reduce((total, birth) => {
    return total + birth.calves.length
  }, 0)
}

/**
 * Obtiene total de crías vivas nacidas en un período
 */
export async function getLiveCalfCount(
  companyId: string,
  dateFrom?: string,
  dateTo?: string
): Promise<number> {
  const births = await getBirths(companyId, { dateFrom, dateTo })
  
  return births.reduce((total, birth) => {
    const liveCalves = birth.calves.filter((c) => c.status === CalfStatus.ALIVE)
    return total + liveCalves.length
  }, 0)
}

/**
 * Calcula tasa de mortalidad de crías en un período
 */
export async function getCalfMortalityRate(
  companyId: string,
  dateFrom?: string,
  dateTo?: string
): Promise<number> {
  const totalCalves = await getCalfCount(companyId, dateFrom, dateTo)
  const liveCalves = await getLiveCalfCount(companyId, dateFrom, dateTo)
  
  if (totalCalves === 0) return 0
  
  const deadCalves = totalCalves - liveCalves
  return Math.round((deadCalves / totalCalves) * 100)
}

/**
 * Obtiene intervalo promedio entre partos para una hembra
 */
export async function getAverageCalvingIntervalForAnimal(
  companyId: string,
  animalId: string
): Promise<number | null> {
  const births = await getBirthsByAnimalId(companyId, animalId)
  
  if (births.length < 2) return null
  
  // Ordenar por fecha ascendente
  births.sort((a, b) => new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime())
  
  let totalInterval = 0
  let count = 0
  
  for (let i = 1; i < births.length; i++) {
    const interval = calculateDaysBetween(births[i - 1].eventDate, births[i].eventDate)
    totalInterval += interval
    count++
  }
  
  return count > 0 ? Math.round(totalInterval / count) : null
}

/**
 * Obtiene partos con complicaciones en un período
 */
export async function getBirthsWithComplications(
  companyId: string,
  dateFrom?: string,
  dateTo?: string
): Promise<Birth[]> {
  const births = await getBirths(companyId, { dateFrom, dateTo })
  
  return births.filter(
    (b) =>
      b.complications ||
      b.birthType === BirthType.CESAREAN ||
      b.damCondition === DamCondition.POOR ||
      b.damCondition === DamCondition.DEAD ||
      b.calves.some((c) => c.status === CalfStatus.DEAD || c.status === CalfStatus.WEAK)
  )
}
