/**
 * Animals List Page
 * 
 * Main page for viewing and managing animals
 */

'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Button } from '@/shared/components/ui/button'
import { Card } from '@/shared/components/ui/card'
import { Plus, Filter } from 'lucide-react'
import { useAnimals } from '@/features/animals/hooks/use-animals'
import { AnimalCard } from '@/features/animals/components/animal-card'
import { AnimalSearch } from '@/features/animals/components/animal-search'
import { EmptyState } from '@/features/animals/components/empty-state'
import { LoadingState } from '@/features/animals/components/loading-state'
import { FilterModal } from '@/features/animals/components/filter-modal'
import type { AnimalFilters } from '@/features/animals/types'

// Mock pastures map - replace with real data later
const PASTURES_MAP: Record<string, string> = {
  'pasture-001': 'Potrero Norte',
  'pasture-002': 'Potrero Sur',
  'pasture-003': 'Lote 1',
  'pasture-004': 'Lote 2',
}

export default function AnimalsPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState<AnimalFilters>({})
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false)

  // Leer el parámetro de búsqueda de la URL al cargar
  useEffect(() => {
    const urlSearch = searchParams.get('search')
    if (urlSearch) {
      setSearchTerm(urlSearch)
    }
  }, [searchParams])

  // Fetch animals with filters
  const { data, isLoading, error } = useAnimals({
    filters: {
      ...filters,
      search: searchTerm,
    },
  })

  const animals = data?.items || []
  const hasFilters = searchTerm || Object.keys(filters).length > 0
  const activeFilterCount = Object.keys(filters).filter(
    (key) => filters[key as keyof AnimalFilters] !== undefined
  ).length

  const handleAnimalClick = (id: string) => {
    router.push(`/animals/${id}`)
  }

  const handleNewAnimal = () => {
    router.push('/animals/new')
  }

  const handleApplyFilters = (newFilters: AnimalFilters) => {
    setFilters(newFilters)
  }

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Animales</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Gestiona tu inventario ganadero
          </p>
        </div>
        <Button size="lg" onClick={handleNewAnimal}>
          <Plus className="mr-2 h-4 w-4" />
          Nuevo Animal
        </Button>
      </div>

      {/* Search and Filters */}
      <Card className="mb-6 p-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="flex-1">
            <AnimalSearch 
              value={searchTerm} 
              onChange={setSearchTerm}
            />
          </div>
          <Button 
            variant="outline" 
            size="default"
            onClick={() => setIsFilterModalOpen(true)}
            className="relative"
          >
            <Filter className="mr-2 h-4 w-4" />
            Filtros
            {activeFilterCount > 0 && (
              <span className="ml-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary-500 text-xs text-white">
                {activeFilterCount}
              </span>
            )}
          </Button>
        </div>
      </Card>

      {/* Content */}
      {isLoading ? (
        <LoadingState />
      ) : error ? (
        <Card className="p-12">
          <div className="text-center">
            <p className="text-sm text-red-600">
              Error al cargar animales. Por favor intenta nuevamente.
            </p>
          </div>
        </Card>
      ) : animals.length === 0 ? (
        <EmptyState
          title={hasFilters ? 'No se encontraron animales' : 'No hay animales registrados'}
          description={
            hasFilters
              ? 'Intenta ajustar los filtros de búsqueda'
              : 'Comienza registrando tu primer animal'
          }
          actionLabel={hasFilters ? undefined : 'Registrar Animal'}
          onAction={hasFilters ? undefined : handleNewAnimal}
        />
      ) : (
        <div className="space-y-3">
          {animals.map((animal) => (
            <AnimalCard
              key={animal.id}
              animal={animal}
              onClick={() => handleAnimalClick(animal.id)}
              showFarm
              pastureName={
                animal.currentPastureId
                  ? PASTURES_MAP[animal.currentPastureId]
                  : undefined
              }
            />
          ))}
        </div>
      )}

      {/* Floating Action Button (Mobile) */}
      <button
        onClick={handleNewAnimal}
        className="fixed bottom-20 right-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-500 text-white shadow-lg transition-all hover:bg-primary-600 active:scale-95 md:hidden"
      >
        <Plus className="h-6 w-6" />
      </button>

      {/* Filter Modal */}
      <FilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        filters={filters}
        onApply={handleApplyFilters}
      />
    </div>
  )
}
