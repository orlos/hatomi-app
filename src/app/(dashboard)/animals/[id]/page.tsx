/**
 * Animal Detail Page
 * 
 * Detailed view of a single animal with all information
 */

'use client'

import { use, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/shared/components/ui/button'
import { Card } from '@/shared/components/ui/card'
import { ArrowLeft, Edit, MoreVertical, MapPin } from 'lucide-react'
import { useAnimal } from '@/features/animals/hooks/use-animals'
import { StatusBadge } from '@/features/animals/components/status-badge'
import { LoadingState } from '@/features/animals/components/loading-state'
import { StatusChangeModal } from '@/features/animals/components/status-change-modal'
import { DeleteConfirmationModal } from '@/features/animals/components/delete-confirmation-modal'
import { 
  getFormattedAge, 
  getPrimaryPhotoUrl, 
  getAnimalPlaceholder,
  formatRelativeDate 
} from '@/features/animals/utils/animal-helpers'
import { ANIMAL_SEX_LABELS, ANIMAL_ORIGIN_LABELS, AnimalSex, AnimalOrigin } from '@/features/animals/types'
import Image from 'next/image'

interface AnimalDetailPageProps {
  params: Promise<{
    id: string
  }>
}

export default function AnimalDetailPage({ params }: AnimalDetailPageProps) {
  const { id } = use(params)
  const router = useRouter()
  const { data: animal, isLoading, error } = useAnimal({ id })
  
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)

  if (isLoading) {
    return (
      <div className="container mx-auto max-w-4xl px-4 py-8">
        <LoadingState count={1} />
      </div>
    )
  }

  if (error || !animal) {
    return (
      <div className="container mx-auto max-w-4xl px-4 py-8">
        <Card className="p-12">
          <div className="text-center">
            <p className="text-sm text-red-600">
              Error al cargar el animal o no existe.
            </p>
            <Button onClick={() => router.back()} className="mt-4">
              Volver
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  const photoUrl = getPrimaryPhotoUrl(animal)
  const placeholder = getAnimalPlaceholder(animal)
  const age = getFormattedAge(animal.birthDate)
  const sexLabel = ANIMAL_SEX_LABELS[animal.sex as AnimalSex]
  const originLabel = ANIMAL_ORIGIN_LABELS[animal.origin as AnimalOrigin]

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => router.back()}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver
        </Button>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => router.push(`/animals/${animal.id}/edit`)}
          >
            <Edit className="mr-2 h-4 w-4" />
            Editar
          </Button>
          <Button variant="ghost" size="sm">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Hero Section */}
      <Card className="mb-6 overflow-hidden">
        <div className="relative aspect-video w-full bg-gradient-to-br from-primary-50 to-primary-100">
          {photoUrl ? (
            <Image
              src={photoUrl}
              alt={animal.identifier}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 896px"
              priority
            />
          ) : (
            <div className="flex h-full items-center justify-center text-6xl font-bold text-primary-700">
              {placeholder}
            </div>
          )}
        </div>
        
        <div className="p-6">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {animal.identifier}
              </h1>
              {animal.name && (
                <p className="mt-1 text-xl text-gray-600">{animal.name}</p>
              )}
            </div>
            <button
              onClick={() => setIsStatusModalOpen(true)}
              className="transition-transform hover:scale-105 active:scale-95"
            >
              <StatusBadge status={animal.status} size="lg" />
            </button>
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <span className="text-lg">🐄</span>
              <span>{sexLabel}</span>
            </div>
            {animal.breed && (
              <>
                <span>•</span>
                <span>{animal.breed}</span>
              </>
            )}
            <span>•</span>
            <span>{age}</span>
          </div>
        </div>
      </Card>

      {/* Location Section */}
      <Card className="mb-6 p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <MapPin className="h-5 w-5 text-primary-500" />
            Ubicación
          </h2>
          <Button variant="ghost" size="sm">
            Mover
          </Button>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex items-center gap-3">
            <span className="text-lg">🏢</span>
            <div>
              <p className="font-medium text-gray-900">Finca Principal</p>
              <p className="text-xs text-gray-500">Finca actual</p>
            </div>
          </div>

          {animal.currentPastureId && (
            <div className="flex items-center gap-3">
              <span className="text-lg">🌾</span>
              <div>
                <p className="font-medium text-gray-900">Vaquera Norte</p>
                <p className="text-xs text-gray-500">Vaquera/Potrero</p>
              </div>
            </div>
          )}

          {animal.currentHerdId && (
            <div className="flex items-center gap-3">
              <span className="text-lg">🏷️</span>
              <div>
                <p className="font-medium text-gray-900">Rebaño Lecheras</p>
                <p className="text-xs text-gray-500">Rebaño asignado</p>
              </div>
            </div>
          )}

          <div className="pt-2 text-xs text-gray-500">
            Actualizado {formatRelativeDate(animal.lastLocationUpdate)}
          </div>
        </div>
      </Card>

      {/* Genealogy Section */}
      {(animal.motherId || animal.fatherId) && (
        <Card className="mb-6 p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
            <span>👨‍👩‍👧</span>
            Genealogía
          </h2>

          <div className="space-y-3 text-sm">
            {animal.motherId && (
              <div className="flex items-center gap-3">
                <span className="text-lg">👩</span>
                <div>
                  <p className="font-medium text-gray-900">Madre</p>
                  <p className="text-xs text-primary-600">Ver perfil →</p>
                </div>
              </div>
            )}

            {animal.fatherId && (
              <div className="flex items-center gap-3">
                <span className="text-lg">👨</span>
                <div>
                  <p className="font-medium text-gray-900">Padre</p>
                  <p className="text-xs text-primary-600">Ver perfil →</p>
                </div>
              </div>
            )}

            <div className="pt-2 text-xs text-gray-500">
              Origen: {originLabel}
            </div>
          </div>
        </Card>
      )}

      {/* Events Section */}
      <Card className="mb-6 p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <span>🗓️</span>
            Eventos Recientes
          </h2>
          <Button variant="ghost" size="sm">
            Ver historial →
          </Button>
        </div>

        <div className="text-center py-8 text-sm text-gray-500">
          No hay eventos registrados aún
        </div>
      </Card>

      {/* Notes Section */}
      {animal.notes && (
        <Card className="mb-6 p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
            <span>📝</span>
            Notas
          </h2>
          <p className="text-sm text-gray-700">{animal.notes}</p>
        </Card>
      )}

      {/* Danger Zone */}
      <Card className="border-red-200 p-6">
        <h2 className="mb-2 text-lg font-semibold text-red-600">
          Zona de Peligro
        </h2>
        <p className="mb-4 text-sm text-gray-600">
          Eliminar este animal es permanente y no se puede deshacer
        </p>
        <Button 
          variant="destructive" 
          size="sm"
          onClick={() => setIsDeleteModalOpen(true)}
        >
          Eliminar Animal
        </Button>
      </Card>

      {/* Modals */}
      <StatusChangeModal
        isOpen={isStatusModalOpen}
        onClose={() => setIsStatusModalOpen(false)}
        animalId={animal.id}
        currentStatus={animal.status}
        animalIdentifier={animal.identifier}
      />
      
      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        animalId={animal.id}
        animalIdentifier={animal.identifier}
        onSuccess={() => router.push('/animals')}
      />
    </div>
  )
}
