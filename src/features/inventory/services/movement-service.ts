/**
 * Movement Service
 * 
 * Gestión de movimientos de inventario
 * TODO: Migrar a Amplify Gen 2 GraphQL
 */

import type {
  InventoryMovement,
  CreateMovementDTO,
  UpdateMovementDTO,
  MovementFilters,
  MovementType,
} from '../types'
import {
  MovementType as MT,
  MovementSubtype as MS,
} from '../types'
import {
  calculateStockAfterMovement,
  calculateWeightedAverageCost,
} from '../utils'
import { getInventoryItemById, updateItemStock } from './item-service'
import { validateSufficientStock, validateItemNotDiscontinued } from '../schemas'

// ============================================
// Mock Data Store
// ============================================

let mockMovements: InventoryMovement[] = [
  {
    id: 'mov-001',
    companyId: 'company-1',
    itemId: 'item-001', // Ivermectina
    type: MT.IN,
    subtype: MS.PURCHASE,
    quantity: 50,
    unitCost: 4.5,
    totalCost: 225,
    date: '2024-01-10',
    time: '09:00',
    reason: 'Compra mensual de inventario',
    recordedBy: 'user-1',
    recordedAt: '2024-01-10T09:00:00.000Z',
    stockBefore: 25.5,
    stockAfter: 75.5,
    createdAt: '2024-01-10T09:00:00.000Z',
    updatedAt: '2024-01-10T09:00:00.000Z',
  },
  {
    id: 'mov-002',
    companyId: 'company-1',
    itemId: 'item-001', // Ivermectina
    type: MT.OUT,
    subtype: MS.USE,
    quantity: 30,
    date: '2024-01-15',
    time: '14:30',
    reason: 'Desparasitación de lote 3',
    referenceType: 'treatment',
    referenceId: 'treatment-123',
    recordedBy: 'user-1',
    recordedAt: '2024-01-15T14:30:00.000Z',
    stockBefore: 75.5,
    stockAfter: 45.5,
    createdAt: '2024-01-15T14:30:00.000Z',
    updatedAt: '2024-01-15T14:30:00.000Z',
  },
  {
    id: 'mov-003',
    companyId: 'company-1',
    itemId: 'item-002', // Vacuna Triple
    type: MT.IN,
    subtype: MS.PURCHASE,
    quantity: 100,
    unitCost: 2.25,
    totalCost: 225,
    date: '2024-01-05',
    time: '10:00',
    reason: 'Abastecimiento para programa de vacunación',
    recordedBy: 'user-1',
    recordedAt: '2024-01-05T10:00:00.000Z',
    stockBefore: 35,
    stockAfter: 135,
    createdAt: '2024-01-05T10:00:00.000Z',
    updatedAt: '2024-01-05T10:00:00.000Z',
  },
  {
    id: 'mov-004',
    companyId: 'company-1',
    itemId: 'item-002', // Vacuna Triple
    type: MT.OUT,
    subtype: MS.USE,
    quantity: 50,
    date: '2024-01-12',
    time: '08:00',
    reason: 'Vacunación anual de terneros',
    recordedBy: 'user-1',
    recordedAt: '2024-01-12T08:00:00.000Z',
    stockBefore: 135,
    stockAfter: 85,
    createdAt: '2024-01-12T08:00:00.000Z',
    updatedAt: '2024-01-12T08:00:00.000Z',
  },
  {
    id: 'mov-005',
    companyId: 'company-1',
    itemId: 'item-003', // Concentrado
    type: MT.IN,
    subtype: MS.PURCHASE,
    quantity: 1000,
    unitCost: 0.85,
    totalCost: 850,
    date: '2024-01-08',
    time: '11:00',
    reason: 'Compra quincenal de alimento',
    recordedBy: 'user-1',
    recordedAt: '2024-01-08T11:00:00.000Z',
    stockBefore: 350,
    stockAfter: 1350,
    createdAt: '2024-01-08T11:00:00.000Z',
    updatedAt: '2024-01-08T11:00:00.000Z',
  },
  {
    id: 'mov-006',
    companyId: 'company-1',
    itemId: 'item-003', // Concentrado
    type: MT.OUT,
    subtype: MS.USE,
    quantity: 500,
    date: '2024-01-14',
    time: '16:00',
    reason: 'Alimentación diaria de ganado lechero',
    recordedBy: 'user-1',
    recordedAt: '2024-01-14T16:00:00.000Z',
    stockBefore: 1350,
    stockAfter: 850,
    createdAt: '2024-01-14T16:00:00.000Z',
    updatedAt: '2024-01-14T16:00:00.000Z',
  },
  {
    id: 'mov-007',
    companyId: 'company-1',
    itemId: 'item-004', // Jeringas
    type: MT.OUT,
    subtype: MS.USE,
    quantity: 38,
    date: '2024-01-13',
    time: '09:30',
    reason: 'Uso en tratamientos varios',
    recordedBy: 'user-1',
    recordedAt: '2024-01-13T09:30:00.000Z',
    stockBefore: 50,
    stockAfter: 12,
    createdAt: '2024-01-13T09:30:00.000Z',
    updatedAt: '2024-01-13T09:30:00.000Z',
  },
]

// ============================================
// CRUD Operations
// ============================================

/**
 * Obtiene movimientos con filtros
 */
export async function getInventoryMovements(
  companyId: string,
  filters?: MovementFilters
): Promise<InventoryMovement[]> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  let filtered = mockMovements.filter((m) => m.companyId === companyId)

  // Aplicar filtros
  if (filters?.itemId) {
    filtered = filtered.filter((m) => m.itemId === filters.itemId)
  }

  if (filters?.type) {
    filtered = filtered.filter((m) => m.type === filters.type)
  }

  if (filters?.subtype) {
    filtered = filtered.filter((m) => m.subtype === filters.subtype)
  }

  if (filters?.startDate) {
    filtered = filtered.filter((m) => m.date >= filters.startDate!)
  }

  if (filters?.endDate) {
    filtered = filtered.filter((m) => m.date <= filters.endDate!)
  }

  if (filters?.recordedBy) {
    filtered = filtered.filter((m) => m.recordedBy === filters.recordedBy)
  }

  // Ordenar por fecha descendente (más recientes primero)
  return filtered.sort((a, b) => {
    const dateCompare = b.date.localeCompare(a.date)
    if (dateCompare !== 0) return dateCompare
    return b.time.localeCompare(a.time)
  })
}

/**
 * Obtiene un movimiento por ID
 */
export async function getMovementById(
  id: string,
  companyId: string
): Promise<InventoryMovement | null> {
  await new Promise((resolve) => setTimeout(resolve, 50))
  const movement = mockMovements.find((m) => m.id === id && m.companyId === companyId)
  return movement || null
}

/**
 * RN-01, RN-03, RN-04: Crea un nuevo movimiento
 */
export async function createInventoryMovement(
  dto: CreateMovementDTO,
  companyId: string,
  userId: string
): Promise<InventoryMovement> {
  await new Promise((resolve) => setTimeout(resolve, 150))

  // Obtener item
  const item = await getInventoryItemById(dto.itemId, companyId)
  if (!item) {
    throw new Error('Item no encontrado')
  }

  // RN-07: Validar que no esté descontinuado
  if (!validateItemNotDiscontinued(item.status)) {
    throw new Error('No se pueden registrar movimientos de items descontinuados')
  }

  // RN-01: Validar stock suficiente para salidas
  if (dto.type === MT.OUT) {
    if (!validateSufficientStock(item.currentStock, dto.quantity)) {
      throw new Error(`Stock insuficiente. Disponible: ${item.currentStock} ${item.unit}`)
    }
  }

  // Calcular stock resultante
  const stockBefore = item.currentStock
  const stockAfter = calculateStockAfterMovement(stockBefore, dto.quantity, dto.type)

  // RN-03: Calcular nuevo costo promedio si es entrada
  let newUnitCost = item.unitCost
  if (dto.type === MT.IN && dto.unitCost) {
    newUnitCost = calculateWeightedAverageCost(
      item.currentStock,
      item.unitCost,
      dto.quantity,
      dto.unitCost
    )
  }

  // Crear movimiento
  const now = new Date()
  const date = dto.date || now.toISOString().split('T')[0]
  const time = dto.time || `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`

  const newMovement: InventoryMovement = {
    id: `mov-${Date.now()}`,
    companyId,
    itemId: dto.itemId,
    type: dto.type,
    subtype: dto.subtype,
    quantity: dto.quantity,
    unitCost: dto.unitCost,
    totalCost: dto.unitCost ? dto.quantity * dto.unitCost : undefined,
    date,
    time,
    reason: dto.reason,
    notes: dto.notes,
    referenceType: dto.referenceType,
    referenceId: dto.referenceId,
    recordedBy: userId,
    recordedAt: now.toISOString(),
    stockBefore,
    stockAfter,
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
  }

  // Actualizar stock del item
  await updateItemStock(dto.itemId, stockAfter, newUnitCost, companyId)

  mockMovements.push(newMovement)
  return newMovement
}

/**
 * Actualiza un movimiento existente (solo reason y notes)
 */
export async function updateInventoryMovement(
  id: string,
  dto: UpdateMovementDTO,
  companyId: string
): Promise<InventoryMovement> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  const index = mockMovements.findIndex((m) => m.id === id && m.companyId === companyId)

  if (index === -1) {
    throw new Error('Movimiento no encontrado')
  }

  const updated: InventoryMovement = {
    ...mockMovements[index],
    ...dto,
    updatedAt: new Date().toISOString(),
  }

  mockMovements[index] = updated
  return updated
}

/**
 * RN-07: No se puede eliminar, solo crear movimiento de corrección
 */
export async function correctInventoryMovement(
  originalMovementId: string,
  reason: string,
  companyId: string,
  userId: string
): Promise<InventoryMovement> {
  // Obtener movimiento original
  const original = await getMovementById(originalMovementId, companyId)
  if (!original) {
    throw new Error('Movimiento no encontrado')
  }

  // Crear movimiento inverso
  const inverseType = original.type === MT.IN ? MT.OUT : MT.IN

  const correctionDto: CreateMovementDTO = {
    itemId: original.itemId,
    type: inverseType,
    subtype: MS.CORRECTION,
    quantity: original.quantity,
    reason: `Corrección de movimiento ${originalMovementId}: ${reason}`,
    notes: `Movimiento original: ${original.reason}`,
  }

  return createInventoryMovement(correctionDto, companyId, userId)
}

// ============================================
// Query Operations
// ============================================

/**
 * Obtiene movimientos de un item específico
 */
export async function getMovementsByItem(
  itemId: string,
  companyId: string,
  limit?: number
): Promise<InventoryMovement[]> {
  const movements = await getInventoryMovements(companyId, { itemId })
  return limit ? movements.slice(0, limit) : movements
}

/**
 * Obtiene movimientos recientes
 */
export async function getRecentMovements(
  companyId: string,
  days: number = 30,
  limit?: number
): Promise<InventoryMovement[]> {
  const cutoffDate = new Date()
  cutoffDate.setDate(cutoffDate.getDate() - days)
  const cutoffStr = cutoffDate.toISOString().split('T')[0]

  const movements = await getInventoryMovements(companyId, {
    startDate: cutoffStr,
  })

  return limit ? movements.slice(0, limit) : movements
}

/**
 * Obtiene movimientos por tipo
 */
export async function getMovementsByType(
  companyId: string,
  type: MovementType,
  limit?: number
): Promise<InventoryMovement[]> {
  const movements = await getInventoryMovements(companyId, { type })
  return limit ? movements.slice(0, limit) : movements
}

/**
 * Obtiene último movimiento de un item
 */
export async function getLastMovementForItem(
  itemId: string,
  companyId: string
): Promise<InventoryMovement | null> {
  const movements = await getMovementsByItem(itemId, companyId, 1)
  return movements[0] || null
}

/**
 * Obtiene conteo de movimientos por tipo en un período
 */
export async function getMovementsCountByType(
  companyId: string,
  startDate?: string,
  endDate?: string
): Promise<Record<MovementType, number>> {
  const movements = await getInventoryMovements(companyId, {
    startDate,
    endDate,
  })

  return {
    in: movements.filter((m) => m.type === MT.IN).length,
    out: movements.filter((m) => m.type === MT.OUT).length,
    adjustment: movements.filter((m) => m.type === MT.ADJUSTMENT).length,
    transfer: movements.filter((m) => m.type === MT.TRANSFER).length,
  }
}

// ============================================
// Test Helpers
// ============================================

/**
 * Resetea datos mock (solo para testing)
 */
export function resetMockMovements(): void {
  mockMovements = []
}

/**
 * Agrega datos mock (solo para testing)
 */
export function addMockMovements(movements: InventoryMovement[]): void {
  mockMovements.push(...movements)
}
