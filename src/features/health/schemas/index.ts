/**
 * Health Module - Validation Schemas
 * 
 * Zod schemas para validación del módulo de sanidad
 */

import { z } from 'zod'
import {
  HealthEventType,
  HealthCategory,
  ApplicationRoute,
  Severity,
  HealthEventStatus,
  ProductType,
} from '../types'

// ============================================
// Health Event Schemas
// ============================================

export const CreateHealthEventSchema = z
  .object({
    // Requeridos
    animalId: z.string().uuid('ID de animal inválido'),
    type: z.nativeEnum(HealthEventType, {
      errorMap: () => ({ message: 'Tipo de evento inválido' }),
    }),
    category: z.nativeEnum(HealthCategory),
    eventDate: z.string().datetime('Fecha inválida'),
    title: z
      .string()
      .min(3, 'El título debe tener mínimo 3 caracteres')
      .max(200, 'El título es muy largo'),

    // Opcionales - Producto
    productId: z.string().uuid().optional(),
    dosage: z.string().max(50).optional(),
    applicationRoute: z.nativeEnum(ApplicationRoute).optional(),
    batchNumber: z.string().max(100).optional(),

    // Opcionales - Diagnóstico
    diagnosis: z.string().max(200).optional(),
    severity: z.nativeEnum(Severity).optional(),

    // Opcionales - Personal
    veterinarianName: z.string().max(200).optional(),
    veterinarianLicense: z.string().max(100).optional(),

    // Opcionales - Seguimiento
    nextDoseDate: z.string().datetime().optional(),
    followUpRequired: z.boolean().optional().default(false),
    followUpDate: z.string().datetime().optional(),

    // Opcionales - Costos
    cost: z.number().nonnegative().optional(),
    currency: z.string().length(3).optional(),

    // Opcionales - Resultados
    labResults: z.string().max(2000).optional(),
    labResultsFile: z.string().url().optional(),

    // Opcionales - Metadata
    description: z.string().max(1000).optional(),
    notes: z.string().max(2000).optional(),
    attachments: z.array(z.string().url()).max(10).optional(),
  })
  .refine(
    (data) => {
      // Si severity es CRITICAL o SEVERE, followUp es obligatorio
      if (
        data.severity === Severity.CRITICAL ||
        data.severity === Severity.SEVERE
      ) {
        return data.followUpRequired === true && !!data.followUpDate
      }
      return true
    },
    {
      message:
        'Eventos críticos o severos requieren fecha de seguimiento obligatoria',
      path: ['followUpDate'],
    }
  )
  .refine(
    (data) => {
      // eventDate no puede ser futuro (excepto si es programado)
      const eventDate = new Date(data.eventDate)
      const now = new Date()
      return eventDate <= now
    },
    {
      message: 'La fecha del evento no puede ser futura',
      path: ['eventDate'],
    }
  )

export const UpdateHealthEventSchema = z.object({
  title: z.string().min(3).max(200).optional(),
  description: z.string().max(1000).optional(),
  diagnosis: z.string().max(200).optional(),
  severity: z.nativeEnum(Severity).optional(),
  followUpDate: z.string().datetime().optional(),
  labResults: z.string().max(2000).optional(),
  labResultsFile: z.string().url().optional(),
  notes: z.string().max(2000).optional(),
  status: z.nativeEnum(HealthEventStatus).optional(),
})

// ============================================
// Medical Product Schemas
// ============================================

export const CreateMedicalProductSchema = z.object({
  name: z
    .string()
    .min(2, 'El nombre debe tener mínimo 2 caracteres')
    .max(200, 'El nombre es muy largo'),
  activeIngredient: z.string().max(200).optional(),
  type: z.nativeEnum(ProductType),
  manufacturer: z.string().max(200).optional(),

  defaultDosage: z.string().max(100).optional(),
  applicationRoute: z.nativeEnum(ApplicationRoute).optional(),

  withdrawalPeriodMeat: z
    .number()
    .int()
    .nonnegative()
    .max(365)
    .optional(),
  withdrawalPeriodMilk: z
    .number()
    .int()
    .nonnegative()
    .max(365)
    .optional(),

  currentStock: z.number().nonnegative().optional(),
  unit: z.string().max(50).optional(),
  lowStockThreshold: z.number().nonnegative().optional(),

  notes: z.string().max(1000).optional(),
})

export const UpdateMedicalProductSchema = z.object({
  name: z.string().min(2).max(200).optional(),
  activeIngredient: z.string().max(200).optional(),
  type: z.nativeEnum(ProductType).optional(),
  manufacturer: z.string().max(200).optional(),
  defaultDosage: z.string().max(100).optional(),
  applicationRoute: z.nativeEnum(ApplicationRoute).optional(),
  withdrawalPeriodMeat: z.number().int().nonnegative().max(365).optional(),
  withdrawalPeriodMilk: z.number().int().nonnegative().max(365).optional(),
  currentStock: z.number().nonnegative().optional(),
  unit: z.string().max(50).optional(),
  lowStockThreshold: z.number().nonnegative().optional(),
  notes: z.string().max(1000).optional(),
  isActive: z.boolean().optional(),
})

// ============================================
// Protocol Schemas
// ============================================

const ProtocolEventSchema = z.object({
  order: z.number().int().positive(),
  dayOffset: z.number().int().nonnegative().max(365),
  type: z.nativeEnum(HealthEventType),
  title: z.string().min(3).max(200),
  productId: z.string().uuid().optional(),
  dosage: z.string().max(50).optional(),
  notes: z.string().max(500).optional(),
})

export const CreateHealthProtocolSchema = z.object({
  name: z
    .string()
    .min(3, 'El nombre debe tener mínimo 3 caracteres')
    .max(200, 'El nombre es muy largo'),
  description: z.string().max(1000).optional(),
  category: z.nativeEnum(HealthCategory),
  events: z
    .array(ProtocolEventSchema)
    .min(1, 'Debe haber al menos un evento')
    .max(50, 'Máximo 50 eventos por protocolo'),
  targetSpecies: z.array(z.string()).optional(),
  targetAge: z
    .object({
      min: z.number().int().nonnegative().optional(),
      max: z.number().int().positive().optional(),
    })
    .optional(),
  frequency: z.string().max(100).optional(),
})

export const ApplyProtocolSchema = z.object({
  protocolId: z.string().uuid('ID de protocolo inválido'),
  animalIds: z
    .array(z.string().uuid())
    .min(1, 'Debe seleccionar al menos un animal')
    .max(500, 'Máximo 500 animales por aplicación'),
  startDate: z.string().datetime('Fecha de inicio inválida'),
})

// ============================================
// Scheduled Event Schemas
// ============================================

export const CompleteScheduledEventSchema = z.object({
  eventDate: z.string().datetime('Fecha inválida'),
  notes: z.string().max(1000).optional(),
  cost: z.number().nonnegative().optional(),
  batchNumber: z.string().max(100).optional(),
  actualDosage: z.string().max(50).optional(),
})

export const RescheduleEventSchema = z.object({
  newScheduledDate: z.string().datetime('Fecha inválida'),
  reason: z
    .string()
    .min(5, 'Debe especificar una razón')
    .max(500, 'La razón es muy larga'),
})

// ============================================
// Filter Schemas
// ============================================

export const HealthEventFiltersSchema = z.object({
  animalId: z.string().uuid().optional(),
  type: z.nativeEnum(HealthEventType).optional(),
  category: z.nativeEnum(HealthCategory).optional(),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
  productId: z.string().uuid().optional(),
  status: z.nativeEnum(HealthEventStatus).optional(),
  hasWithdrawal: z.boolean().optional(),
  search: z.string().max(200).optional(),
})

export const ScheduledEventFiltersSchema = z.object({
  status: z.nativeEnum(z.enum(['pending', 'completed', 'overdue', 'cancelled'])).optional(),
  type: z.nativeEnum(HealthEventType).optional(),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
  animalId: z.string().uuid().optional(),
  overdueOnly: z.boolean().optional(),
})

// ============================================
// Type Inference
// ============================================

export type CreateHealthEventFormData = z.infer<
  typeof CreateHealthEventSchema
>
export type UpdateHealthEventFormData = z.infer<
  typeof UpdateHealthEventSchema
>
export type CreateMedicalProductFormData = z.infer<
  typeof CreateMedicalProductSchema
>
export type UpdateMedicalProductFormData = z.infer<
  typeof UpdateMedicalProductSchema
>
export type CreateHealthProtocolFormData = z.infer<
  typeof CreateHealthProtocolSchema
>
export type ApplyProtocolFormData = z.infer<typeof ApplyProtocolSchema>
export type CompleteScheduledEventFormData = z.infer<
  typeof CompleteScheduledEventSchema
>
export type RescheduleEventFormData = z.infer<typeof RescheduleEventSchema>
export type HealthEventFiltersFormData = z.infer<
  typeof HealthEventFiltersSchema
>
export type ScheduledEventFiltersFormData = z.infer<
  typeof ScheduledEventFiltersSchema
>
