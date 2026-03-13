/**
 * Animals Module - API Service
 * 
 * Service layer for animal-related API calls.
 * Handles all communication with Amplify backend.
 */

import { generateClient } from 'aws-amplify/data'
import type { Schema } from '@/amplify/data/resource'
import type {
  Animal,
  CreateAnimalDTO,
  UpdateAnimalDTO,
  UpdateAnimalStatusDTO,
  AnimalFilters,
  AnimalSort,
  AnimalListResponse,
} from '../types'

const client = generateClient<Schema>()

// ============================================
// Query Functions
// ============================================

/**
 * Get all animals with optional filters and pagination
 */
export async function getAnimals(
  filters?: AnimalFilters,
  sort?: AnimalSort,
  limit = 50,
  nextToken?: string
): Promise<AnimalListResponse> {
  try {
    const { data, errors, nextToken: token } = await client.models.Animal.list({
      filter: buildFilters(filters),
      limit,
      nextToken,
    })

    if (errors) {
      throw new Error(errors[0].message)
    }

    // Apply client-side sorting if needed
    let items = data as Animal[]
    if (sort) {
      items = sortAnimals(items, sort)
    }

    return {
      items,
      nextToken: token,
      total: data.length,
    }
  } catch (error) {
    console.error('Error fetching animals:', error)
    throw error
  }
}

/**
 * Get single animal by ID
 */
export async function getAnimalById(id: string): Promise<Animal | null> {
  try {
    const { data, errors } = await client.models.Animal.get({ id })

    if (errors) {
      throw new Error(errors[0].message)
    }

    return data as Animal | null
  } catch (error) {
    console.error('Error fetching animal:', error)
    throw error
  }
}

/**
 * Get animal by identifier
 */
export async function getAnimalByIdentifier(
  identifier: string,
  companyId: string
): Promise<Animal | null> {
  try {
    const { data, errors } = await client.models.Animal.list({
      filter: {
        identifier: { eq: identifier },
        companyId: { eq: companyId },
      },
    })

    if (errors) {
      throw new Error(errors[0].message)
    }

    return data[0] as Animal | null
  } catch (error) {
    console.error('Error fetching animal by identifier:', error)
    throw error
  }
}

/**
 * Search animals by identifier or name
 */
export async function searchAnimals(
  searchTerm: string,
  companyId: string,
  limit = 20
): Promise<Animal[]> {
  try {
    const { data, errors } = await client.models.Animal.list({
      filter: {
        companyId: { eq: companyId },
        or: [
          { identifier: { contains: searchTerm } },
          { name: { contains: searchTerm } },
        ],
      },
      limit,
    })

    if (errors) {
      throw new Error(errors[0].message)
    }

    return data as Animal[]
  } catch (error) {
    console.error('Error searching animals:', error)
    throw error
  }
}

// ============================================
// Mutation Functions
// ============================================

/**
 * Create new animal
 */
export async function createAnimal(data: CreateAnimalDTO): Promise<Animal> {
  try {
    const { data: animal, errors } = await client.models.Animal.create({
      ...data,
      species: 'bovine', // MVP: only bovines
      status: 'active',
      statusChangedAt: new Date().toISOString(),
      lastLocationUpdate: new Date().toISOString(),
      photos: data.photos || [],
      primaryPhotoIndex: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    })

    if (errors) {
      throw new Error(errors[0].message)
    }

    return animal as Animal
  } catch (error) {
    console.error('Error creating animal:', error)
    throw error
  }
}

/**
 * Update animal information
 */
export async function updateAnimal(
  id: string,
  data: UpdateAnimalDTO
): Promise<Animal> {
  try {
    const { data: animal, errors } = await client.models.Animal.update({
      id,
      ...data,
      updatedAt: new Date().toISOString(),
      ...(data.currentFarmId && {
        lastLocationUpdate: new Date().toISOString(),
      }),
    })

    if (errors) {
      throw new Error(errors[0].message)
    }

    return animal as Animal
  } catch (error) {
    console.error('Error updating animal:', error)
    throw error
  }
}

/**
 * Update animal status
 */
export async function updateAnimalStatus(
  id: string,
  data: UpdateAnimalStatusDTO
): Promise<Animal> {
  try {
    const { data: animal, errors } = await client.models.Animal.update({
      id,
      status: data.status,
      statusReason: data.statusReason,
      statusChangedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    })

    if (errors) {
      throw new Error(errors[0].message)
    }

    return animal as Animal
  } catch (error) {
    console.error('Error updating animal status:', error)
    throw error
  }
}

/**
 * Delete animal (soft delete)
 */
export async function deleteAnimal(id: string): Promise<void> {
  try {
    const { errors } = await client.models.Animal.delete({ id })

    if (errors) {
      throw new Error(errors[0].message)
    }
  } catch (error) {
    console.error('Error deleting animal:', error)
    throw error
  }
}

// ============================================
// Helper Functions
// ============================================

/**
 * Build DynamoDB filter from AnimalFilters
 */
function buildFilters(filters?: AnimalFilters): any {
  if (!filters) return undefined

  const filter: any = {}

  if (filters.search) {
    filter.or = [
      { identifier: { contains: filters.search } },
      { name: { contains: filters.search } },
    ]
  }

  if (filters.sex) {
    filter.sex = { eq: filters.sex }
  }

  if (filters.status) {
    filter.status = { eq: filters.status }
  }

  if (filters.farmId) {
    filter.currentFarmId = { eq: filters.farmId }
  }

  if (filters.pastureId) {
    filter.currentPastureId = { eq: filters.pastureId }
  }

  if (filters.herdId) {
    filter.currentHerdId = { eq: filters.herdId }
  }

  if (filters.breed) {
    filter.breed = { eq: filters.breed }
  }

  return Object.keys(filter).length > 0 ? filter : undefined
}

/**
 * Client-side sorting of animals
 */
function sortAnimals(animals: Animal[], sort: AnimalSort): Animal[] {
  return [...animals].sort((a, b) => {
    let comparison = 0

    switch (sort.field) {
      case 'identifier':
        comparison = a.identifier.localeCompare(b.identifier)
        break
      case 'name':
        comparison = (a.name || '').localeCompare(b.name || '')
        break
      case 'birthDate':
        comparison =
          new Date(a.birthDate).getTime() - new Date(b.birthDate).getTime()
        break
      case 'createdAt':
        comparison =
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        break
      case 'updatedAt':
        comparison =
          new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime()
        break
    }

    return sort.direction === 'asc' ? comparison : -comparison
  })
}

// ============================================
// Statistics Functions
// ============================================

/**
 * Get animal statistics
 */
export async function getAnimalStatistics(
  companyId: string
): Promise<{
  total: number
  active: number
  male: number
  female: number
}> {
  try {
    const { data, errors } = await client.models.Animal.list({
      filter: { companyId: { eq: companyId } },
    })

    if (errors) {
      throw new Error(errors[0].message)
    }

    const animals = data as Animal[]

    return {
      total: animals.length,
      active: animals.filter((a) => a.status === 'active').length,
      male: animals.filter((a) => a.sex === 'male').length,
      female: animals.filter((a) => a.sex === 'female').length,
    }
  } catch (error) {
    console.error('Error fetching statistics:', error)
    throw error
  }
}
