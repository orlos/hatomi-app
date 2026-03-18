/**
 * AnimalCard Component
 * 
 * Card component for displaying animal in lists
 * Mobile-optimized with photo, identifier, and key info
 */

'use client'

import { Card } from '@/shared/components/ui/card'
import { StatusBadge } from './status-badge'
import type { Animal } from '../types'
import { ANIMAL_SEX_LABELS } from '../types'
import { getFormattedAge, getPrimaryPhotoUrl, getAnimalPlaceholder } from '../utils/animal-helpers'
import Image from 'next/image'

interface AnimalCardProps {
  animal: Animal
  onClick?: () => void
  isSelected?: boolean
  showFarm?: boolean
  farmName?: string
  pastureName?: string
}

export function AnimalCard({
  animal,
  onClick,
  isSelected = false,
  showFarm = true,
  farmName,
  pastureName,
}: AnimalCardProps) {
  const photoUrl = getPrimaryPhotoUrl(animal)
  const placeholder = getAnimalPlaceholder(animal)
  const age = getFormattedAge(animal.birthDate)
  const sexLabel = ANIMAL_SEX_LABELS[animal.sex]

  return (
    <Card
      className={`
        relative overflow-hidden transition-all duration-200
        hover:shadow-md active:scale-[0.98]
        ${isSelected ? 'ring-2 ring-primary-500' : ''}
        ${onClick ? 'cursor-pointer' : ''}
      `}
      onClick={onClick}
    >
      <div className="flex items-center gap-4 p-4">
        {/* Photo or Placeholder */}
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-primary-100">
          {photoUrl ? (
            <Image
              src={photoUrl}
              alt={animal.identifier}
              fill
              className="object-cover"
              sizes="64px"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xl font-bold text-primary-700">
              {placeholder}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-base font-semibold text-gray-900">
                {animal.identifier}
              </h3>
              {animal.name && (
                <p className="truncate text-sm text-gray-600">
                  {animal.name}
                </p>
              )}
            </div>
            <StatusBadge status={animal.status} size="sm" />
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <span>🐄</span>
              <span>{sexLabel}</span>
            </span>
            <span>·</span>
            <span>{age}</span>
            {showFarm && farmName && (
              <>
                <span>·</span>
                <span className="flex items-center gap-1 truncate">
                  <span>🏡</span>
                  <span className="truncate">{farmName}</span>
                </span>
              </>
            )}
            {pastureName && (
              <>
                <span>·</span>
                <span className="flex items-center gap-1 truncate">
                  <span>🌾</span>
                  <span className="truncate">{pastureName}</span>
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    </Card>
  )
}
