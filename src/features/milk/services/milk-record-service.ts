/**
 * Milk Record Service
 * 
 * Gestión de registros individuales de ordeño
 * TODO: Migrar a Amplify Gen 2 GraphQL
 */

import type {
  MilkRecord,
  CreateMilkRecordDTO,
  UpdateMilkRecordDTO,
  MilkRecordFilters,
  MilkingSession,
  MilkQuality,
} from '../types'
import { MilkingSession as MS, MilkQuality as MQ } from '../types'
import { validateUniqueMilkingSession } from '../schemas'
import { getDefaultMilkingSession } from '../utils'

// ============================================
// Mock Data Store
// ============================================

let mockRecords: MilkRecord[] = [
  {
    id: 'mr-001',
    companyId: 'company-1',
    animalId: 'animal-001',
    milkingSession: MS.MORNING,
    eventDate: '2024-01-15',
    eventTime: '06:30',
    liters: 12.5,
    quality: MQ.GOOD,
    recordedBy: 'user-1',
    recordedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'mr-002',
    companyId: 'company-1',
    animalId: 'animal-001',
    milkingSession: MS.AFTERNOON,
    eventDate: '2024-01-15',
    eventTime: '15:00',
    liters: 10.2,
    quality: MQ.GOOD,
    recordedBy: 'user-1',
    recordedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'mr-003',
    companyId: 'company-1',
    animalId: 'animal-002',
    milkingSession: MS.MORNING,
    eventDate: '2024-01-15',
    eventTime: '06:45',
    liters: 15.8,
    quality: MQ.GOOD,
    recordedBy: 'user-1',
    recordedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'mr-004',
    companyId: 'company-1',
    animalId: 'animal-002',
    milkingSession: MS.AFTERNOON,
    eventDate: '2024-01-15',
    eventTime: '14:30',
    liters: 13.2,
    quality: MQ.GOOD,
    recordedBy: 'user-1',
    recordedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'mr-005',
    companyId: 'company-1',
    animalId: 'animal-003',
    milkingSession: MS.MORNING,
    eventDate: '2024-01-15',
    eventTime: '07:00',
    liters: 8.5,
    quality: MQ.REGULAR,
    abnormalities: ['watery'],
    recordedBy: 'user-1',
    recordedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'mr-006',
    companyId: 'company-1',
    animalId: 'animal-001',
    milkingSession: MS.MORNING,
    eventDate: '2024-01-16',
    eventTime: '06:25',
    liters: 11.8,
    quality: MQ.GOOD,
    recordedBy: 'user-1',
    recordedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'mr-007',
    companyId: 'company-1',
    animalId: 'animal-001',
    milkingSession: MS.AFTERNOON,
    eventDate: '2024-01-16',
    eventTime: '15:10',
    liters: 9.5,
    quality: MQ.GOOD,
    recordedBy: 'user-1',
    recordedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'mr-008',
    companyId: 'company-1',
    animalId: 'animal-002',
    milkingSession: MS.MORNING,
    eventDate: '2024-01-15',
    eventTime: '06:50',
    liters: 14.3,
    quality: MQ.GOOD,
    recordedBy: 'user-1',
    recordedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'mr-009',
    companyId: 'company-1',
    animalId: 'animal-003',
    milkingSession: MS.MORNING,
    eventDate: '2024-01-15',
    eventTime: '07:10',
    liters: 9.8,
    quality: MQ.POOR,
    abnormalities: ['bloody', 'mastitis_suspected'],
    notes: 'Posible mastitis, revisar',
    recordedBy: 'user-1',
    recordedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'mr-010',
    companyId: 'company-1',
    animalId: 'animal-004',
    milkingSession: MS.MORNING,
    eventDate: '2024-01-15',
    eventTime: '06:20',
    liters: 18.5,
    quality: MQ.GOOD,
    recordedBy: 'user-1',
    recordedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
]

// ============================================
// CRUD Operations
// ============================================

/**
 * Obtiene todos los registros de ordeño con filtros opcionales
 */
export async function getMilkRecords(
  companyId: string,
  filters?: MilkRecordFilters
): Promise<MilkRecord[]> {
  // Simular delay de red
  await new Promise((resolve) => setTimeout(resolve, 100))

  let filtered = mockRecords.filter((r) => r.companyId === companyId)

  // Aplicar filtros
  if (filters?.animalId) {
    filtered = filtered.filter((r) => r.animalId === filters.animalId)
  }

  if (filters?.milkingSession) {
    filtered = filtered.filter((r) => r.milkingSession === filters.milkingSession)
  }

  if (filters?.startDate) {
    filtered = filtered.filter((r) => r.eventDate >= filters.startDate!)
  }

  if (filters?.endDate) {
    filtered = filtered.filter((r) => r.eventDate <= filters.endDate!)
  }

  if (filters?.quality) {
    filtered = filtered.filter((r) => r.quality === filters.quality)
  }

  if (filters?.hasAbnormalities !== undefined) {
    filtered = filtered.filter((r) => {
      const hasAbnormalities = !!r.abnormalities && r.abnormalities.length > 0
      return hasAbnormalities === filters.hasAbnormalities
    })
  }

  // Ordenar por fecha más reciente primero
  return filtered.sort((a, b) => {
    const dateComparison = b.eventDate.localeCompare(a.eventDate)
    if (dateComparison !== 0) return dateComparison
    return b.eventTime.localeCompare(a.eventTime)
  })
}

/**
 * Obtiene un registro específico por ID
 */
export async function getMilkRecordById(
  id: string,
  companyId: string
): Promise<MilkRecord | null> {
  await new Promise((resolve) => setTimeout(resolve, 50))

  const record = mockRecords.find((r) => r.id === id && r.companyId === companyId)
  return record || null
}

/**
 * Obtiene registros de un animal específico
 */
export async function getMilkRecordsByAnimal(
  animalId: string,
  companyId: string,
  startDate?: string,
  endDate?: string
): Promise<MilkRecord[]> {
  return getMilkRecords(companyId, { animalId, startDate, endDate })
}

/**
 * Obtiene registros de una sesión específica
 */
export async function getMilkRecordsBySession(
  session: MilkingSession,
  companyId: string,
  date?: string
): Promise<MilkRecord[]> {
  return getMilkRecords(companyId, { milkingSession: session, startDate: date, endDate: date })
}

/**
 * Crea un nuevo registro de ordeño
 * RN-01: Validar sesión única por animal/día
 */
export async function createMilkRecord(
  data: CreateMilkRecordDTO,
  companyId: string,
  userId: string
): Promise<MilkRecord> {
  await new Promise((resolve) => setTimeout(resolve, 150))

  // Validar sesión única (RN-01)
  const validation = validateUniqueMilkingSession(
    data.animalId,
    data.eventDate,
    data.milkingSession,
    mockRecords
  )

  if (!validation.valid) {
    throw new Error(validation.message)
  }

  const newRecord: MilkRecord = {
    id: `mr-${Date.now()}`,
    companyId,
    animalId: data.animalId,
    milkingSession: data.milkingSession,
    eventDate: data.eventDate,
    eventTime: data.eventTime,
    liters: data.liters,
    quality: data.quality,
    abnormalities: data.abnormalities,
    notes: data.notes,
    recordedBy: userId,
    recordedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  mockRecords.push(newRecord)
  return newRecord
}

/**
 * Crea registro rápido (versión simplificada)
 * RUX-01: Auto-detecta sesión y fecha
 */
export async function createQuickRecord(
  animalId: string,
  liters: number,
  companyId: string,
  userId: string,
  notes?: string
): Promise<MilkRecord> {
  const now = new Date()
  const eventDate = now.toISOString().split('T')[0]
  const eventTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
  const milkingSession = getDefaultMilkingSession(eventTime)

  return createMilkRecord(
    {
      animalId,
      milkingSession,
      eventDate,
      eventTime,
      liters,
      notes,
    },
    companyId,
    userId
  )
}

/**
 * Actualiza un registro existente
 */
export async function updateMilkRecord(
  id: string,
  data: UpdateMilkRecordDTO,
  companyId: string
): Promise<MilkRecord> {
  await new Promise((resolve) => setTimeout(resolve, 150))

  const index = mockRecords.findIndex((r) => r.id === id && r.companyId === companyId)

  if (index === -1) {
    throw new Error('Registro no encontrado')
  }

  const updated: MilkRecord = {
    ...mockRecords[index],
    ...data,
    updatedAt: new Date().toISOString(),
  }

  mockRecords[index] = updated
  return updated
}

/**
 * Elimina un registro
 */
export async function deleteMilkRecord(
  id: string,
  companyId: string
): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  const index = mockRecords.findIndex((r) => r.id === id && r.companyId === companyId)

  if (index === -1) {
    throw new Error('Registro no encontrado')
  }

  mockRecords.splice(index, 1)
}

// ============================================
// Utility Queries
// ============================================

/**
 * Obtiene el último registro de un animal
 */
export async function getLastMilkRecord(
  animalId: string,
  companyId: string
): Promise<MilkRecord | null> {
  const records = await getMilkRecordsByAnimal(animalId, companyId)
  return records.length > 0 ? records[0] : null
}

/**
 * Verifica si ya existe registro para una sesión
 */
export async function hasRecordForSession(
  animalId: string,
  date: string,
  session: MilkingSession,
  companyId: string
): Promise<boolean> {
  const records = await getMilkRecords(companyId, {
    animalId,
    milkingSession: session,
    startDate: date,
    endDate: date,
  })
  return records.length > 0
}

/**
 * Cuenta registros de un animal en un período
 */
export async function countRecordsByAnimal(
  animalId: string,
  companyId: string,
  startDate?: string,
  endDate?: string
): Promise<number> {
  const records = await getMilkRecordsByAnimal(animalId, companyId, startDate, endDate)
  return records.length
}

/**
 * Obtiene registros con anormalidades
 */
export async function getRecordsWithAbnormalities(
  companyId: string,
  animalId?: string
): Promise<MilkRecord[]> {
  return getMilkRecords(companyId, { animalId, hasAbnormalities: true })
}

// ============================================
// Test Helpers (para desarrollo)
// ============================================

/**
 * Resetea los datos mock (solo para testing)
 */
export function resetMockData(): void {
  mockRecords = []
}

/**
 * Agrega datos mock (solo para testing)
 */
export function addMockRecords(records: MilkRecord[]): void {
  mockRecords.push(...records)
}
