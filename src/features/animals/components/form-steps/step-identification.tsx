/**
 * Step 1: Identification
 * 
 * Animal identifier, name, and photos
 */

'use client'

import { useState } from 'react'
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'
import { PhotoPicker } from '../photo-picker'
import type { AnimalFormData } from '../../types'

interface StepIdentificationProps {
  data: AnimalFormData
  onChange: (data: AnimalFormData) => void
  onNext: () => void
}

export function StepIdentification({
  data,
  onChange,
  onNext,
}: StepIdentificationProps) {
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newErrors: Record<string, string> = {}

    // Validations
    if (!data.identifier.trim()) {
      newErrors.identifier = 'El identificador es requerido'
    } else if (!/^[a-zA-Z0-9-_]+$/.test(data.identifier)) {
      newErrors.identifier = 'Solo letras, números, guiones y guiones bajos'
    } else if (data.identifier.length > 20) {
      newErrors.identifier = 'Máximo 20 caracteres'
    }

    if (data.name && data.name.length > 50) {
      newErrors.name = 'Máximo 50 caracteres'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      onNext()
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Identificación</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Información básica para identificar el animal
        </p>
      </div>

      {/* Photo */}
      <div>
        <label className="mb-2 block text-sm font-medium">
          Fotos (opcional)
        </label>
        <PhotoPicker
          photos={data.photos || []}
          onChange={(photos) => onChange({ ...data, photos })}
          maxPhotos={3}
          maxSizeMB={5}
        />
      </div>

      {/* Identifier */}
      <div>
        <label htmlFor="identifier" className="mb-2 block text-sm font-medium">
          Identificador <span className="text-red-500">*</span>
        </label>
        <Input
          id="identifier"
          type="text"
          placeholder="Ej: ARG-001"
          value={data.identifier}
          onChange={(e) =>
            onChange({ ...data, identifier: e.target.value.toUpperCase() })
          }
          className={errors.identifier ? 'border-red-500' : ''}
        />
        {errors.identifier && (
          <p className="mt-1 text-sm text-red-600">{errors.identifier}</p>
        )}
        <p className="mt-1 text-xs text-muted-foreground">
          Caravana, arete, tatuaje u otro identificador único
        </p>
      </div>

      {/* Name */}
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium">
          Nombre (opcional)
        </label>
        <Input
          id="name"
          type="text"
          placeholder="Ej: Margarita"
          value={data.name || ''}
          onChange={(e) => onChange({ ...data, name: e.target.value })}
          className={errors.name ? 'border-red-500' : ''}
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-600">{errors.name}</p>
        )}
      </div>

      {/* Submit */}
      <div className="flex justify-end">
        <Button type="submit" size="lg" className="w-full sm:w-auto">
          Siguiente →
        </Button>
      </div>
    </form>
  )
}
