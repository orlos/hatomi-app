/**
 * Inventory Module - Validation Schemas
 * 
 * Schemas de validación con Zod para el módulo de inventario
 */

import { z } from 'zod'
import {
  ItemCategory,
  MeasurementUnit,
  MovementType,
  MovementSubtype,
  ItemStatus,
  InventoryAlertType,
  AlertSeverity,
} from '../types'

// ============================================
// Base Schemas
// ============================================

/**
 * Schema para números positivos
 */
export const positiveNumberSchema = z
  .number()
  .min(0, { message: 'Debe ser mayor o igual a 0' })

/**
 * Schema para cantidad de stock
 */
export const stockQuantitySchema = z
  .number()
  .min(0, { message: 'La cantidad debe ser mayor o igual a 0' })
  .max(1000000, { message: 'La cantidad es demasiado alta' })

/**
 * Schema para costo unitario
 */
export const unitCostSchema = z
  .number()
  .min(0, { message: 'El costo debe ser mayor o igual a 0' })
  .max(1000000, { message: 'El costo es demasiado alto' })

/**
 * Schema para fecha en formato YYYY-MM-DD
 */
export const dateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'Formato de fecha inválido (YYYY-MM-DD)',
  })
  .refine(
    (date: string) => {
      const d = new Date(date)
      return !isNaN(d.getTime())
    },
    { message: 'Fecha inválida' }
  )

/**
 * Schema para hora en formato HH:mm
 */
export const timeSchema = z.string().regex(/^\d{2}:\d{2}$/, {
  message: 'Formato de hora inválido (HH:mm)',
})

// ============================================
// Enum Schemas
// ============================================

export const itemCategorySchema = z.nativeEnum(ItemCategory, {
  errorMap: () => ({ message: 'Categoría inválida' }),
})

export const measurementUnitSchema = z.nativeEnum(MeasurementUnit, {
  errorMap: () => ({ message: 'Unidad de medida inválida' }),
})

export const movementTypeSchema = z.nativeEnum(MovementType, {
  errorMap: () => ({ message: 'Tipo de movimiento inválido' }),
})

export const movementSubtypeSchema = z.nativeEnum(MovementSubtype, {
  errorMap: () => ({ message: 'Subtipo de movimiento inválido' }),
})

export const itemStatusSchema = z.nativeEnum(ItemStatus, {
  errorMap: () => ({ message: 'Estado de item inválido' }),
})

export const alertTypeSchema = z.nativeEnum(InventoryAlertType, {
  errorMap: () => ({ message: 'Tipo de alerta inválido' }),
})

export const alertSeveritySchema = z.nativeEnum(AlertSeverity, {
  errorMap: () => ({ message: 'Severidad de alerta inválida' }),
})

// ============================================
// DTO Schemas
// ============================================

/**
 * Schema para crear item de inventario
 */
export const createInventoryItemSchema = z
  .object({
    name: z
      .string()
      .min(2, { message: 'El nombre debe tener al menos 2 caracteres' })
      .max(100, { message: 'El nombre es demasiado largo (máx 100 caracteres)' }),
    code: z
      .string()
      .max(50, { message: 'El código es demasiado largo (máx 50 caracteres)' })
      .optional(),
    category: itemCategorySchema,
    subcategory: z
      .string()
      .max(50, { message: 'La subcategoría es demasiado larga (máx 50 caracteres)' })
      .optional(),
    unit: measurementUnitSchema,
    description: z
      .string()
      .max(500, { message: 'La descripción es demasiado larga (máx 500 caracteres)' })
      .optional(),
    
    // Stock inicial
    initialStock: stockQuantitySchema,
    minStock: stockQuantitySchema,
    maxStock: stockQuantitySchema.optional(),
    
    // Costo inicial
    unitCost: unitCostSchema,
    currency: z.string().length(3, { message: 'Moneda debe ser código ISO de 3 letras' }).optional(),
    
    // Proveedor
    preferredSupplier: z
      .string()
      .max(100, { message: 'Nombre de proveedor muy largo (máx 100 caracteres)' })
      .optional(),
    supplierCode: z
      .string()
      .max(50, { message: 'Código de proveedor muy largo (máx 50 caracteres)' })
      .optional(),
    
    location: z
      .string()
      .max(100, { message: 'Ubicación muy larga (máx 100 caracteres)' })
      .optional(),
  })
  .refine(
    (data: {
      name: string
      code?: string
      category: ItemCategory
      subcategory?: string
      unit: MeasurementUnit
      description?: string
      initialStock: number
      minStock: number
      maxStock?: number
      unitCost: number
      currency?: string
      preferredSupplier?: string
      supplierCode?: string
      location?: string
    }) => {
      // RN-01: maxStock debe ser mayor que minStock
      if (data.maxStock !== undefined) {
        return data.maxStock > data.minStock
      }
      return true
    },
    {
      message: 'El stock máximo debe ser mayor que el stock mínimo',
      path: ['maxStock'],
    }
  )

/**
 * Schema para actualizar item de inventario
 */
export const updateInventoryItemSchema = z.object({
  name: z
    .string()
    .min(2, { message: 'El nombre debe tener al menos 2 caracteres' })
    .max(100, { message: 'El nombre es demasiado largo (máx 100 caracteres)' })
    .optional(),
  code: z
    .string()
    .max(50, { message: 'El código es demasiado largo (máx 50 caracteres)' })
    .optional(),
  subcategory: z
    .string()
    .max(50, { message: 'La subcategoría es demasiado larga (máx 50 caracteres)' })
    .optional(),
  description: z
    .string()
    .max(500, { message: 'La descripción es demasiado larga (máx 500 caracteres)' })
    .optional(),
  
  minStock: stockQuantitySchema.optional(),
  maxStock: stockQuantitySchema.optional(),
  
  preferredSupplier: z
    .string()
    .max(100, { message: 'Nombre de proveedor muy largo (máx 100 caracteres)' })
    .optional(),
  supplierCode: z
    .string()
    .max(50, { message: 'Código de proveedor muy largo (máx 50 caracteres)' })
    .optional(),
  
  location: z
    .string()
    .max(100, { message: 'Ubicación muy larga (máx 100 caracteres)' })
    .optional(),
  status: itemStatusSchema.optional(),
})

/**
 * Schema para crear movimiento de inventario
 */
export const createMovementSchema = z
  .object({
    itemId: z.string().min(1, { message: 'Debe seleccionar un item' }),
    type: movementTypeSchema,
    subtype: movementSubtypeSchema.optional(),
    quantity: z
      .number()
      .min(0.01, { message: 'La cantidad debe ser mayor a 0' })
      .max(100000, { message: 'La cantidad es demasiado alta' }),
    unitCost: unitCostSchema.optional(),
    date: dateSchema.optional(),
    time: timeSchema.optional(),
    reason: z
      .string()
      .min(3, { message: 'El motivo debe tener al menos 3 caracteres' })
      .max(200, { message: 'El motivo es demasiado largo (máx 200 caracteres)' }),
    notes: z
      .string()
      .max(500, { message: 'Las notas son demasiado largas (máx 500 caracteres)' })
      .optional(),
    referenceType: z.string().max(50).optional(),
    referenceId: z.string().max(100).optional(),
  })
  .refine(
    (data: {
      itemId: string
      type: MovementType
      subtype?: MovementSubtype
      quantity: number
      unitCost?: number
      date?: string
      time?: string
      reason: string
      notes?: string
      referenceType?: string
      referenceId?: string
    }) => {
      // RN-04: Fecha y hora no pueden ser futuras
      if (data.date && data.time) {
        const movementDateTime = new Date(`${data.date}T${data.time}`)
        const now = new Date()
        return movementDateTime <= now
      }
      return true
    },
    {
      message: 'No se puede registrar un movimiento en el futuro',
      path: ['date'],
    }
  )
  .refine(
    (data: {
      itemId: string
      type: MovementType
      subtype?: MovementSubtype
      quantity: number
      unitCost?: number
      date?: string
      time?: string
      reason: string
      notes?: string
      referenceType?: string
      referenceId?: string
    }) => {
      // RN-03: Si es entrada, debe tener costo unitario
      if (data.type === MovementType.IN) {
        return data.unitCost !== undefined && data.unitCost > 0
      }
      return true
    },
    {
      message: 'Las entradas deben incluir un costo unitario',
      path: ['unitCost'],
    }
  )

/**
 * Schema para actualizar movimiento
 */
export const updateMovementSchema = z.object({
  reason: z
    .string()
    .min(3, { message: 'El motivo debe tener al menos 3 caracteres' })
    .max(200, { message: 'El motivo es demasiado largo (máx 200 caracteres)' })
    .optional(),
  notes: z
    .string()
    .max(500, { message: 'Las notas son demasiado largas (máx 500 caracteres)' })
    .optional(),
})

/**
 * Schema para filtros de items
 */
export const itemFiltersSchema = z.object({
  category: itemCategorySchema.optional(),
  status: itemStatusSchema.optional(),
  search: z.string().max(100).optional(),
  lowStock: z.boolean().optional(),
  outOfStock: z.boolean().optional(),
})

/**
 * Schema para filtros de movimientos
 */
export const movementFiltersSchema = z.object({
  itemId: z.string().optional(),
  type: movementTypeSchema.optional(),
  subtype: movementSubtypeSchema.optional(),
  startDate: dateSchema.optional(),
  endDate: dateSchema.optional(),
  recordedBy: z.string().optional(),
})

/**
 * Schema para filtros de alertas
 */
export const alertFiltersSchema = z.object({
  itemId: z.string().optional(),
  type: alertTypeSchema.optional(),
  severity: alertSeveritySchema.optional(),
  acknowledged: z.boolean().optional(),
  resolved: z.boolean().optional(),
})

// ============================================
// Helper Validation Functions
// ============================================

/**
 * Valida que hay suficiente stock para una salida
 */
export function validateSufficientStock(
  currentStock: number,
  quantity: number
): boolean {
  return currentStock >= quantity
}

/**
 * Valida subtipo según tipo de movimiento
 */
export function validateSubtypeForType(
  type: MovementType,
  subtype?: MovementSubtype
): boolean {
  if (!subtype) return true

  const inSubtypes = [MovementSubtype.PURCHASE, MovementSubtype.DONATION, MovementSubtype.RETURN]
  const outSubtypes = [
    MovementSubtype.USE,
    MovementSubtype.SALE,
    MovementSubtype.LOSS,
    MovementSubtype.EXPIRED,
    MovementSubtype.THEFT,
  ]
  const adjustmentSubtypes = [MovementSubtype.COUNT_ADJUSTMENT, MovementSubtype.CORRECTION]

  switch (type) {
    case MovementType.IN:
      return inSubtypes.includes(subtype)
    case MovementType.OUT:
      return outSubtypes.includes(subtype)
    case MovementType.ADJUSTMENT:
      return adjustmentSubtypes.includes(subtype)
    case MovementType.TRANSFER:
      return true
    default:
      return false
  }
}

/**
 * Valida que un item no esté descontinuado antes de movimiento
 */
export function validateItemNotDiscontinued(status: ItemStatus): boolean {
  return status !== ItemStatus.DISCONTINUED
}
