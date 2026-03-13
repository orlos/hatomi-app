/**
 * Pasture Service
 * 
 * Servicio para gestión de potreros
 */

import { generateClient } from 'aws-amplify/data'
import type { Schema } from '@/amplify/data/resource'
import {
  Pasture,
  CreatePastureDTO,
  UpdatePastureDTO,
  PastureFilters,
  PastureStatus,
  PastureCapacityStatus,
  LocationStatus,
} from '../types'
import { calculateCapacityStatus } from '../utils/movement-helpers'

const client = generateClient<Schema>()

// ============================================
// CRUD OPERATIONS
// ============================================

/**
 * Obtiene todos los potreros con filtros opcionales
 */
export async function getPastures(filters?: PastureFilters): Promise<Pasture[]> {
  try {
    // TODO: Implementar con Amplify Gen 2
    return getMockPastures(filters)
  } catch (error) {
    console.error('Error fetching pastures:', error)
    throw new Error('Error al obtener potreros')
  }
}

/**
 * Obtiene un potrero por ID
 */
export async function getPastureById(id: string): Promise<Pasture> {
  try {
    const pastures = getMockPastures()
    const pasture = pastures.find(p => p.id === id)
    if (!pasture) {
      throw new Error('Potrero no encontrado')
    }
    return pasture
  } catch (error) {
    console.error('Error fetching pasture:', error)
    throw new Error('Error al obtener potrero')
  }
}

/**
 * Obtiene potreros de una finca
 */
export async function getFarmPastures(farmId: string): Promise<Pasture[]> {
  try {
    return getPastures({ farmId })
  } catch (error) {
    console.error('Error fetching farm pastures:', error)
    throw new Error('Error al obtener potreros de la finca')
  }
}

/**
 * Crea un nuevo potrero
 */
export async function createPasture(data: CreatePastureDTO): Promise<Pasture> {
  try {
    // TODO: Implementar con Amplify Gen 2
    const newPasture: Pasture = {
      id: `pasture_${Date.now()}`,
      companyId: 'company_1',
      farmId: data.farmId,
      name: data.name,
      code: data.code,
      capacity: data.capacity,
      currentLoad: 0,
      area: data.area,
      status: data.status || PastureStatus.AVAILABLE,
      description: data.description,
      notes: data.notes,
      createdAt: new Date().toISOString(),
    }

    console.log('Pasture created (mock):', newPasture)
    return newPasture
  } catch (error) {
    console.error('Error creating pasture:', error)
    throw new Error('Error al crear potrero')
  }
}

/**
 * Actualiza un potrero existente
 */
export async function updatePasture(
  id: string,
  data: UpdatePastureDTO
): Promise<Pasture> {
  try {
    const pasture = await getPastureById(id)
    const updatedPasture = {
      ...pasture,
      ...data,
      updatedAt: new Date().toISOString(),
    }

    console.log('Pasture updated (mock):', updatedPasture)
    return updatedPasture
  } catch (error) {
    console.error('Error updating pasture:', error)
    throw new Error('Error al actualizar potrero')
  }
}

/**
 * Elimina un potrero
 */
export async function deletePasture(id: string): Promise<void> {
  try {
    // TODO: Validar que no tiene animales antes de eliminar
    const pasture = await getPastureById(id)
    if (pasture.currentLoad > 0) {
      throw new Error('No se puede eliminar un potrero con animales')
    }

    console.log('Pasture deleted (mock):', id)
  } catch (error) {
    console.error('Error deleting pasture:', error)
    throw error
  }
}

// ============================================
// QUERY FUNCTIONS
// ============================================

/**
 * Obtiene potreros con espacio disponible
 */
export async function getAvailablePastures(farmId?: string): Promise<Pasture[]> {
  try {
    const filters: PastureFilters = {
      hasAvailableSpace: true,
      status: PastureStatus.AVAILABLE,
    }
    if (farmId) {
      filters.farmId = farmId
    }
    return getPastures(filters)
  } catch (error) {
    console.error('Error fetching available pastures:', error)
    throw new Error('Error al obtener potreros disponibles')
  }
}

/**
 * Obtiene estado de capacidad de todos los potreros de una finca
 */
export async function getFarmLocationStatus(farmId: string): Promise<LocationStatus> {
  try {
    const pastures = await getFarmPastures(farmId)
    
    const capacityStatuses = pastures.map(calculateCapacityStatus)
    const totalAnimals = pastures.reduce((sum, p) => sum + p.currentLoad, 0)
    const totalCapacity = pastures.reduce((sum, p) => sum + p.capacity, 0)
    const averageCapacity = totalCapacity > 0
      ? Math.round((totalAnimals / totalCapacity) * 100)
      : 0

    const pasturesInUse = pastures.filter(p => p.currentLoad > 0).length
    const pasturesResting = pastures.filter(
      p => p.status === PastureStatus.RESTING
    ).length

    return {
      farmId,
      farmName: 'La Esperanza', // TODO: Get from farm service
      totalAnimals,
      totalPastures: pastures.length,
      pasturesInUse,
      pasturesResting,
      averageCapacity,
      pastures: capacityStatuses,
    }
  } catch (error) {
    console.error('Error fetching location status:', error)
    throw new Error('Error al obtener estado de ubicaciones')
  }
}

// ============================================
// MOCK DATA
// ============================================

function getMockPastures(filters?: PastureFilters): Pasture[] {
  const mockPastures: Pasture[] = [
    {
      id: 'pasture_001',
      companyId: 'company_1',
      farmId: 'farm_001',
      farmName: 'La Esperanza',
      name: 'Potrero Norte',
      code: 'PN',
      capacity: 30,
      currentLoad: 23,
      area: 5.5,
      status: PastureStatus.AVAILABLE,
      description: 'Potrero principal con buena sombra',
      lastRotationDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'pasture_002',
      companyId: 'company_1',
      farmId: 'farm_001',
      farmName: 'La Esperanza',
      name: 'Potrero Sur',
      code: 'PS',
      capacity: 50,
      currentLoad: 48,
      area: 8.0,
      status: PastureStatus.AVAILABLE,
      description: 'Potrero grande para rotación',
      lastRotationDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'pasture_003',
      companyId: 'company_1',
      farmId: 'farm_001',
      farmName: 'La Esperanza',
      name: 'Lote 1',
      code: 'L1',
      capacity: 50,
      currentLoad: 50,
      area: 10.0,
      status: PastureStatus.AVAILABLE,
      description: 'Lote de engorde',
      lastRotationDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'pasture_004',
      companyId: 'company_1',
      farmId: 'farm_001',
      farmName: 'La Esperanza',
      name: 'Lote 2',
      code: 'L2',
      capacity: 50,
      currentLoad: 0,
      area: 10.0,
      status: PastureStatus.RESTING,
      description: 'En descanso para recuperación',
      restingSince: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'pasture_005',
      companyId: 'company_1',
      farmId: 'farm_002',
      farmName: 'El Paraíso',
      name: 'Potrero Principal',
      code: 'PP',
      capacity: 100,
      currentLoad: 35,
      area: 15.0,
      status: PastureStatus.AVAILABLE,
      createdAt: new Date(Date.now() - 200 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ]

  let filtered = mockPastures

  if (filters?.farmId) {
    filtered = filtered.filter(p => p.farmId === filters.farmId)
  }

  if (filters?.status) {
    const statuses = Array.isArray(filters.status) ? filters.status : [filters.status]
    filtered = filtered.filter(p => statuses.includes(p.status))
  }

  if (filters?.hasAvailableSpace) {
    filtered = filtered.filter(p => p.currentLoad < p.capacity)
  }

  if (filters?.search) {
    const search = filters.search.toLowerCase()
    filtered = filtered.filter(
      p =>
        p.name.toLowerCase().includes(search) ||
        p.code?.toLowerCase().includes(search)
    )
  }

  return filtered
}
