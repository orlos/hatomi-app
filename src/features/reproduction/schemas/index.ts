/**
 * Reproduction Module - Validation Schemas
 * 
 * Zod schemas for form validation and data integrity
 */

import { z } from 'zod'
import {
  ServiceType,
  HeatDetectionMethod,
  DiagnosisResult,
  DiagnosisMethod,
  BirthType,
  AssistanceType,
  DamCondition,
  CalfStatus,
  CalfVigor,
  MIN_BREEDING_AGE_DAYS,
  MIN_DAYS_FOR_DIAGNOSIS,
  MAX_DAYS_FOR_DIAGNOSIS,
  GESTATION_DAYS_MIN,
  GESTATION_DAYS_MAX,
} from '../types'

// ============================================
// Service Schemas
// ============================================

export const createServiceSchema = z
  .object({
    animalId: z.string().min(1, 'Debe seleccionar una hembra'),
    serviceType: z.nativeEnum(ServiceType, {
      errorMap: () => ({ message: 'Tipo de servicio inválido' }),
    }),
    eventDate: z.string().min(1, 'Fecha es requerida').refine(
      (date: string) => {
        const eventDate = new Date(date)
        const today = new Date()
        return eventDate <= today
      },
      { message: 'La fecha del servicio no puede ser futura' }
    ),
    bullId: z.string().optional(),
    semenCode: z.string().optional(),
    semenBreed: z.string().optional(),
    heatDetectionMethod: z.nativeEnum(HeatDetectionMethod).optional(),
    technicianId: z.string().optional(),
    cost: z.number().nonnegative('El costo debe ser positivo').optional(),
    currency: z.string().optional(),
    notes: z.string().max(500, 'Máximo 500 caracteres').optional(),
    performedBy: z.string().optional(),
  })
  .refine(
    (data: CreateServiceInput) => {
      // RN-01: Si es monta natural, bullId es obligatorio
      if (data.serviceType === ServiceType.NATURAL) {
        return !!data.bullId
      }
      return true
    },
    {
      message: 'Debe seleccionar un toro para monta natural',
      path: ['bullId'],
    }
  )
  .refine(
    (data: CreateServiceInput) => {
      // RN-02: Si es IA, semenCode es obligatorio
      if (data.serviceType === ServiceType.AI) {
        return !!data.semenCode
      }
      return true
    },
    {
      message: 'Debe ingresar el código de semen para IA',
      path: ['semenCode'],
    }
  )

export const updateServiceSchema = z.object({
  eventDate: z.string().optional(),
  serviceType: z.nativeEnum(ServiceType).optional(),
  bullId: z.string().optional(),
  semenCode: z.string().optional(),
  semenBreed: z.string().optional(),
  cost: z.number().nonnegative().optional(),
  notes: z.string().max(500).optional(),
})

// Type inference
export type CreateServiceInput = z.infer<typeof createServiceSchema>
export type UpdateServiceInput = z.infer<typeof updateServiceSchema>

// ============================================
// Diagnosis Schemas
// ============================================

export const createDiagnosisSchema = z
  .object({
    animalId: z.string().min(1, 'Debe seleccionar una hembra'),
    serviceId: z.string().min(1, 'Debe seleccionar un servicio'),
    eventDate: z.string().min(1, 'Fecha es requerida').refine(
      (date: string) => {
        const eventDate = new Date(date)
        const today = new Date()
        return eventDate <= today
      },
      { message: 'La fecha del diagnóstico no puede ser futura' }
    ),
    result: z.nativeEnum(DiagnosisResult, {
      errorMap: () => ({ message: 'Debe seleccionar un resultado' }),
    }),
    method: z.nativeEnum(DiagnosisMethod, {
      errorMap: () => ({ message: 'Debe seleccionar un método' }),
    }),
    gestationDays: z
      .number()
      .int()
      .positive()
      .min(1)
      .max(GESTATION_DAYS_MAX, `Máximo ${GESTATION_DAYS_MAX} días`)
      .optional(),
    fetusCount: z
      .number()
      .int()
      .positive()
      .min(1, 'Mínimo 1')
      .max(3, 'Máximo 3 (trillizos)')
      .optional(),
    complications: z.string().max(500, 'Máximo 500 caracteres').optional(),
    notes: z.string().max(500, 'Máximo 500 caracteres').optional(),
    performedBy: z.string().optional(),
  })
  .refine(
    (data: CreateDiagnosisInput) => {
      // RN-06: Si preñada, gestationDays debe ser razonable
      if (data.result === DiagnosisResult.PREGNANT && data.gestationDays) {
        return (
          data.gestationDays >= MIN_DAYS_FOR_DIAGNOSIS &&
          data.gestationDays <= MAX_DAYS_FOR_DIAGNOSIS
        )
      }
      return true
    },
    {
      message: `Los días de gestación deben estar entre ${MIN_DAYS_FOR_DIAGNOSIS} y ${MAX_DAYS_FOR_DIAGNOSIS}`,
      path: ['gestationDays'],
    }
  )

export const updateDiagnosisSchema = z.object({
  eventDate: z.string().optional(),
  result: z.nativeEnum(DiagnosisResult).optional(),
  method: z.nativeEnum(DiagnosisMethod).optional(),
  expectedBirthDate: z.string().optional(),
  gestationDays: z.number().int().positive().optional(),
  fetusCount: z.number().int().positive().min(1).max(3).optional(),
  complications: z.string().max(500).optional(),
  notes: z.string().max(500).optional(),
})

export type CreateDiagnosisInput = z.infer<typeof createDiagnosisSchema>
export type UpdateDiagnosisInput = z.infer<typeof updateDiagnosisSchema>

// ============================================
// Birth Schemas
// ============================================

const calfInfoSchema = z.object({
  sex: z.enum(['male', 'female'], {
    errorMap: () => ({ message: 'Debe seleccionar el sexo de la cría' }),
  }),
  status: z.nativeEnum(CalfStatus, {
    errorMap: () => ({ message: 'Debe seleccionar el estado de la cría' }),
  }),
  weight: z
    .number()
    .positive('El peso debe ser positivo')
    .min(15, 'Peso mínimo 15 kg')
    .max(80, 'Peso máximo 80 kg')
    .optional(),
  vigor: z.nativeEnum(CalfVigor).optional(),
})

export const createBirthSchema = z
  .object({
    animalId: z.string().min(1, 'Debe seleccionar la madre'),
    diagnosisId: z.string().optional(),
    serviceId: z.string().optional(),
    eventDate: z.string().min(1, 'Fecha es requerida').refine(
      (date: string) => {
        const eventDate = new Date(date)
        const today = new Date()
        return eventDate <= today
      },
      { message: 'La fecha del parto no puede ser futura' }
    ),
    birthType: z.nativeEnum(BirthType, {
      errorMap: () => ({ message: 'Debe seleccionar el tipo de parto' }),
    }),
    assisted: z.boolean(),
    assistanceType: z.nativeEnum(AssistanceType).optional(),
    calves: z
      .array(calfInfoSchema)
      .min(1, 'Debe agregar al menos una cría')
      .max(3, 'Máximo 3 crías (trillizos)'),
    damCondition: z.nativeEnum(DamCondition, {
      errorMap: () => ({ message: 'Debe seleccionar el estado de la madre' }),
    }),
    complications: z.string().max(500, 'Máximo 500 caracteres').optional(),
    notes: z.string().max(500, 'Máximo 500 caracteres').optional(),
    performedBy: z.string().optional(),
  })
  .refine(
    (data: CreateBirthInput) => {
      // Si asistido = true, assistanceType debe estar presente
      if (data.assisted) {
        return !!data.assistanceType
      }
      return true
    },
    {
      message: 'Debe especificar el tipo de asistencia',
      path: ['assistanceType'],
    }
  )
  .refine(
    (data: CreateBirthInput) => {
      // Si birthType es ABORTION o STILLBIRTH, todas las crías deben estar muertas
      if (
        data.birthType === BirthType.ABORTION ||
        data.birthType === BirthType.STILLBIRTH
      ) {
        return data.calves.every((calf: CalfInfoInput) => calf.status === CalfStatus.DEAD)
      }
      return true
    },
    {
      message: 'En aborto/mortinato, todas las crías deben estar marcadas como muertas',
      path: ['calves'],
    }
  )

export const updateBirthSchema = z.object({
  eventDate: z.string().optional(),
  birthType: z.nativeEnum(BirthType).optional(),
  damCondition: z.nativeEnum(DamCondition).optional(),
  complications: z.string().max(500).optional(),
  notes: z.string().max(500).optional(),
})

export type CreateBirthInput = z.infer<typeof createBirthSchema>
export type UpdateBirthInput = z.infer<typeof updateBirthSchema>
export type CalfInfoInput = z.infer<typeof calfInfoSchema>

// ============================================
// Custom Validators (para usar en servicios)
// ============================================

/**
 * Valida que una hembra sea apta para servicio
 */
export function validateFemaleForService(animal: {
  sex: string
  birthDate: string
  status: string
  isPregnant?: boolean
}): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  // RN-01: Solo hembras
  if (animal.sex !== 'female') {
    errors.push('Solo hembras pueden recibir servicios')
  }

  // Debe estar activa
  if (animal.status !== 'active') {
    errors.push('La hembra debe estar activa')
  }

  // Edad mínima 15 meses
  const birthDate = new Date(animal.birthDate)
  const ageInDays = Math.floor(
    (Date.now() - birthDate.getTime()) / (1000 * 60 * 60 * 24)
  )

  if (ageInDays < MIN_BREEDING_AGE_DAYS) {
    const ageInMonths = Math.floor(ageInDays / 30)
    errors.push(
      `Hembra muy joven (${ageInMonths} meses). Mínimo 15 meses para reproducción.`
    )
  }

  // Warning si ya está preñada (no bloquea)
  if (animal.isPregnant) {
    errors.push('⚠️ ADVERTENCIA: Esta hembra ya está confirmada preñada')
  }

  return {
    valid: errors.length === 0 || (errors.length === 1 && animal.isPregnant === true),
    errors,
  }
}

/**
 * Valida que el diagnóstico esté en ventana de tiempo correcta
 */
export function validateDiagnosisTiming(
  serviceDate: string,
  diagnosisDate: string
): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  const service = new Date(serviceDate)
  const diagnosis = new Date(diagnosisDate)

  const daysSince = Math.floor(
    (diagnosis.getTime() - service.getTime()) / (1000 * 60 * 60 * 24)
  )

  // RN-04: Mínimo 25 días
  if (daysSince < MIN_DAYS_FOR_DIAGNOSIS) {
    errors.push(
      `Diagnóstico muy temprano (${daysSince} días). Mínimo ${MIN_DAYS_FOR_DIAGNOSIS} días post-servicio.`
    )
  }

  // Warning si >90 días
  if (daysSince > MAX_DAYS_FOR_DIAGNOSIS) {
    errors.push(
      `⚠️ Diagnóstico tardío (${daysSince} días). Riesgo de aborto no detectado.`
    )
  }

  return {
    valid: daysSince >= MIN_DAYS_FOR_DIAGNOSIS,
    errors,
  }
}

/**
 * Valida que el parto esté en rango de gestación normal
 */
export function validateGestationPeriod(
  serviceDate: string,
  birthDate: string
): { valid: boolean; errors: string[]; warnings: string[] } {
  const errors: string[] = []
  const warnings: string[] = []

  const service = new Date(serviceDate)
  const birth = new Date(birthDate)

  const daysSince = Math.floor(
    (birth.getTime() - service.getTime()) / (1000 * 60 * 60 * 24)
  )

  // RN-07: Gestación normal 260-300 días
  if (daysSince < GESTATION_DAYS_MIN) {
    warnings.push(
      `⚠️ Parto prematuro (${daysSince} días). Gestación normal: ${GESTATION_DAYS_MIN}-${GESTATION_DAYS_MAX} días.`
    )
  }

  if (daysSince > GESTATION_DAYS_MAX) {
    warnings.push(
      `⚠️ Gestación prolongada (${daysSince} días). Verificar datos.`
    )
  }

  // Si está muy fuera de rango, considerarlo error
  if (daysSince < 200 || daysSince > 320) {
    errors.push(
      `Período de gestación inválido (${daysSince} días). Rango aceptable: 200-320 días.`
    )
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  }
}

/**
 * Valida que no haya servicios duplicados (misma hembra en <21 días)
 */
export function validateDuplicateService(
  lastServiceDate: string,
  newServiceDate: string
): { valid: boolean; warning?: string } {
  const lastService = new Date(lastServiceDate)
  const newService = new Date(newServiceDate)

  const daysSince = Math.floor(
    (newService.getTime() - lastService.getTime()) / (1000 * 60 * 60 * 24)
  )

  if (daysSince < 21) {
    return {
      valid: false,
      warning: `Último servicio hace ${daysSince} días. Ciclo estral normal: 21 días. ¿Confirmar servicio?`,
    }
  }

  return { valid: true }
}
