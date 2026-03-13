/**
 * Medical Products Service
 * 
 * Servicio para gestión de productos médicos/medicamentos
 */

import type {
  MedicalProduct,
  CreateMedicalProductDTO,
  UpdateMedicalProductDTO,
  MedicalProductFilters,
  ProductType,
} from '../types'
import { ProductType as PT, ApplicationRoute } from '../types'

// ============================================
// Mock Data
// ============================================

const MOCK_PRODUCTS: MedicalProduct[] = [
  {
    id: 'prod-001',
    companyId: 'company-001',
    name: 'Aftosa BioVac',
    activeIngredient: 'Virus inactivado Fiebre Aftosa',
    type: PT.VACCINE,
    manufacturer: 'BioVet Labs',
    defaultDosage: '2 ml',
    applicationRoute: ApplicationRoute.INJECTABLE_IM,
    withdrawalPeriodMeat: 0,
    withdrawalPeriodMilk: 0,
    currentStock: 150,
    unit: 'dosis',
    lowStockThreshold: 50,
    isActive: true,
    notes: 'Aplicar vía intramuscular profunda. Conservar entre 2-8°C.',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2026-03-01T14:30:00Z',
  },
  {
    id: 'prod-002',
    companyId: 'company-001',
    name: 'Ivermectina 1%',
    activeIngredient: 'Ivermectina',
    type: PT.ANTIPARASITIC,
    manufacturer: 'Zoetis',
    defaultDosage: '1 ml/50 kg',
    applicationRoute: ApplicationRoute.INJECTABLE_SC,
    withdrawalPeriodMeat: 35,
    withdrawalPeriodMilk: 35,
    currentStock: 85,
    unit: 'ml',
    lowStockThreshold: 30,
    isActive: true,
    notes: 'Espectro amplio contra parásitos internos y externos.',
    createdAt: '2024-02-10T09:00:00Z',
    updatedAt: '2026-03-05T11:20:00Z',
  },
  {
    id: 'prod-003',
    companyId: 'company-001',
    name: 'Penicilina G Procaínica',
    activeIngredient: 'Penicilina G procaína',
    type: PT.ANTIBIOTIC,
    manufacturer: 'MSD Animal Health',
    defaultDosage: '20,000 UI/kg',
    applicationRoute: ApplicationRoute.INJECTABLE_IM,
    withdrawalPeriodMeat: 14,
    withdrawalPeriodMilk: 72, // 72 horas = 3 días
    currentStock: 45,
    unit: 'ml',
    lowStockThreshold: 20,
    isActive: true,
    notes: 'Antibiótico de amplio espectro. No exceder dosis recomendada.',
    createdAt: '2024-03-05T14:00:00Z',
    updatedAt: '2026-02-28T16:45:00Z',
  },
  {
    id: 'prod-004',
    companyId: 'company-001',
    name: 'Vacuna Rabia',
    activeIngredient: 'Virus Rabia inactivado',
    type: PT.VACCINE,
    manufacturer: 'Boehringer Ingelheim',
    defaultDosage: '1 ml',
    applicationRoute: ApplicationRoute.INJECTABLE_SC,
    withdrawalPeriodMeat: 0,
    withdrawalPeriodMilk: 0,
    currentStock: 120,
    unit: 'dosis',
    lowStockThreshold: 40,
    isActive: true,
    notes: 'Aplicación anual requerida por ley. Válido 12 meses.',
    createdAt: '2024-04-20T10:30:00Z',
    updatedAt: '2026-03-02T09:15:00Z',
  },
  {
    id: 'prod-005',
    companyId: 'company-001',
    name: 'Oxitetraciclina LA',
    activeIngredient: 'Oxitetraciclina',
    type: PT.ANTIBIOTIC,
    manufacturer: 'Norbrook',
    defaultDosage: '1 ml/10 kg',
    applicationRoute: ApplicationRoute.INJECTABLE_IM,
    withdrawalPeriodMeat: 28,
    withdrawalPeriodMilk: 96, // 4 días
    currentStock: 60,
    unit: 'ml',
    lowStockThreshold: 25,
    isActive: true,
    notes: 'Acción prolongada. Efectivo contra infecciones respiratorias.',
    createdAt: '2024-05-12T11:00:00Z',
    updatedAt: '2026-03-06T13:40:00Z',
  },
  {
    id: 'prod-006',
    companyId: 'company-001',
    name: 'Selenio + Vitamina E',
    activeIngredient: 'Selenito de sodio + Tocoferol',
    type: PT.VITAMIN,
    manufacturer: 'Hertape',
    defaultDosage: '5 ml/animal',
    applicationRoute: ApplicationRoute.INJECTABLE_SC,
    withdrawalPeriodMeat: 0,
    withdrawalPeriodMilk: 0,
    currentStock: 95,
    unit: 'ml',
    lowStockThreshold: 35,
    isActive: true,
    notes: 'Prevención de enfermedades carenciales.',
    createdAt: '2024-06-08T15:00:00Z',
    updatedAt: '2026-03-03T10:25:00Z',
  },
]

// ============================================
// Service Functions
// ============================================

/**
 * Get all medical products with optional filters
 */
export async function getMedicalProducts(
  filters?: MedicalProductFilters
): Promise<MedicalProduct[]> {
  await new Promise((resolve) => setTimeout(resolve, 300))

  let filtered = [...MOCK_PRODUCTS]

  if (filters?.type) {
    filtered = filtered.filter((p) => p.type === filters.type)
  }

  if (filters?.isActive !== undefined) {
    filtered = filtered.filter((p) => p.isActive === filters.isActive)
  }

  if (filters?.lowStock) {
    filtered = filtered.filter(
      (p) =>
        p.currentStock !== undefined &&
        p.lowStockThreshold !== undefined &&
        p.currentStock <= p.lowStockThreshold
    )
  }

  if (filters?.search) {
    const query = filters.search.toLowerCase()
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.activeIngredient?.toLowerCase().includes(query) ||
        p.manufacturer?.toLowerCase().includes(query)
    )
  }

  return filtered
}

/**
 * Get single medical product by ID
 */
export async function getMedicalProductById(
  id: string
): Promise<MedicalProduct | null> {
  await new Promise((resolve) => setTimeout(resolve, 200))

  const product = MOCK_PRODUCTS.find((p) => p.id === id)
  return product || null
}

/**
 * Create new medical product
 */
export async function createMedicalProduct(
  data: CreateMedicalProductDTO
): Promise<MedicalProduct> {
  await new Promise((resolve) => setTimeout(resolve, 500))

  // TODO: Amplify Integration - Replace with actual API call
  const newProduct: MedicalProduct = {
    id: `prod-${Date.now()}`,
    companyId: 'company-001', // TODO: Get from auth context
    ...data,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  MOCK_PRODUCTS.push(newProduct)
  return newProduct
}

/**
 * Update medical product
 */
export async function updateMedicalProduct(
  id: string,
  data: UpdateMedicalProductDTO
): Promise<MedicalProduct> {
  await new Promise((resolve) => setTimeout(resolve, 500))

  // TODO: Amplify Integration - Replace with actual API call
  const index = MOCK_PRODUCTS.findIndex((p) => p.id === id)

  if (index === -1) {
    throw new Error('Producto no encontrado')
  }

  const updatedProduct: MedicalProduct = {
    ...MOCK_PRODUCTS[index],
    ...data,
    updatedAt: new Date().toISOString(),
  }

  MOCK_PRODUCTS[index] = updatedProduct
  return updatedProduct
}

/**
 * Delete medical product (soft delete by setting isActive = false)
 */
export async function deleteMedicalProduct(id: string): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 400))

  // TODO: Amplify Integration - Replace with actual API call
  const index = MOCK_PRODUCTS.findIndex((p) => p.id === id)

  if (index === -1) {
    throw new Error('Producto no encontrado')
  }

  MOCK_PRODUCTS[index].isActive = false
  MOCK_PRODUCTS[index].updatedAt = new Date().toISOString()
}

/**
 * Get products by type
 */
export async function getProductsByType(
  type: ProductType
): Promise<MedicalProduct[]> {
  return getMedicalProducts({ type, isActive: true })
}

/**
 * Get products with low stock
 */
export async function getLowStockProducts(): Promise<MedicalProduct[]> {
  return getMedicalProducts({ lowStock: true, isActive: true })
}

/**
 * Update product stock
 */
export async function updateProductStock(
  id: string,
  newStock: number
): Promise<MedicalProduct> {
  return updateMedicalProduct(id, { currentStock: newStock })
}

/**
 * Search products
 */
export async function searchMedicalProducts(
  query: string
): Promise<MedicalProduct[]> {
  return getMedicalProducts({ search: query, isActive: true })
}
