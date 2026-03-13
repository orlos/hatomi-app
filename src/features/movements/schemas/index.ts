/**
 * Movement Module Validation Schemas
 * 
 * Esquemas de validación con Zod para movimientos, potreros y hatos
 */

import { z } from 'zod'
import {
  MovementType,
  MovementStatus,
  MovementReason,
  HerdPurpose,
  PastureStatus,
  MOVEMENT_LIMITS,
} from '../types'

// ============================================
// SCHEMAS - GPS Y UBICACIÓN
// ============================================

export const GPSCoordinatesSchema = z.object({
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
})

// ============================================
// SCHEMAS - MOVEMENT
// ============================================

export const CreateMovementSchema = z.object({
  type: z.nativeEnum(MovementType, {
    errorMap: () => ({ message: 'Tipo de movimiento inválido' }),
  }),

  animalIds: z
    .array(z.string().uuid('ID de animal inválido'))
    .min(1, 'Debe seleccionar al menos un animal')
    .max(
      MOVEMENT_LIMITS.MAX_ANIMALS_PER_MOVEMENT,
      `Máximo ${MOVEMENT_LIMITS.MAX_ANIMALS_PER_MOVEMENT} animales por movimiento`
    ),

  // Origen
  originFarmId: z.string().uuid('ID de finca de origen inválido'),
  originPastureId: z.string().uuid('ID de potrero de origen inválido').optional(),
  originHerdId: z.string().uuid('ID de hato de origen inválido').optional(),

  // Destino
  destinationFarmId: z.string().uuid('ID de finca de destino inválido'),
  destinationPastureId: z.string().uuid('ID de potrero de destino inválido').optional(),
  destinationHerdId: z.string().uuid('ID de hato de destino inválido').optional(),

  // Opcional
  executedAt: z.string().datetime('Fecha inválida').optional(),
  reason: z
    .union([z.nativeEnum(MovementReason), z.string().min(1)])
    .optional(),
  notes: z
    .string()
    .max(MOVEMENT_LIMITS.MAX_NOTES_LENGTH, `Máximo ${MOVEMENT_LIMITS.MAX_NOTES_LENGTH} caracteres`)
    .optional(),
  originGPS: GPSCoordinatesSchema.optional(),
  destinationGPS: GPSCoordinatesSchema.optional(),
}).refine(
  (data) => {
    // No mover a la misma ubicación
    if (data.type === MovementType.PASTURE) {
      return data.originPastureId !== data.destinationPastureId
    }
    if (data.type === MovementType.FARM) {
      return data.originFarmId !== data.destinationFarmId
    }
    if (data.type === MovementType.HERD_IN || data.type === MovementType.HERD_OUT) {
      return data.originHerdId !== data.destinationHerdId
    }
    return true
  },
  {
    message: 'El origen y destino no pueden ser iguales',
  }
)

export const UpdateMovementSchema = z.object({
  reason: z
    .union([z.nativeEnum(MovementReason), z.string().min(1)])
    .optional(),
  notes: z
    .string()
    .max(MOVEMENT_LIMITS.MAX_NOTES_LENGTH, `Máximo ${MOVEMENT_LIMITS.MAX_NOTES_LENGTH} caracteres`)
    .optional(),
  executedAt: z.string().datetime('Fecha inválida').optional(),
})

export const ReverseMovementSchema = z.object({
  reversedReason: z
    .string()
    .min(5, 'El motivo de reversión debe tener al menos 5 caracteres')
    .max(500, 'Máximo 500 caracteres'),
})

// ============================================
// SCHEMAS - PASTURE
// ============================================

export const CreatePastureSchema = z.object({
  farmId: z.string().uuid('ID de finca inválido'),
  name: z
    .string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(100, 'Máximo 100 caracteres'),
  code: z
    .string()
    .max(20, 'Máximo 20 caracteres')
    .optional(),
  capacity: z
    .number()
    .int('La capacidad debe ser un número entero')
    .min(1, 'La capacidad debe ser al menos 1')
    .max(10000, 'Capacidad máxima: 10,000 animales'),
  area: z
    .number()
    .positive('El área debe ser positiva')
    .max(100000, 'Área máxima: 100,000 hectáreas')
    .optional(),
  status: z.nativeEnum(PastureStatus).optional().default(PastureStatus.AVAILABLE),
  description: z.string().max(500, 'Máximo 500 caracteres').optional(),
  notes: z.string().max(1000, 'Máximo 1000 caracteres').optional(),
})

export const UpdatePastureSchema = z.object({
  name: z
    .string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(100, 'Máximo 100 caracteres')
    .optional(),
  code: z
    .string()
    .max(20, 'Máximo 20 caracteres')
    .optional(),
  capacity: z
    .number()
    .int('La capacidad debe ser un número entero')
    .min(1, 'La capacidad debe ser al menos 1')
    .max(10000, 'Capacidad máxima: 10,000 animales')
    .optional(),
  area: z
    .number()
    .positive('El área debe ser positiva')
    .max(100000, 'Área máxima: 100,000 hectáreas')
    .optional(),
  status: z.nativeEnum(PastureStatus).optional(),
  description: z.string().max(500, 'Máximo 500 caracteres').optional(),
  notes: z.string().max(1000, 'Máximo 1000 caracteres').optional(),
})

// ============================================
// SCHEMAS - HERD
// ============================================

export const CreateHerdSchema = z.object({
  name: z
    .string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(100, 'Máximo 100 caracteres'),
  code: z
    .string()
    .max(20, 'Máximo 20 caracteres')
    .optional(),
  purpose: z.nativeEnum(HerdPurpose, {
    errorMap: () => ({ message: 'Propósito de hato inválido' }),
  }),
  farmId: z.string().uuid('ID de finca inválido').optional(),
  description: z.string().max(500, 'Máximo 500 caracteres').optional(),
  notes: z.string().max(1000, 'Máximo 1000 caracteres').optional(),
})

export const UpdateHerdSchema = z.object({
  name: z
    .string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(100, 'Máximo 100 caracteres')
    .optional(),
  code: z
    .string()
    .max(20, 'Máximo 20 caracteres')
    .optional(),
  purpose: z.nativeEnum(HerdPurpose, {
    errorMap: () => ({ message: 'Propósito de hato inválido' }),
  }).optional(),
  farmId: z.string().uuid('ID de finca inválido').optional(),
  description: z.string().max(500, 'Máximo 500 caracteres').optional(),
  notes: z.string().max(1000, 'Máximo 1000 caracteres').optional(),
})

// ============================================
// SCHEMAS - FILTROS
// ============================================

export const MovementFiltersSchema = z.object({
  type: z
    .union([z.nativeEnum(MovementType), z.array(z.nativeEnum(MovementType))])
    .optional(),
  status: z.nativeEnum(MovementStatus).optional(),
  animalId: z.string().uuid().optional(),
  originFarmId: z.string().uuid().optional(),
  originPastureId: z.string().uuid().optional(),
  destinationFarmId: z.string().uuid().optional(),
  destinationPastureId: z.string().uuid().optional(),
  fromDate: z.string().datetime().optional(),
  toDate: z.string().datetime().optional(),
  search: z.string().optional(),
  limit: z.number().int().min(1).max(100).optional(),
  offset: z.number().int().min(0).optional(),
})

export const PastureFiltersSchema = z.object({
  farmId: z.string().uuid().optional(),
  status: z
    .union([z.nativeEnum(PastureStatus), z.array(z.nativeEnum(PastureStatus))])
    .optional(),
  search: z.string().optional(),
  minCapacity: z.number().int().min(0).optional(),
  maxCapacity: z.number().int().min(0).optional(),
  hasAvailableSpace: z.boolean().optional(),
})

export const HerdFiltersSchema = z.object({
  farmId: z.string().uuid().optional(),
  purpose: z
    .union([z.nativeEnum(HerdPurpose), z.array(z.nativeEnum(HerdPurpose))])
    .optional(),
  search: z.string().optional(),
})

// ============================================
// TYPE EXPORTS (para TypeScript inference)
// ============================================

export type CreateMovementInput = z.infer<typeof CreateMovementSchema>
export type UpdateMovementInput = z.infer<typeof UpdateMovementSchema>
export type ReverseMovementInput = z.infer<typeof ReverseMovementSchema>

export type CreatePastureInput = z.infer<typeof CreatePastureSchema>
export type UpdatePastureInput = z.infer<typeof UpdatePastureSchema>

export type CreateHerdInput = z.infer<typeof CreateHerdSchema>
export type UpdateHerdInput = z.infer<typeof UpdateHerdSchema>

export type MovementFiltersInput = z.infer<typeof MovementFiltersSchema>
export type PastureFiltersInput = z.infer<typeof PastureFiltersSchema>
export type HerdFiltersInput = z.infer<typeof HerdFiltersSchema>
