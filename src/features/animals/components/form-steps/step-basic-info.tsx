/**
 * Step 2: Basic Info
 * 
 * Sex, birth date, breed, and origin
 */

'use client'

import { useState } from 'react'
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'
import type { AnimalFormData } from '../../types'
import { AnimalSex, AnimalOrigin, CATTLE_BREEDS } from '../../types'

interface StepBasicInfoProps {
  data: AnimalFormData
  onChange: (data: AnimalFormData) => void
  onNext: () => void
  onBack: () => void
}

export function StepBasicInfo({
  data,
  onChange,
  onNext,
  onBack,
}: StepBasicInfoProps) {
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newErrors: Record<string, string> = {}

    if (!data.sex) {
      newErrors.sex = 'El sexo es requerido'
    }

    if (!data.birthDate) {
      newErrors.birthDate = 'La fecha de nacimiento es requerida'
    } else {
      const birth = new Date(data.birthDate)
      const now = new Date()
      if (birth > now) {
        newErrors.birthDate = 'La fecha no puede ser futura'
      }
    }

    if (data.origin === AnimalOrigin.Purchased && !data.acquisitionDate) {
      newErrors.acquisitionDate = 'La fecha de adquisición es requerida'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      onNext()
    }
  }

  const calculateAge = () => {
    if (!data.birthDate) return null

    const now = new Date()
    const birth = new Date(data.birthDate)
    const months = Math.floor(
      (now.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24 * 30)
    )
    const years = Math.floor(months / 12)
    const remainingMonths = months % 12

    if (years === 0) {
      return `${remainingMonths} ${remainingMonths === 1 ? 'mes' : 'meses'}`
    }
    return `${years} ${years === 1 ? 'año' : 'años'} ${remainingMonths} ${
      remainingMonths === 1 ? 'mes' : 'meses'
    }`
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Información Básica</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Datos biológicos del animal
        </p>
      </div>

      {/* Sex */}
      <div>
        <label className="mb-2 block text-sm font-medium">
          Sexo <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onChange({ ...data, sex: AnimalSex.Male })}
            className={`flex flex-col items-center justify-center rounded-lg border-2 p-4 transition-all ${
              data.sex === AnimalSex.Male
                ? 'border-primary-500 bg-primary-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <span className="text-3xl">🐃</span>
            <span className="mt-2 font-medium">Macho</span>
          </button>
          <button
            type="button"
            onClick={() => onChange({ ...data, sex: AnimalSex.Female })}
            className={`flex flex-col items-center justify-center rounded-lg border-2 p-4 transition-all ${
              data.sex === AnimalSex.Female
                ? 'border-primary-500 bg-primary-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <span className="text-3xl">🐄</span>
            <span className="mt-2 font-medium">Hembra</span>
          </button>
        </div>
        {errors.sex && (
          <p className="mt-1 text-sm text-red-600">{errors.sex}</p>
        )}
      </div>

      {/* Birth Date */}
      <div>
        <label htmlFor="birthDate" className="mb-2 block text-sm font-medium">
          Fecha de Nacimiento <span className="text-red-500">*</span>
        </label>
        <Input
          id="birthDate"
          type="date"
          value={data.birthDate?.toISOString().split('T')[0] || ''}
          onChange={(e) =>
            onChange({ ...data, birthDate: new Date(e.target.value) })
          }
          className={errors.birthDate ? 'border-red-500' : ''}
        />
        {errors.birthDate && (
          <p className="mt-1 text-sm text-red-600">{errors.birthDate}</p>
        )}
        {calculateAge() && (
          <p className="mt-1 text-sm text-primary-600">Edad: {calculateAge()}</p>
        )}
      </div>

      {/* Breed */}
      <div>
        <label htmlFor="breed" className="mb-2 block text-sm font-medium">
          Raza (opcional)
        </label>
        <select
          id="breed"
          value={data.breed || ''}
          onChange={(e) => onChange({ ...data, breed: e.target.value })}
          className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <option value="">Seleccionar raza...</option>
          {CATTLE_BREEDS.map((breed) => (
            <option key={breed} value={breed}>
              {breed}
            </option>
          ))}
        </select>
      </div>

      {/* Origin */}
      <div>
        <label className="mb-2 block text-sm font-medium">
          Origen <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onChange({ ...data, origin: AnimalOrigin.Born })}
            className={`flex flex-col items-center justify-center rounded-lg border-2 p-4 transition-all ${
              data.origin === AnimalOrigin.Born
                ? 'border-primary-500 bg-primary-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <span className="text-3xl">🏠</span>
            <span className="mt-2 text-center text-sm font-medium">
              Nacido en finca
            </span>
          </button>
          <button
            type="button"
            onClick={() =>
              onChange({ ...data, origin: AnimalOrigin.Purchased })
            }
            className={`flex flex-col items-center justify-center rounded-lg border-2 p-4 transition-all ${
              data.origin === AnimalOrigin.Purchased
                ? 'border-primary-500 bg-primary-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <span className="text-3xl">🛒</span>
            <span className="mt-2 text-center text-sm font-medium">
              Comprado
            </span>
          </button>
        </div>
      </div>

      {/* Acquisition Date (if purchased) */}
      {data.origin === AnimalOrigin.Purchased && (
        <div>
          <label
            htmlFor="acquisitionDate"
            className="mb-2 block text-sm font-medium"
          >
            Fecha de Adquisición <span className="text-red-500">*</span>
          </label>
          <Input
            id="acquisitionDate"
            type="date"
            value={data.acquisitionDate?.toISOString().split('T')[0] || ''}
            onChange={(e) =>
              onChange({ ...data, acquisitionDate: new Date(e.target.value) })
            }
            className={errors.acquisitionDate ? 'border-red-500' : ''}
          />
          {errors.acquisitionDate && (
            <p className="mt-1 text-sm text-red-600">
              {errors.acquisitionDate}
            </p>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          className="flex-1"
        >
          ← Atrás
        </Button>
        <Button type="submit" className="flex-1">
          Siguiente →
        </Button>
      </div>
    </form>
  )
}
