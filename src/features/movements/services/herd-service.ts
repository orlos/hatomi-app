/**
 * Herd Service
 * 
 * Servicio para gestión de hatos/grupos de animales
 */

import { generateClient } from 'aws-amplify/data'
import type { Schema } from '@/amplify/data/resource'
import {
  Herd,
  CreateHerdDTO,
  UpdateHerdDTO,
  HerdFilters,
  HerdPurpose,
} from '../types'

const client = generateClient<Schema>()

// ============================================
// CRUD OPERATIONS
// ============================================

/**
 * Obtiene todos los hatos con filtros opcionales
 */
export async function getHerds(filters?: HerdFilters): Promise<Herd[]> {
  try {
    // TODO: Implementar con Amplify Gen 2
    return getMockHerds(filters)
  } catch (error) {
    console.error('Error fetching herds:', error)
    throw new Error('Error al obtener hatos')
  }
}

/**
 * Obtiene un hato por ID
 */
export async function getHerdById(id: string): Promise<Herd> {
  try {
    const herds = getMockHerds()
    const herd = herds.find(h => h.id === id)
    if (!herd) {
      throw new Error('Hato no encontrado')
    }
    return herd
  } catch (error) {
    console.error('Error fetching herd:', error)
    throw new Error('Error al obtener hato')
  }
}

/**
 * Obtiene hatos de una finca
 */
export async function getFarmHerds(farmId: string): Promise<Herd[]> {
  try {
    return getHerds({ farmId })
  } catch (error) {
    console.error('Error fetching farm herds:', error)
    throw new Error('Error al obtener hatos de la finca')
  }
}

/**
 * Crea un nuevo hato
 */
export async function createHerd(data: CreateHerdDTO): Promise<Herd> {
  try {
    // TODO: Implementar con Amplify Gen 2
    const newHerd: Herd = {
      id: `herd_${Date.now()}`,
      companyId: 'company_1',
      name: data.name,
      code: data.code,
      purpose: data.purpose,
      farmId: data.farmId,
      animalCount: 0,
      description: data.description,
      notes: data.notes,
      createdAt: new Date().toISOString(),
    }

    console.log('Herd created (mock):', newHerd)
    return newHerd
  } catch (error) {
    console.error('Error creating herd:', error)
    throw new Error('Error al crear hato')
  }
}

/**
 * Actualiza un hato existente
 */
export async function updateHerd(
  id: string,
  data: UpdateHerdDTO
): Promise<Herd> {
  try {
    const herd = await getHerdById(id)
    const updatedHerd = {
      ...herd,
      ...data,
      updatedAt: new Date().toISOString(),
    }

    console.log('Herd updated (mock):', updatedHerd)
    return updatedHerd
  } catch (error) {
    console.error('Error updating herd:', error)
    throw new Error('Error al actualizar hato')
  }
}

/**
 * Elimina un hato
 */
export async function deleteHerd(id: string): Promise<void> {
  try {
    // TODO: Validar que no tiene animales antes de eliminar
    const herd = await getHerdById(id)
    if (herd.animalCount > 0) {
      throw new Error('No se puede eliminar un hato con animales')
    }

    console.log('Herd deleted (mock):', id)
  } catch (error) {
    console.error('Error deleting herd:', error)
    throw error
  }
}

// ============================================
// QUERY FUNCTIONS
// ============================================

/**
 * Obtiene hatos por propósito
 */
export async function getHerdsByPurpose(purpose: HerdPurpose): Promise<Herd[]> {
  try {
    return getHerds({ purpose })
  } catch (error) {
    console.error('Error fetching herds by purpose:', error)
    throw new Error('Error al obtener hatos por propósito')
  }
}

// ============================================
// STATISTICS
// ============================================

/**
 * Obtiene resumen de hatos de una finca
 */
export async function getFarmHerdsSummary(farmId: string) {
  try {
    const herds = await getFarmHerds(farmId)
    
    const totalAnimals = herds.reduce((sum, h) => sum + h.animalCount, 0)
    
    const byPurpose: Record<HerdPurpose, number> = {
      [HerdPurpose.BREEDING]: 0,
      [HerdPurpose.FATTENING]: 0,
      [HerdPurpose.DAIRY]: 0,
      [HerdPurpose.REPLACEMENT]: 0,
      [HerdPurpose.OTHER]: 0,
    }

    herds.forEach(h => {
      byPurpose[h.purpose]++
    })

    return {
      totalHerds: herds.length,
      totalAnimals,
      byPurpose,
      herds,
    }
  } catch (error) {
    console.error('Error fetching herds summary:', error)
    throw new Error('Error al obtener resumen de hatos')
  }
}

// ============================================
// MOCK DATA
// ============================================

function getMockHerds(filters?: HerdFilters): Herd[] {
  const mockHerds: Herd[] = [
    {
      id: 'herd_001',
      companyId: 'company_1',
      farmId: 'farm_001',
      name: 'Hato Principal',
      code: 'HP',
      purpose: HerdPurpose.BREEDING,
      animalCount: 45,
      averageAge: 3.5,
      averageWeight: 450,
      description: 'Hato de reproducción principal',
      notes: 'Vacas de alta genética',
      createdAt: new Date(Date.now() - 730 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'herd_002',
      companyId: 'company_1',
      farmId: 'farm_001',
      name: 'Hato de Cría',
      code: 'HC',
      purpose: HerdPurpose.BREEDING,
      animalCount: 20,
      averageAge: 2.5,
      description: 'Novillas de primer parto',
      createdAt: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'herd_003',
      companyId: 'company_1',
      farmId: 'farm_001',
      name: 'Lote de Engorde',
      code: 'LE',
      purpose: HerdPurpose.FATTENING,
      animalCount: 80,
      averageAge: 1.8,
      averageWeight: 380,
      description: 'Para venta en 6 meses',
      createdAt: new Date(Date.now() - 180 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'herd_004',
      companyId: 'company_1',
      farmId: 'farm_002',
      name: 'Hato Lechero',
      code: 'HL',
      purpose: HerdPurpose.DAIRY,
      animalCount: 35,
      averageAge: 4.0,
      description: 'Producción diaria de leche',
      createdAt: new Date(Date.now() - 500 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ]

  let filtered = mockHerds

  if (filters?.farmId) {
    filtered = filtered.filter(h => h.farmId === filters.farmId)
  }

  if (filters?.purpose) {
    const purposes = Array.isArray(filters.purpose) ? filters.purpose : [filters.purpose]
    filtered = filtered.filter(h => purposes.includes(h.purpose))
  }

  if (filters?.search) {
    const search = filters.search.toLowerCase()
    filtered = filtered.filter(
      h =>
        h.name.toLowerCase().includes(search) ||
        h.code?.toLowerCase().includes(search)
    )
  }

  return filtered
}
