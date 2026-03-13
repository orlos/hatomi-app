/**
 * Item Service
 * 
 * Gestión de items de inventario
 * TODO: Migrar a Amplify Gen 2 GraphQL
 */

import type {
  InventoryItem,
  CreateInventoryItemDTO,
  UpdateInventoryItemDTO,
  ItemFilters,
  ItemCategory,
  ItemStatus,
} from '../types'
import {
  ItemCategory as IC,
  MeasurementUnit as MU,
  ItemStatus as IS,
  DEFAULT_CURRENCY,
} from '../types'
import {
  calculateTotalValue,
  determineItemStatus,
  filterItemsBySearch,
} from '../utils'

// ============================================
// Mock Data Store
// ============================================

let mockItems: InventoryItem[] = [
  {
    id: 'item-001',
    companyId: 'company-1',
    name: 'Ivermectina 1%',
    code: 'MED-001',
    category: IC.MEDICINE,
    subcategory: 'Antiparasitario',
    unit: MU.ML,
    description: 'Antiparasitario inyectable de amplio espectro',
    currentStock: 45.5,
    minStock: 20,
    maxStock: 100,
    unitCost: 4.5,
    totalValue: 204.75,
    currency: DEFAULT_CURRENCY,
    preferredSupplier: 'VetSupply Inc.',
    status: IS.ACTIVE,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'item-002',
    companyId: 'company-1',
    name: 'Vacuna Triple Bovina',
    code: 'VAC-001',
    category: IC.VACCINE,
    subcategory: 'Vacuna múltiple',
    unit: MU.DOSE,
    description: 'Vacuna contra IBR, DVB, PI3',
    currentStock: 85,
    minStock: 50,
    maxStock: 200,
    unitCost: 2.25,
    totalValue: 191.25,
    currency: DEFAULT_CURRENCY,
    preferredSupplier: 'BioVet Labs',
    status: IS.ACTIVE,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'item-003',
    companyId: 'company-1',
    name: 'Concentrado Lechero 18%',
    code: 'FEED-001',
    category: IC.FEED,
    subcategory: 'Concentrado',
    unit: MU.KG,
    description: 'Alimento balanceado para ganado lechero',
    currentStock: 850,
    minStock: 500,
    maxStock: 2000,
    unitCost: 0.85,
    totalValue: 722.5,
    currency: DEFAULT_CURRENCY,
    preferredSupplier: 'AgriFeeds Co.',
    location: 'Bodega Principal',
    status: IS.ACTIVE,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'item-004',
    companyId: 'company-1',
    name: 'Jeringas Desechables 5ml',
    code: 'CONS-001',
    category: IC.CONSUMABLE,
    unit: MU.UNIT,
    description: 'Jeringas estériles con agujas',
    currentStock: 12,
    minStock: 50,
    maxStock: 200,
    unitCost: 0.15,
    totalValue: 1.8,
    currency: DEFAULT_CURRENCY,
    preferredSupplier: 'MedSupply',
    status: IS.LOW_STOCK,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'item-005',
    companyId: 'company-1',
    name: 'Suplemento Mineral Premium',
    code: 'SUPP-001',
    category: IC.SUPPLEMENT,
    unit: MU.KG,
    description: 'Mezcla mineral para ganado',
    currentStock: 0,
    minStock: 25,
    maxStock: 100,
    unitCost: 3.2,
    totalValue: 0,
    currency: DEFAULT_CURRENCY,
    preferredSupplier: 'NutriVet',
    status: IS.OUT_OF_STOCK,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'item-006',
    companyId: 'company-1',
    name: 'Oxitetraciclina LA',
    code: 'MED-002',
    category: IC.MEDICINE,
    subcategory: 'Antibiótico',
    unit: MU.ML,
    description: 'Antibiótico de larga acción',
    currentStock: 65,
    minStock: 30,
    maxStock: 120,
    unitCost: 5.8,
    totalValue: 377,
    currency: DEFAULT_CURRENCY,
    preferredSupplier: 'VetSupply Inc.',
    status: IS.ACTIVE,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: new Date().toISOString(),
  },
]

// ============================================
// CRUD Operations
// ============================================

/**
 * Obtiene todos los items con filtros
 */
export async function getInventoryItems(
  companyId: string,
  filters?: ItemFilters
): Promise<InventoryItem[]> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  let filtered = mockItems.filter((item) => item.companyId === companyId)

  // Aplicar filtros
  if (filters?.category) {
    filtered = filtered.filter((item) => item.category === filters.category)
  }

  if (filters?.status) {
    filtered = filtered.filter((item) => item.status === filters.status)
  }

  if (filters?.lowStock) {
    filtered = filtered.filter((item) => item.status === IS.LOW_STOCK)
  }

  if (filters?.outOfStock) {
    filtered = filtered.filter((item) => item.status === IS.OUT_OF_STOCK)
  }

  if (filters?.search) {
    filtered = filterItemsBySearch(filtered, filters.search)
  }

  return filtered.sort((a, b) => a.name.localeCompare(b.name))
}

/**
 * Obtiene un item por ID
 */
export async function getInventoryItemById(
  id: string,
  companyId: string
): Promise<InventoryItem | null> {
  await new Promise((resolve) => setTimeout(resolve, 50))
  const item = mockItems.find((i) => i.id === id && i.companyId === companyId)
  return item || null
}

/**
 * Crea un nuevo item
 */
export async function createInventoryItem(
  dto: CreateInventoryItemDTO,
  companyId: string,
  _userId: string
): Promise<InventoryItem> {
  await new Promise((resolve) => setTimeout(resolve, 150))

  const now = new Date().toISOString()
  const initialValue = calculateTotalValue(dto.initialStock, dto.unitCost)
  const status = determineItemStatus(dto.initialStock, dto.minStock)

  const newItem: InventoryItem = {
    id: `item-${Date.now()}`,
    companyId,
    name: dto.name,
    code: dto.code,
    category: dto.category,
    subcategory: dto.subcategory,
    unit: dto.unit,
    description: dto.description,
    currentStock: dto.initialStock,
    minStock: dto.minStock,
    maxStock: dto.maxStock,
    unitCost: dto.unitCost,
    totalValue: initialValue,
    currency: dto.currency || DEFAULT_CURRENCY,
    preferredSupplier: dto.preferredSupplier,
    supplierCode: dto.supplierCode,
    location: dto.location,
    status,
    createdAt: now,
    updatedAt: now,
  }

  mockItems.push(newItem)
  return newItem
}

/**
 * Actualiza un item existente
 */
export async function updateInventoryItem(
  id: string,
  dto: UpdateInventoryItemDTO,
  companyId: string
): Promise<InventoryItem> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  const index = mockItems.findIndex((i) => i.id === id && i.companyId === companyId)

  if (index === -1) {
    throw new Error('Item no encontrado')
  }

  const existing = mockItems[index]

  // Recalcular estado si cambia minStock
  let newStatus = existing.status
  if (dto.minStock !== undefined) {
    newStatus = determineItemStatus(existing.currentStock, dto.minStock, dto.status)
  } else if (dto.status) {
    newStatus = dto.status
  }

  const updated: InventoryItem = {
    ...existing,
    ...dto,
    status: newStatus,
    updatedAt: new Date().toISOString(),
  }

  mockItems[index] = updated
  return updated
}

/**
 * Actualiza stock y costo de un item (usado internamente por movimientos)
 */
export async function updateItemStock(
  id: string,
  newStock: number,
  newUnitCost: number,
  companyId: string
): Promise<InventoryItem> {
  await new Promise((resolve) => setTimeout(resolve, 50))

  const index = mockItems.findIndex((i) => i.id === id && i.companyId === companyId)

  if (index === -1) {
    throw new Error('Item no encontrado')
  }

  const existing = mockItems[index]
  const newValue = calculateTotalValue(newStock, newUnitCost)
  const newStatus = determineItemStatus(newStock, existing.minStock, existing.status)

  const updated: InventoryItem = {
    ...existing,
    currentStock: newStock,
    unitCost: newUnitCost,
    totalValue: newValue,
    status: newStatus,
    updatedAt: new Date().toISOString(),
  }

  mockItems[index] = updated
  return updated
}

/**
 * Elimina un item (soft delete, marca como descontinuado)
 */
export async function deleteInventoryItem(
  id: string,
  companyId: string
): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  const index = mockItems.findIndex((i) => i.id === id && i.companyId === companyId)

  if (index === -1) {
    throw new Error('Item no encontrado')
  }

  // Soft delete: marcar como descontinuado
  mockItems[index] = {
    ...mockItems[index],
    status: IS.DISCONTINUED,
    updatedAt: new Date().toISOString(),
  }
}

// ============================================
// Query Operations
// ============================================

/**
 * Obtiene items con stock bajo
 */
export async function getLowStockItems(
  companyId: string
): Promise<InventoryItem[]> {
  return getInventoryItems(companyId, { lowStock: true })
}

/**
 * Obtiene items sin stock
 */
export async function getOutOfStockItems(
  companyId: string
): Promise<InventoryItem[]> {
  return getInventoryItems(companyId, { outOfStock: true })
}

/**
 * Obtiene items por categoría
 */
export async function getItemsByCategory(
  companyId: string,
  category: ItemCategory
): Promise<InventoryItem[]> {
  return getInventoryItems(companyId, { category })
}

/**
 * Busca items por texto
 */
export async function searchItems(
  companyId: string,
  searchTerm: string
): Promise<InventoryItem[]> {
  return getInventoryItems(companyId, { search: searchTerm })
}

/**
 * Obtiene conteo de items por estado
 */
export async function getItemsCountByStatus(
  companyId: string
): Promise<Record<ItemStatus, number>> {
  const items = await getInventoryItems(companyId)

  return {
    active: items.filter((i) => i.status === IS.ACTIVE).length,
    low_stock: items.filter((i) => i.status === IS.LOW_STOCK).length,
    out_of_stock: items.filter((i) => i.status === IS.OUT_OF_STOCK).length,
    discontinued: items.filter((i) => i.status === IS.DISCONTINUED).length,
  }
}

// ============================================
// Test Helpers
// ============================================

/**
 * Resetea datos mock (solo para testing)
 */
export function resetMockItems(): void {
  mockItems = []
}

/**
 * Agrega datos mock (solo para testing)
 */
export function addMockItems(items: InventoryItem[]): void {
  mockItems.push(...items)
}
