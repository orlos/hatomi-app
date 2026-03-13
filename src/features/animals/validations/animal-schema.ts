/**
 * Animals Module - Validation Schemas
 * 
 * Zod schemas for form validation.
 * Includes all business rules and constraints.
 */

import { z } from 'zod'
import { AnimalSex, AnimalSpecies, AnimalOrigin, AnimalStatus } from '../types'

// ============================================
// Helper Functions
// ============================================

const isPastDate = (date: Date) => date < new Date()
const isNotTooOld = (date: Date) => {
  const thirtyYearsAgo = new Date()
  thirtyYearsAgo.setFullYear(thirtyYearsAgo.getFullYear() - 30)
  return date > thirtyYearsAgo
}

// ============================================
// Step 1: Identification
// ============================================

export const identificationSchema = z.object({
  identifier: z
    .string()
    .min(1, 'El identificador es requerido')
    .max(20, 'Máximo 20 caracteres')
    .regex(/^[a-zA-Z0-9-_]+$/, 'Solo letras, números, guiones y guiones bajos'),
  
  name: z
    .string()
    .max(50, 'Máximo 50 caracteres')
    .optional()
    .or(z.literal('')),
  
  photos: z
    .array(z.instanceof(File))
    .max(3, 'Máximo 3 fotos')
    .optional(),
})

// ============================================
// Step 2: Basic Info
// ============================================

export const basicInfoSchema = z.object({
  sex: z.nativeEnum(AnimalSex, {
    required_error: 'El sexo es requerido',
  }),
  
  birthDate: z
    .date({
      required_error: 'La fecha de nacimiento es requerida',
    })
    .refine(isPastDate, 'La fecha no puede ser futura')
    .refine(isNotTooOld, 'La fecha parece incorrecta (muy antigua)'),
  
  breed: z
    .string()
    .max(50, 'Máximo 50 caracteres')
    .optional()
    .or(z.literal('')),
  
  origin: z.nativeEnum(AnimalOrigin, {
    required_error: 'El origen es requerido',
  }),
  
  acquisitionDate: z
    .date()
    .refine(isPastDate, 'La fecha no puede ser futura')
    .optional(),
}).refine(
  (data) => {
    // If purchased, acquisition date is required
    if (data.origin === AnimalOrigin.Purchased) {
      return !!data.acquisitionDate
    }
    return true
  },
  {
    message: 'La fecha de adquisición es requerida para animales comprados',
    path: ['acquisitionDate'],
  }
)

// ============================================
// Step 3: Location
// ============================================

export const locationSchema = z.object({
  currentFarmId: z
    .string()
    .min(1, 'La finca es requerida'),
  
  currentPastureId: z
    .string()
    .optional()
    .or(z.literal('')),
  
  currentHerdId: z
    .string()
    .optional()
    .or(z.literal('')),
})

// ============================================
// Step 4: Genealogy (Optional)
// ============================================

export const genealogySchema = z.object({
  motherId: z
    .string()
    .optional()
    .or(z.literal('')),
  
  fatherId: z
    .string()
    .optional()
    .or(z.literal('')),
}).refine(
  (data) => {
    // Mother and father cannot be the same
    if (data.motherId && data.fatherId) {
      return data.motherId !== data.fatherId
    }
    return true
  },
  {
    message: 'La madre y el padre no pueden ser el mismo animal',
    path: ['fatherId'],
  }
)

// ============================================
// Complete Animal Form Schema
// ============================================

export const createAnimalSchema = identificationSchema
  .merge(basicInfoSchema)
  .merge(locationSchema)
  .merge(genealogySchema)
  .extend({
    notes: z
      .string()
      .max(500, 'Máximo 500 caracteres')
      .optional()
      .or(z.literal('')),
  })

// ============================================
// Update Animal Schema
// ============================================

export const updateAnimalSchema = z.object({
  identifier: z
    .string()
    .min(1, 'El identificador es requerido')
    .max(20, 'Máximo 20 caracteres')
    .regex(/^[a-zA-Z0-9-_]+$/, 'Solo letras, números, guiones y guiones bajos')
    .optional(),
  
  name: z
    .string()
    .max(50, 'Máximo 50 caracteres')
    .optional()
    .or(z.literal('')),
  
  breed: z
    .string()
    .max(50, 'Máximo 50 caracteres')
    .optional()
    .or(z.literal('')),
  
  currentFarmId: z
    .string()
    .optional(),
  
  currentPastureId: z
    .string()
    .optional()
    .or(z.literal('')),
  
  currentHerdId: z
    .string()
    .optional()
    .or(z.literal('')),
  
  notes: z
    .string()
    .max(500, 'Máximo 500 caracteres')
    .optional()
    .or(z.literal('')),
})

// ============================================
// Update Status Schema
// ============================================

export const updateAnimalStatusSchema = z.object({
  status: z.nativeEnum(AnimalStatus, {
    required_error: 'El estado es requerido',
  }),
  
  statusReason: z
    .string()
    .max(200, 'Máximo 200 caracteres')
    .optional()
    .or(z.literal('')),
})

// ============================================
// Search & Filter Schema
// ============================================

export const animalFiltersSchema = z.object({
  search: z.string().optional(),
  sex: z.nativeEnum(AnimalSex).optional(),
  status: z.nativeEnum(AnimalStatus).optional(),
  farmId: z.string().optional(),
  pastureId: z.string().optional(),
  herdId: z.string().optional(),
  breed: z.string().optional(),
  minAge: z.number().min(0).optional(),
  maxAge: z.number().min(0).optional(),
})

// ============================================
// Type Exports
// ============================================

export type IdentificationFormData = z.infer<typeof identificationSchema>
export type BasicInfoFormData = z.infer<typeof basicInfoSchema>
export type LocationFormData = z.infer<typeof locationSchema>
export type GenealogyFormData = z.infer<typeof genealogySchema>
export type CreateAnimalFormData = z.infer<typeof createAnimalSchema>
export type UpdateAnimalFormData = z.infer<typeof updateAnimalSchema>
export type UpdateAnimalStatusFormData = z.infer<typeof updateAnimalStatusSchema>
export type AnimalFiltersFormData = z.infer<typeof animalFiltersSchema>
