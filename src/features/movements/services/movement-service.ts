/**
 * Movement Service
 * 
 * Servicio para gestión de movimientos de animales
 */

import { generateClient } from 'aws-amplify/data'
import type { Schema } from '@/amplify/data/resource'
import {
  Movement,
  CreateMovementDTO,
  UpdateMovementDTO,
  ReverseMovementDTO,
  MovementFilters,
  MovementStats,
  MovementType,
  MovementStatus,
  MovementReason,
} from '../types'

const client = generateClient<Schema>()

// ============================================
// CRUD OPERATIONS
// ============================================

/**
 * Obtiene todos los movimientos con filtros opcionales
 */
export async function getMovements(filters?: MovementFilters): Promise<Movement[]> {
  try {
    // TODO: Implementar con Amplify Gen 2
    // const { data } = await client.models.Movement.list({
    //   filter: buildFilters(filters),
    //   limit: filters?.limit || 50,
    // })
    
    // Retornar mock data por ahora
    return getMockMovements(filters)
  } catch (error) {
    console.error('Error fetching movements:', error)
    throw new Error('Error al obtener movimientos')
  }
}

/**
 * Obtiene un movimiento por ID
 */
export async function getMovementById(id: string): Promise<Movement> {
  try {
    // TODO: Implementar con Amplify Gen 2
    // const { data } = await client.models.Movement.get({ id })
    
    // Retornar mock data por ahora
    const movements = getMockMovements()
    const movement = movements.find(m => m.id === id)
    if (!movement) {
      throw new Error('Movimiento no encontrado')
    }
    return movement
  } catch (error) {
    console.error('Error fetching movement:', error)
    throw new Error('Error al obtener movimiento')
  }
}

/**
 * Crea un nuevo movimiento
 */
export async function createMovement(data: CreateMovementDTO): Promise<Movement> {
  try {
    // Validaciones previas
    await validateMovementCreation(data)

    // TODO: Implementar transacción atómica con Amplify Gen 2
    // 1. Crear registro de movimiento
    // 2. Actualizar ubicación de animales
    // 3. Actualizar contadores de capacidad

    // Mock implementation
    const newMovement: Movement = {
      id: `mov_${Date.now()}`,
      companyId: 'company_1', // TODO: Get from auth context
      type: data.type,
      animalIds: data.animalIds,
      animalCount: data.animalIds.length,
      
      originFarmId: data.originFarmId,
      originPastureId: data.originPastureId,
      originHerdId: data.originHerdId,
      
      destinationFarmId: data.destinationFarmId,
      destinationPastureId: data.destinationPastureId,
      destinationHerdId: data.destinationHerdId,
      
      executedAt: data.executedAt || new Date().toISOString(),
      executedBy: 'user_1', // TODO: Get from auth context
      reason: data.reason,
      notes: data.notes,
      originGPS: data.originGPS,
      destinationGPS: data.destinationGPS,
      
      status: MovementStatus.COMPLETED,
      createdAt: new Date().toISOString(),
    }

    console.log('Movement created (mock):', newMovement)
    return newMovement
  } catch (error) {
    console.error('Error creating movement:', error)
    throw error
  }
}

/**
 * Actualiza un movimiento existente
 */
export async function updateMovement(
  id: string,
  data: UpdateMovementDTO
): Promise<Movement> {
  try {
    // TODO: Implementar con Amplify Gen 2
    // Validar ventana de edición (24 horas)
    
    const movement = await getMovementById(id)
    const updatedMovement = {
      ...movement,
      ...data,
      updatedAt: new Date().toISOString(),
    }

    console.log('Movement updated (mock):', updatedMovement)
    return updatedMovement
  } catch (error) {
    console.error('Error updating movement:', error)
    throw new Error('Error al actualizar movimiento')
  }
}

/**
 * Reversa un movimiento (crea movimiento inverso)
 */
export async function reverseMovement(
  id: string,
  data: ReverseMovementDTO
): Promise<Movement> {
  try {
    const originalMovement = await getMovementById(id)

    // Validar que puede ser revertido
    if (originalMovement.status === MovementStatus.REVERSED) {
      throw new Error('Este movimiento ya fue revertido')
    }

    // TODO: Implementar transacción atómica:
    // 1. Marcar movimiento original como REVERSED
    // 2. Crear movimiento inverso (origen ↔ destino)
    // 3. Actualizar ubicaciones de animales
    // 4. Restaurar contadores de capacidad

    const reversedMovement: Movement = {
      ...originalMovement,
      id: `mov_${Date.now()}`,
      // Invertir origen y destino
      originFarmId: originalMovement.destinationFarmId,
      originFarmName: originalMovement.destinationFarmName,
      originPastureId: originalMovement.destinationPastureId,
      originPastureName: originalMovement.destinationPastureName,
      originHerdId: originalMovement.destinationHerdId,
      originHerdName: originalMovement.destinationHerdName,
      
      destinationFarmId: originalMovement.originFarmId,
      destinationFarmName: originalMovement.originFarmName,
      destinationPastureId: originalMovement.originPastureId,
      destinationPastureName: originalMovement.originPastureName,
      destinationHerdId: originalMovement.originHerdId,
      destinationHerdName: originalMovement.originHerdName,
      
      executedAt: new Date().toISOString(),
      executedBy: 'user_1', // TODO: Get from auth
      reason: `Reversión: ${data.reversedReason}`,
      notes: `Movimiento revertido. Original: ${id}`,
      originalMovementId: id,
      createdAt: new Date().toISOString(),
    }

    console.log('Movement reversed (mock):', reversedMovement)
    return reversedMovement
  } catch (error) {
    console.error('Error reversing movement:', error)
    throw error
  }
}

// ============================================
// QUERY FUNCTIONS
// ============================================

/**
 * Obtiene movimientos de un animal específico
 */
export async function getAnimalMovements(animalId: string): Promise<Movement[]> {
  try {
    return getMovements({ animalId })
  } catch (error) {
    console.error('Error fetching animal movements:', error)
    throw new Error('Error al obtener movimientos del animal')
  }
}

/**
 * Obtiene movimientos entre fechas
 */
export async function getMovementsByDateRange(
  fromDate: string,
  toDate: string
): Promise<Movement[]> {
  try {
    return getMovements({ fromDate, toDate })
  } catch (error) {
    console.error('Error fetching movements by date:', error)
    throw new Error('Error al obtener movimientos por fecha')
  }
}

/**
 * Obtiene movimientos de una finca
 */
export async function getFarmMovements(farmId: string): Promise<Movement[]> {
  try {
    // Movimientos donde la finca es origen o destino
    const asOrigin = await getMovements({ originFarmId: farmId })
    const asDestination = await getMovements({ destinationFarmId: farmId })
    
    // Combinar y eliminar duplicados
    const allMovements = [...asOrigin, ...asDestination]
    const uniqueMovements = allMovements.filter(
      (m, index, self) => self.findIndex(m2 => m2.id === m.id) === index
    )
    
    return uniqueMovements
  } catch (error) {
    console.error('Error fetching farm movements:', error)
    throw new Error('Error al obtener movimientos de la finca')
  }
}

// ============================================
// STATISTICS
// ============================================

/**
 * Obtiene estadísticas de movimientos
 */
export async function getMovementStats(): Promise<MovementStats> {
  try {
    const movements = await getMovements()
    
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
    const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000)

    const movementsToday = movements.filter(
      m => new Date(m.executedAt) >= today
    )
    const movementsThisWeek = movements.filter(
      m => new Date(m.executedAt) >= weekAgo
    )
    const movementsThisMonth = movements.filter(
      m => new Date(m.executedAt) >= monthAgo
    )

    const byType: Record<MovementType, number> = {
      [MovementType.PASTURE]: 0,
      [MovementType.FARM]: 0,
      [MovementType.HERD_IN]: 0,
      [MovementType.HERD_OUT]: 0,
    }

    const byReason: Record<string, number> = {}

    movements.forEach(m => {
      byType[m.type]++
      if (m.reason) {
        byReason[m.reason] = (byReason[m.reason] || 0) + 1
      }
    })

    return {
      totalMovements: movements.length,
      movementsToday: movementsToday.length,
      movementsThisWeek: movementsThisWeek.length,
      movementsThisMonth: movementsThisMonth.length,
      animalsMoved: movements.reduce((sum, m) => sum + m.animalCount, 0),
      byType,
      byReason,
    }
  } catch (error) {
    console.error('Error fetching movement stats:', error)
    throw new Error('Error al obtener estadísticas')
  }
}

// ============================================
// VALIDATIONS
// ============================================

/**
 * Valida que se puede crear un movimiento
 */
async function validateMovementCreation(data: CreateMovementDTO): Promise<void> {
  // TODO: Validaciones reales con backend
  // 1. Animales existen y están activos
  // 2. Origen coincide con ubicación actual
  // 3. Destino existe y está disponible
  // 4. Capacidad no excedida (warning, no error)
  
  // Mock validations
  if (data.animalIds.length === 0) {
    throw new Error('Debe seleccionar al menos un animal')
  }

  if (data.originFarmId === data.destinationFarmId &&
      data.originPastureId === data.destinationPastureId) {
    throw new Error('El origen y destino no pueden ser iguales')
  }
}

// ============================================
// MOCK DATA (temporal)
// ============================================

function getMockMovements(filters?: MovementFilters): Movement[] {
  const mockMovements: Movement[] = [
    {
      id: 'mov_001',
      companyId: 'company_1',
      type: MovementType.PASTURE,
      animalIds: ['animal_001'],
      animalCount: 1,
      
      originFarmId: 'farm_001',
      originFarmName: 'La Esperanza',
      originPastureId: 'pasture_001',
      originPastureName: 'Potrero Norte',
      
      destinationFarmId: 'farm_001',
      destinationFarmName: 'La Esperanza',
      destinationPastureId: 'pasture_002',
      destinationPastureName: 'Potrero Sur',
      
      executedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // Hace 2 horas
      executedBy: 'user_001',
      executedByName: 'Juan Pérez',
      reason: MovementReason.ROTATION,
      notes: 'Rotación programada de potrero',
      
      status: MovementStatus.COMPLETED,
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'mov_002',
      companyId: 'company_1',
      type: MovementType.FARM,
      animalIds: Array.from({ length: 15 }, (_, i) => `animal_${i + 10}`),
      animalCount: 15,
      
      originFarmId: 'farm_001',
      originFarmName: 'La Esperanza',
      originPastureId: 'pasture_003',
      originPastureName: 'Lote 1',
      
      destinationFarmId: 'farm_002',
      destinationFarmName: 'El Paraíso',
      destinationPastureId: 'pasture_004',
      destinationPastureName: 'Potrero Principal',
      
      executedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // Ayer
      executedBy: 'user_002',
      executedByName: 'María González',
      reason: MovementReason.SALE,
      notes: 'Traslado para venta',
      
      status: MovementStatus.COMPLETED,
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'mov_003',
      companyId: 'company_1',
      type: MovementType.HERD_IN,
      animalIds: ['animal_025'],
      animalCount: 1,
      
      originFarmId: 'farm_001',
      originFarmName: 'La Esperanza',
      originPastureId: 'pasture_001',
      originPastureName: 'Potrero Norte',
      
      destinationFarmId: 'farm_001',
      destinationFarmName: 'La Esperanza',
      destinationPastureId: 'pasture_001',
      destinationPastureName: 'Potrero Norte',
      destinationHerdId: 'herd_001',
      destinationHerdName: 'Hato de Cría',
      
      executedAt: new Date(Date.now() - 72 * 60 * 60 * 1000).toISOString(), // Hace 3 días
      executedBy: 'user_003',
      executedByName: 'Pedro Martínez',
      reason: MovementReason.BREEDING,
      
      status: MovementStatus.COMPLETED,
      createdAt: new Date(Date.now() - 72 * 60 * 60 * 1000).toISOString(),
    },
  ]

  // Aplicar filtros básicos
  let filtered = mockMovements

  if (filters?.animalId) {
    filtered = filtered.filter(m => m.animalIds.includes(filters.animalId!))
  }

  if (filters?.type) {
    const types = Array.isArray(filters.type) ? filters.type : [filters.type]
    filtered = filtered.filter(m => types.includes(m.type))
  }

  if (filters?.status) {
    filtered = filtered.filter(m => m.status === filters.status)
  }

  return filtered
}
