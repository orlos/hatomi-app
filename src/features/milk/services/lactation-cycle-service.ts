/**
 * Lactation Cycle Service
 * 
 * Gestión de ciclos completos de lactancia
 * TODO: Migrar a Amplify Gen 2 GraphQL
 */

import type { LactationCycle, LactationStatus, MilkQuality } from '../types'
import { EXPECTED_DRY_DATE_DAYS, LactationStatus as LS, MilkQuality as MQ } from '../types'
import {
  calculateDaysInMilk,
  calculateExpectedDryDate,
  calculateAverageDaily,
  calculateTotalProduction,
  projectTotalLactation,
} from '../utils'
import { getDailyProductionByAnimal } from './daily-production-service'

// ============================================
// Mock Data Store
// ============================================

let mockLactationCycles: LactationCycle[] = [
  {
    id: 'lc-001',
    companyId: 'company-1',
    animalId: 'animal-001',
    startDate: '2023-10-15',
    status: LS.LACTATING,
    totalProduction: 3250.5,
    averageDaily: 12.8,
    peakProduction: 18.5,
    peakDay: 65,
    daysInMilk: 92,
    expectedDryDate: calculateExpectedDryDate('2023-10-15'),
    projectedTotal: 3600,
    averageQuality: MQ.GOOD,
    mastitis: false,
    createdAt: '2023-10-15T00:00:00.000Z',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'lc-002',
    companyId: 'company-1',
    animalId: 'animal-002',
    startDate: '2023-11-01',
    status: LS.LACTATING,
    totalProduction: 4120.3,
    averageDaily: 15.2,
    peakProduction: 21.5,
    peakDay: 58,
    daysInMilk: 75,
    expectedDryDate: calculateExpectedDryDate('2023-11-01'),
    projectedTotal: 4400,
    averageQuality: MQ.GOOD,
    mastitis: false,
    createdAt: '2023-11-01T00:00:00.000Z',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'lc-003',
    companyId: 'company-1',
    animalId: 'animal-003',
    startDate: '2023-09-20',
    status: LS.LACTATING,
    totalProduction: 2850.8,
    averageDaily: 8.5,
    peakProduction: 12.5,
    peakDay: 55,
    daysInMilk: 117,
    expectedDryDate: calculateExpectedDryDate('2023-09-20'),
    projectedTotal: 3100,
    averageQuality: MQ.REGULAR,
    mastitis: true,
    mastitisDate: '2024-01-16',
    createdAt: '2023-09-20T00:00:00.000Z',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'lc-004',
    companyId: 'company-1',
    animalId: 'animal-004',
    startDate: '2023-12-01',
    status: LS.FRESH,
    totalProduction: 650.2,
    averageDaily: 18.1,
    peakProduction: 22.5,
    peakDay: 36,
    daysInMilk: 36,
    expectedDryDate: calculateExpectedDryDate('2023-12-01'),
    projectedTotal: 5200,
    averageQuality: MQ.GOOD,
    mastitis: false,
    createdAt: '2023-12-01T00:00:00.000Z',
    updatedAt: new Date().toISOString(),
  },
]

// ============================================
// CRUD Operations
// ============================================

/**
 * Obtiene todos los ciclos de lactancia con filtros
 */
export async function getLactationCycles(
  companyId: string,
  animalId?: string,
  status?: LactationStatus
): Promise<LactationCycle[]> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  let filtered = mockLactationCycles.filter((c) => c.companyId === companyId)

  if (animalId) {
    filtered = filtered.filter((c) => c.animalId === animalId)
  }

  if (status) {
    filtered = filtered.filter((c) => c.status === status)
  }

  return filtered.sort((a, b) => b.startDate.localeCompare(a.startDate))
}

/**
 * Obtiene ciclo activo (actual) de un animal
 */
export async function getCurrentLactationCycle(
  animalId: string,
  companyId: string
): Promise<LactationCycle | null> {
  const cycles = await getLactationCycles(companyId, animalId)
  const activeCycle = cycles.find((c) => c.status === LS.LACTATING || c.status === LS.FRESH)
  return activeCycle || null
}

/**
 * Obtiene un ciclo específico por ID
 */
export async function getLactationCycleById(
  id: string,
  companyId: string
): Promise<LactationCycle | null> {
  await new Promise((resolve) => setTimeout(resolve, 50))
  const cycle = mockLactationCycles.find((c) => c.id === id && c.companyId === companyId)
  return cycle || null
}

/**
 * Se llama automáticamente cuando un animal pare
 * Crea un nuevo ciclo de lactancia
 */
export async function createLactationCycle(
  animalId: string,
  startDate: string,
  companyId: string
): Promise<LactationCycle> {
  await new Promise((resolve) => setTimeout(resolve, 150))

  // Cerrar ciclo anterior si existe
  const currentCycle = await getCurrentLactationCycle(animalId, companyId)
  if (currentCycle) {
    await completeLactationCycle(currentCycle.id, startDate, companyId)
  }

  const newCycle: LactationCycle = {
    id: `lc-${Date.now()}`,
    companyId,
    animalId,
    startDate,
    status: LS.FRESH,
    totalProduction: 0,
    averageDaily: 0,
    peakProduction: 0,
    peakDay: 0,
    daysInMilk: 0,
    expectedDryDate: calculateExpectedDryDate(startDate),
    projectedTotal: 0,
    mastitis: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  mockLactationCycles.push(newCycle)
  return newCycle
}

/**
 * RN-08: Cálculo de proyección
 * Se llama automáticamente al crear registros nuevos
 * Actualiza estadísticas del ciclo actual
 */
export async function updateLactationCycleStats(
  cycleId: string,
  companyId: string
): Promise<LactationCycle> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  const cycle = await getLactationCycleById(cycleId, companyId)
  if (!cycle) {
    throw new Error('Ciclo no encontrado')
  }

  // Obtener producción del período
  const dailyProduction = await getDailyProductionByAnimal(
    cycle.animalId,
    companyId,
    cycle.startDate,
    cycle.endDate
  )

  // Calcular estadísticas
  const totalProduction = calculateTotalProduction(dailyProduction)
  const averageDaily = calculateAverageDaily(dailyProduction)
  const daysInMilk = calculateDaysInMilk(cycle.startDate)

  // Encontrar pico de producción
  let peakProduction = 0
  let peakDay = 0
  dailyProduction.forEach((day, index) => {
    if (day.totalLiters > peakProduction) {
      peakProduction = day.totalLiters
      peakDay = index + 1
    }
  })

  // Proyectar total
  const projectedTotal = projectTotalLactation(
    totalProduction,
    daysInMilk,
    averageDaily,
    EXPECTED_DRY_DATE_DAYS
  )

  // Determinar status
  let status: LactationStatus = cycle.status
  if (daysInMilk <= 7) {
    status = LS.FRESH
  } else if (daysInMilk <= EXPECTED_DRY_DATE_DAYS) {
    status = LS.LACTATING
  } else {
    status = LS.DRY
  }

  // Actualizar ciclo
  const updated: LactationCycle = {
    ...cycle,
    totalProduction,
    averageDaily,
    peakProduction,
    peakDay,
    daysInMilk,
    projectedTotal,
    status,
    updatedAt: new Date().toISOString(),
  }

  const index = mockLactationCycles.findIndex((c) => c.id === cycleId)
  if (index >= 0) {
    mockLactationCycles[index] = updated
  }

  return updated
}

/**
 * Marca un ciclo como completado (seco)
 */
export async function completeLactationCycle(
  cycleId: string,
  endDate: string,
  companyId: string
): Promise<LactationCycle> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  const cycle = await getLactationCycleById(cycleId, companyId)
  if (!cycle) {
    throw new Error('Ciclo no encontrado')
  }

  const updated: LactationCycle = {
    ...cycle,
    endDate,
    status: LS.DRY,
    updatedAt: new Date().toISOString(),
  }

  const index = mockLactationCycles.findIndex((c) => c.id === cycleId)
  if (index >= 0) {
    mockLactationCycles[index] = updated
  }

  return updated
}

/**
 * RN-03: Tracking de problemas de salud
 * Marca mastitis en un ciclo
 */
export async function markMastitis(
  cycleId: string,
  mastitisDate: string,
  companyId: string
): Promise<LactationCycle> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  const cycle = await getLactationCycleById(cycleId, companyId)
  if (!cycle) {
    throw new Error('Ciclo no encontrado')
  }

  const updated: LactationCycle = {
    ...cycle,
    mastitis: true,
    mastitisDate,
    updatedAt: new Date().toISOString(),
  }

  const index = mockLactationCycles.findIndex((c) => c.id === cycleId)
  if (index >= 0) {
    mockLactationCycles[index] = updated
  }

  return updated
}

// ============================================
// Analysis Operations
// ============================================

/**
 * Obtiene historial completo de lactancias de un animal
 */
export async function getLactationHistory(
  animalId: string,
  companyId: string
): Promise<LactationCycle[]> {
  return getLactationCycles(companyId, animalId)
}

/**
 * Compara ciclos de un animal (evolución)
 */
export async function compareAnimalCycles(
  animalId: string,
  companyId: string
): Promise<{
  cycles: LactationCycle[]
  averageTotal: number
  averageDaily: number
  bestCycle: LactationCycle | null
  worstCycle: LactationCycle | null
  trend: 'improving' | 'stable' | 'declining'
}> {
  const cycles = await getLactationHistory(animalId, companyId)
  const completedCycles = cycles.filter((c) => c.status === LS.DRY)

  if (completedCycles.length === 0) {
    return {
      cycles,
      averageTotal: 0,
      averageDaily: 0,
      bestCycle: null,
      worstCycle: null,
      trend: 'stable',
    }
  }

  // Calcular promedios
  const averageTotal =
    completedCycles.reduce((sum, c) => sum + c.totalProduction, 0) /
    completedCycles.length
  const averageDaily =
    completedCycles.reduce((sum, c) => sum + c.averageDaily, 0) / completedCycles.length

  // Mejor y peor ciclo
  const bestCycle = completedCycles.reduce((best, c) =>
    c.totalProduction > best.totalProduction ? c : best
  )
  const worstCycle = completedCycles.reduce((worst, c) =>
    c.totalProduction < worst.totalProduction ? c : worst
  )

  // Determinar tendencia (comparar últimos 2 vs. primeros 2)
  let trend: 'improving' | 'stable' | 'declining' = 'stable'
  if (completedCycles.length >= 4) {
    const firstTwo = completedCycles.slice(-2)
    const lastTwo = completedCycles.slice(0, 2)
    const firstAvg = firstTwo.reduce((sum, c) => sum + c.totalProduction, 0) / 2
    const lastAvg = lastTwo.reduce((sum, c) => sum + c.totalProduction, 0) / 2

    if (lastAvg > firstAvg * 1.1) {
      trend = 'improving'
    } else if (lastAvg < firstAvg * 0.9) {
      trend = 'declining'
    }
  }

  return {
    cycles,
    averageTotal,
    averageDaily,
    bestCycle,
    worstCycle,
    trend,
  }
}

/**
 * Obtiene ciclos con problemas de mastitis
 */
export async function getCyclesWithMastitis(
  companyId: string
): Promise<LactationCycle[]> {
  const cycles = await getLactationCycles(companyId)
  return cycles.filter((c) => c.mastitis)
}

/**
 * RN-04: Alert 30 días antes
 * Obtiene ciclos próximos a secar
 */
export async function getCyclesNearDryDate(
  companyId: string,
  daysThreshold: number = 30
): Promise<LactationCycle[]> {
  const cycles = await getLactationCycles(companyId)
  const today = new Date()

  return cycles.filter((c) => {
    if (c.status === LS.DRY || !c.expectedDryDate) return false
    const dryDate = new Date(c.expectedDryDate)
    const daysUntilDry = Math.ceil((dryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    return daysUntilDry > 0 && daysUntilDry <= daysThreshold
  })
}

// ============================================
// Test Helpers
// ============================================

/**
 * Resetea datos mock (solo para testing)
 */
export function resetMockLactationCycles(): void {
  mockLactationCycles = []
}

/**
 * Agrega datos mock (solo para testing)
 */
export function addMockLactationCycles(cycles: LactationCycle[]): void {
  mockLactationCycles.push(...cycles)
}
