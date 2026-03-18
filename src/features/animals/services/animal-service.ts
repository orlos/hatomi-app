/**
 * Animals Module - API Service
 * 
 * Service layer for animal-related API calls.
 * Handles all communication with Amplify backend.
 * Falls back to mock data when Amplify is not configured.
 */

import type {
  Animal,
  CreateAnimalDTO,
  UpdateAnimalDTO,
  UpdateAnimalStatusDTO,
  AnimalFilters,
  AnimalSort,
  AnimalListResponse,
} from '../types'
import { MOCK_ANIMALS } from './mock-animals'

// Flag to use mock data (true when Amplify is not configured)
const USE_MOCK_DATA = true

// Amplify client (commented out for now)
// import { generateClient } from 'aws-amplify/data'
// import type { Schema } from '@/amplify/data/resource'
// const client = generateClient<Schema>()

// Mock data storage
let mockAnimalsStore = [...MOCK_ANIMALS]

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
    if (USE_MOCK_DATA) {
      // Mock implementation
      await new Promise((resolve) => setTimeout(resolve, 300)) // Simulate network delay
      
      let items = [...mockAnimalsStore]
      
      // Apply filters
      if (filters) {
        items = applyFilters(items, filters)
      }
      
      // Apply sorting
      if (sort) {
        items = sortAnimals(items, sort)
      }
      
      // Apply limit
      items = items.slice(0, limit)
      
      return {
        items,
        nextToken: undefined,
        total: items.length,
      }
    }
    
    // Original Amplify implementation (commented out)
    // const { data, errors, nextToken: token } = await client.models.Animal.list({
    //   filter: buildFilters(filters),
    //   limit,
    //   nextToken,
    // })
    // if (errors) {
    //   throw new Error(errors[0].message)
    // }
    // let items = data as Animal[]
    // if (sort) {
    //   items = sortAnimals(items, sort)
    // }
    // return {
    //   items,
    //   nextToken: token,
    //   total: data.length,
    // }
    
    throw new Error('Amplify not configured')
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
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 200))
      return mockAnimalsStore.find((a) => a.id === id) || null
    }
    throw new Error('Amplify not configured')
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
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 200))
      return mockAnimalsStore.find(
        (a) => a.identifier === identifier && a.companyId === companyId
      ) || null
    }
    throw new Error('Amplify not configured')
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
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 200))
      const lowerSearch = searchTerm.toLowerCase()
      return mockAnimalsStore
        .filter(
          (a) =>
            a.companyId === companyId &&
            (a.identifier.toLowerCase().includes(lowerSearch) ||
              a.name?.toLowerCase().includes(lowerSearch))
        )
        .slice(0, limit)
    }
    throw new Error('Amplify not configured')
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
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 500))
      const newAnimal: Animal = {
        id: `animal-${Date.now()}`,
        ...data,
        species: 'bovine',
        status: 'active',
        statusChangedAt: new Date().toISOString(),
        lastLocationUpdate: new Date().toISOString(),
        photos: data.photos || [],
        primaryPhotoIndex: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      mockAnimalsStore.push(newAnimal)
      return newAnimal
    }
    throw new Error('Amplify not configured')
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
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 400))
      const index = mockAnimalsStore.findIndex((a) => a.id === id)
      if (index === -1) {
        throw new Error('Animal not found')
      }
      mockAnimalsStore[index] = {
        ...mockAnimalsStore[index],
        ...data,
        updatedAt: new Date().toISOString(),
        ...(data.currentFarmId && {
          lastLocationUpdate: new Date().toISOString(),
        }),
      }
      return mockAnimalsStore[index]
    }
    throw new Error('Amplify not configured')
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
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 300))
      const index = mockAnimalsStore.findIndex((a) => a.id === id)
      if (index === -1) {
        throw new Error('Animal not found')
      }
      mockAnimalsStore[index] = {
        ...mockAnimalsStore[index],
        status: data.status,
        statusReason: data.statusReason,
        statusChangedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      return mockAnimalsStore[index]
    }
    throw new Error('Amplify not configured')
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
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 300))
      const index = mockAnimalsStore.findIndex((a) => a.id === id)
      if (index !== -1) {
        mockAnimalsStore.splice(index, 1)
      }
      return
    }
    throw new Error('Amplify not configured')
  } catch (error) {
    console.error('Error deleting animal:', error)
    throw error
  }
}

// ============================================
// Helper Functions
// ============================================

/**
 * Apply filters to animals array (for mock data)
 */
function applyFilters(animals: Animal[], filters: AnimalFilters): Animal[] {
  let result = [...animals]
  
  if (filters.search) {
    const lowerSearch = filters.search.toLowerCase()
    result = result.filter(
      (a) =>
        a.identifier.toLowerCase().includes(lowerSearch) ||
        a.name?.toLowerCase().includes(lowerSearch)
    )
  }
  
  if (filters.sex) {
    result = result.filter((a) => a.sex === filters.sex)
  }
  
  if (filters.status) {
    result = result.filter((a) => a.status === filters.status)
  }
  
  if (filters.farmId) {
    result = result.filter((a) => a.currentFarmId === filters.farmId)
  }
  
  if (filters.pastureId) {
    result = result.filter((a) => a.currentPastureId === filters.pastureId)
  }
  
  if (filters.herdId) {
    result = result.filter((a) => a.currentHerdId === filters.herdId)
  }
  
  if (filters.breed) {
    result = result.filter((a) => a.breed === filters.breed)
  }
  
  return result
}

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
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 200))
      const animals = mockAnimalsStore.filter((a) => a.companyId === companyId)
      return {
        total: animals.length,
        active: animals.filter((a) => a.status === 'active').length,
        male: animals.filter((a) => a.sex === 'male').length,
        female: animals.filter((a) => a.sex === 'female').length,
      }
    }
    throw new Error('Amplify not configured')
  } catch (error) {
    console.error('Error fetching statistics:', error)
    throw error
  }
}
