/**
 * Milk Module - Zod Validation Schemas
 * 
 * Esquemas de validación para el módulo de leche
 */

import { z } from 'zod'
import {
  MilkingSession,
  MilkQuality,
  AlertType,
  AlertSeverity,
  MIN_LITERS_PER_SESSION,
  MAX_LITERS_PER_SESSION,
  ABNORMALITY_FLAGS,
} from '../types'

// ============================================
// Base Schemas
// ============================================

/**
 * Schema para validar litros
 */
export const litersSchema = z
  .number()
  .min(MIN_LITERS_PER_SESSION, {
    message: `La cantidad mínima es ${MIN_LITERS_PER_SESSION} litros`,
  })
  .max(MAX_LITERS_PER_SESSION, {
    message: `La cantidad máxima es ${MAX_LITERS_PER_SESSION} litros`,
  })
  .positive({ message: 'Los litros deben ser un número positivo' })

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

/**
 * Schema para ID de UUID
 */
export const uuidSchema = z.string().uuid({ message: 'ID inválido' })

// ============================================
// Enum Schemas
// ============================================

export const milkingSessionSchema = z.nativeEnum(MilkingSession, {
  errorMap: () => ({ message: 'Sesión de ordeño inválida' }),
})

export const milkQualitySchema = z.nativeEnum(MilkQuality, {
  errorMap: () => ({ message: 'Calidad de leche inválida' }),
})

export const alertTypeSchema = z.nativeEnum(AlertType, {
  errorMap: () => ({ message: 'Tipo de alerta inválido' }),
})

export const alertSeveritySchema = z.nativeEnum(AlertSeverity, {
  errorMap: () => ({ message: 'Severidad de alerta inválida' }),
})

export const abnormalityFlagSchema = z.enum(ABNORMALITY_FLAGS, {
  errorMap: () => ({ message: 'Flag de anormalidad inválido' }),
})

// ============================================
// DTO Schemas
// ============================================

/**
 * Schema para crear registro de ordeño
 */
export const createMilkRecordSchema = z
  .object({
    animalId: z.string().min(1, { message: 'Debe seleccionar un animal' }),
    milkingSession: milkingSessionSchema,
    eventDate: dateSchema,
    eventTime: timeSchema,
    liters: litersSchema,
    quality: milkQualitySchema.optional(),
    abnormalities: z.array(abnormalityFlagSchema).optional(),
    notes: z.string().max(500, { message: 'Notas muy largas (máx 500 caracteres)' }).optional(),
  })
  .refine(
    (data: {
      animalId: string
      milkingSession: MilkingSession
      eventDate: string
      eventTime: string
      liters: number
      quality?: MilkQuality
      abnormalities?: string[]
      notes?: string
    }) => {
      // RN-06: No permitir fechas futuras
      const recordDate = new Date(`${data.eventDate}T${data.eventTime}`)
      const now = new Date()
      return recordDate <= now
    },
    {
      message: 'No se puede registrar un ordeño en el futuro',
      path: ['eventDate'],
    }
  )
  .refine(
    (data: {
      animalId: string
      milkingSession: MilkingSession
      eventDate: string
      eventTime: string
      liters: number
      quality?: MilkQuality
      abnormalities?: string[]
      notes?: string
    }) => {
      // RN-06: No permitir registros de más de 7 días atrás
      const recordDate = new Date(`${data.eventDate}T${data.eventTime}`)
      const now = new Date()
      const diffDays = (now.getTime() - recordDate.getTime()) / (1000 * 60 * 60 * 24)
      return diffDays <= 7
    },
    {
      message: 'No se puede registrar un ordeño de más de 7 días atrás',
      path: ['eventDate'],
    }
  )
  .refine(
    (data: {
      animalId: string
      milkingSession: MilkingSession
      eventDate: string
      eventTime: string
      liters: number
      quality?: MilkQuality
      abnormalities?: string[]
      notes?: string
    }) => {
      // RN-07: Si tiene abnormalities de mastitis, debe marcar calidad como poor
      if (data.abnormalities?.includes('mastitis_suspected')) {
        return data.quality === MilkQuality.POOR
      }
      return true
    },
    {
      message: 'Si se sospecha mastitis, la calidad debe ser "Mala"',
      path: ['quality'],
    }
  )

/**
 * Schema para actualizar registro de ordeño
 */
export const updateMilkRecordSchema = z.object({
  liters: litersSchema.optional(),
  quality: milkQualitySchema.optional(),
  abnormalities: z.array(abnormalityFlagSchema).optional(),
  notes: z.string().max(500).optional(),
})

/**
 * Schema para registro rápido (versión simplificada)
 */
export const quickRecordSchema = z.object({
  animalId: z.string().min(1, { message: 'Debe seleccionar un animal' }),
  liters: litersSchema,
  notes: z.string().max(200).optional(),
})

export type QuickRecordFormData = z.infer<typeof quickRecordSchema>

/**
 * Schema para meta de producción
 */
export const productionGoalSchema = z.object({
  dailyTargetTotal: z
    .number()
    .positive({ message: 'La meta diaria debe ser positiva' })
    .min(1, { message: 'La meta diaria debe ser al menos 1 litro' }),
  targetPerAnimal: z
    .number()
    .positive({ message: 'La meta por animal debe ser positiva' })
    .min(0.1, { message: 'La meta por animal debe ser al menos 0.1 litros' }),
  dropThreshold: z
    .number()
    .min(5, { message: 'El umbral de caída debe ser al menos 5%' })
    .max(50, { message: 'El umbral de caída no puede ser mayor a 50%' }),
  minAcceptable: z
    .number()
    .nonnegative({ message: 'El mínimo aceptable no puede ser negativo' }),
  pricePerLiter: z
    .number()
    .positive({ message: 'El precio por litro debe ser positivo' })
    .min(0.01, { message: 'El precio por litro es muy bajo' }),
  currency: z.string().min(1, { message: 'Debe especificar la moneda' }),
})

// ============================================
// Filter Schemas
// ============================================

/**
 * Schema para filtros de registros de leche
 */
export const milkRecordFiltersSchema = z.object({
  animalId: z.string().optional(),
  startDate: dateSchema.optional(),
  endDate: dateSchema.optional(),
  milkingSession: milkingSessionSchema.optional(),
  quality: milkQualitySchema.optional(),
  hasAbnormalities: z.boolean().optional(),
})

/**
 * Schema para filtros de producción diaria
 */
export const dailyProductionFiltersSchema = z.object({
  animalId: z.string().optional(),
  startDate: dateSchema.optional(),
  endDate: dateSchema.optional(),
  minLiters: z.number().nonnegative().optional(),
  maxLiters: z.number().positive().optional(),
})

/**
 * Schema para filtros de alertas
 */
export const alertFiltersSchema = z.object({
  animalId: z.string().optional(),
  type: alertTypeSchema.optional(),
  severity: alertSeveritySchema.optional(),
  acknowledged: z.boolean().optional(),
  resolved: z.boolean().optional(),
})

// ============================================
// Custom Validators
// ============================================

/**
 * Valida que una sesión de ordeño no esté duplicada para un animal en una fecha
 */
export function validateUniqueMilkingSession(
  animalId: string,
  date: string,
  session: MilkingSession,
  existingRecords: Array<{ animalId: string; eventDate: string; milkingSession: MilkingSession }>
): { valid: boolean; message?: string } {
  const duplicate = existingRecords.find(
    (record) =>
      record.animalId === animalId &&
      record.eventDate === date &&
      record.milkingSession === session
  )

  if (duplicate) {
    return {
      valid: false,
      message: `Ya existe un registro de ${MILKING_SESSION_LABELS[session]} para este animal en esta fecha`,
    }
  }

  return { valid: true }
}

/**
 * Valida que los litros no sean anormalmente altos comparados con el histórico
 */
export function validateReasonableLiters(
  liters: number,
  animalAverageLast7Days?: number
): { valid: boolean; warning?: string } {
  if (!animalAverageLast7Days || animalAverageLast7Days === 0) {
    return { valid: true }
  }

  // Si es más del doble del promedio, mostrar advertencia
  if (liters > animalAverageLast7Days * 2) {
    return {
      valid: true,
      warning: `Esta cantidad es inusualmente alta. El promedio de esta vaca es ${animalAverageLast7Days.toFixed(1)}L. ¿Está seguro?`,
    }
  }

  return { valid: true }
}

/**
 * Valida que la fecha de un evento esté dentro de un rango lógico
 */
export function validateEventDateRange(
  eventDate: string,
  eventTime: string,
  maxDaysBack: number = 7
): { valid: boolean; message?: string } {
  const recordDate = new Date(`${eventDate}T${eventTime}`)
  const now = new Date()

  // No puede ser futuro
  if (recordDate > now) {
    return {
      valid: false,
      message: 'La fecha no puede ser en el futuro',
    }
  }

  // No puede ser más de maxDaysBack días atrás
  const diffDays = (now.getTime() - recordDate.getTime()) / (1000 * 60 * 60 * 24)
  if (diffDays > maxDaysBack) {
    return {
      valid: false,
      message: `No se pueden registrar eventos de más de ${maxDaysBack} días atrás`,
    }
  }

  return { valid: true }
}

/**
 * Valida que un animal esté en estado de lactancia
 */
export function validateAnimalIsLactating(
  lactationStatus: string
): { valid: boolean; message?: string } {
  if (lactationStatus === 'dry') {
    return {
      valid: false,
      message: 'Este animal está seco y no puede registrar producción de leche',
    }
  }

  return { valid: true }
}

// ============================================
// Type Exports
// ============================================

export type CreateMilkRecordInput = z.infer<typeof createMilkRecordSchema>
export type UpdateMilkRecordInput = z.infer<typeof updateMilkRecordSchema>
export type QuickRecordInput = z.infer<typeof quickRecordSchema>
export type ProductionGoalInput = z.infer<typeof productionGoalSchema>
export type MilkRecordFiltersInput = z.infer<typeof milkRecordFiltersSchema>
export type DailyProductionFiltersInput = z.infer<typeof dailyProductionFiltersSchema>
export type AlertFiltersInput = z.infer<typeof alertFiltersSchema>

// Re-export labels for convenience
import { MILKING_SESSION_LABELS } from '../types'
