'use client'

import { useState, useMemo } from 'react'
import { Search, Check, MapPin, Home, Users, X } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'
import { Badge } from '@/shared/components/ui/badge'
import { ScrollArea } from '@/shared/components/ui/scroll-area'
import { Checkbox } from '@/shared/components/ui/checkbox'
import { cn } from '@/shared/utils/cn'

// Mock Animal type (should match Animal from animals module)
export interface AnimalBasicInfo {
  id: string
  identifier: string
  name?: string
  species?: string
  breed?: string
  sex?: string
  currentFarmId?: string
  currentFarmName?: string
  currentPastureId?: string
  currentPastureName?: string
  currentHerdId?: string
  currentHerdName?: string
}

export interface AnimalMultiSelectorProps {
  selectedIds: string[]
  onSelectionChange: (ids: string[]) => void
  maxSelection?: number
  farmFilter?: string
  pastureFilter?: string
  herdFilter?: string
  onFarmFilterChange?: (farmId: string) => void
  onPastureFilterChange?: (pastureId: string) => void
  onHerdFilterChange?: (herdId: string) => void
  className?: string
}

// Mock data for development
const MOCK_ANIMALS: AnimalBasicInfo[] = [
  {
    id: '1',
    identifier: 'BOV-001',
    name: 'Margarita',
    species: 'Bovino',
    breed: 'Brahman',
    sex: 'Hembra',
    currentFarmId: 'f1',
    currentFarmName: 'La Esperanza',
    currentPastureId: 'p1',
    currentPastureName: 'Potrero Norte',
  },
  {
    id: '2',
    identifier: 'BOV-002',
    name: 'Luna',
    species: 'Bovino',
    breed: 'Holstein',
    sex: 'Hembra',
    currentFarmId: 'f1',
    currentFarmName: 'La Esperanza',
    currentPastureId: 'p1',
    currentPastureName: 'Potrero Norte',
  },
  {
    id: '3',
    identifier: 'BOV-003',
    name: 'Torito',
    species: 'Bovino',
    breed: 'Angus',
    sex: 'Macho',
    currentFarmId: 'f1',
    currentFarmName: 'La Esperanza',
    currentPastureId: 'p2',
    currentPastureName: 'Potrero Sur',
  },
  {
    id: '4',
    identifier: 'BOV-004',
    species: 'Bovino',
    breed: 'Brahman',
    sex: 'Hembra',
    currentFarmId: 'f1',
    currentFarmName: 'La Esperanza',
    currentPastureId: 'p2',
    currentPastureName: 'Potrero Sur',
  },
  {
    id: '5',
    identifier: 'BOV-005',
    name: 'Estrella',
    species: 'Bovino',
    breed: 'Holstein',
    sex: 'Hembra',
    currentFarmId: 'f2',
    currentFarmName: 'El Porvenir',
    currentPastureId: 'p5',
    currentPastureName: 'Potrero A',
  },
  {
    id: '6',
    identifier: 'BOV-006',
    species: 'Bovino',
    breed: 'Angus',
    sex: 'Macho',
    currentFarmId: 'f2',
    currentFarmName: 'El Porvenir',
    currentPastureId: 'p5',
    currentPastureName: 'Potrero A',
  },
  {
    id: '7',
    identifier: 'BOV-007',
    name: 'Princesa',
    species: 'Bovino',
    breed: 'Brahman',
    sex: 'Hembra',
    currentFarmId: 'f1',
    currentFarmName: 'La Esperanza',
    currentHerdId: 'h1',
    currentHerdName: 'Hato Cría Principal',
  },
  {
    id: '8',
    identifier: 'BOV-008',
    species: 'Bovino',
    breed: 'Holstein',
    sex: 'Hembra',
    currentFarmId: 'f1',
    currentFarmName: 'La Esperanza',
    currentHerdId: 'h1',
    currentHerdName: 'Hato Cría Principal',
  },
]

export function AnimalMultiSelector({
  selectedIds,
  onSelectionChange,
  maxSelection = 500,
  farmFilter,
  pastureFilter,
  herdFilter,
  className,
}: AnimalMultiSelectorProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [animals] = useState<AnimalBasicInfo[]>(MOCK_ANIMALS)

  // Filter animals based on search and location filters
  const filteredAnimals = useMemo(() => {
    let filtered = animals

    // Apply location filters
    if (farmFilter) {
      filtered = filtered.filter((a) => a.currentFarmId === farmFilter)
    }
    if (pastureFilter) {
      filtered = filtered.filter((a) => a.currentPastureId === pastureFilter)
    }
    if (herdFilter) {
      filtered = filtered.filter((a) => a.currentHerdId === herdFilter)
    }

    // Apply search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (a) =>
          a.identifier.toLowerCase().includes(query) ||
          a.name?.toLowerCase().includes(query) ||
          a.breed?.toLowerCase().includes(query)
      )
    }

    return filtered
  }, [animals, farmFilter, pastureFilter, herdFilter, searchQuery])

  // Group by location
  const groupedAnimals = useMemo(() => {
    const groups = new Map<string, AnimalBasicInfo[]>()

    filteredAnimals.forEach((animal) => {
      let locationKey = ''

      if (animal.currentPastureId) {
        locationKey = `pasture-${animal.currentPastureId}`
      } else if (animal.currentHerdId) {
        locationKey = `herd-${animal.currentHerdId}`
      } else if (animal.currentFarmId) {
        locationKey = `farm-${animal.currentFarmId}`
      } else {
        locationKey = 'no-location'
      }

      if (!groups.has(locationKey)) {
        groups.set(locationKey, [])
      }
      groups.get(locationKey)!.push(animal)
    })

    return Array.from(groups.entries()).map(([key, animals]) => ({
      key,
      label: animals[0]?.currentFarmName || 'Sin ubicación',
      location:
        animals[0]?.currentPastureName ||
        animals[0]?.currentHerdName ||
        'Finca',
      animals,
    }))
  }, [filteredAnimals])

  const isSelected = (id: string) => selectedIds.includes(id)

  const toggleAnimal = (id: string) => {
    if (isSelected(id)) {
      onSelectionChange(selectedIds.filter((sid) => sid !== id))
    } else {
      if (selectedIds.length >= maxSelection) {
        return // Max reached
      }
      onSelectionChange([...selectedIds, id])
    }
  }

  const selectAll = () => {
    const allIds = filteredAnimals.map((a) => a.id)
    const idsToAdd = allIds.slice(0, maxSelection)
    onSelectionChange(idsToAdd)
  }

  const deselectAll = () => {
    onSelectionChange([])
  }

  const selectedCount = selectedIds.length
  const canSelectMore = selectedCount < maxSelection

  return (
    <div className={cn('space-y-4', className)}>
      {/* Header */}
      <div className="space-y-3">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por identificador, nombre o raza..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Selection Summary */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-sm">
              {selectedCount} seleccionado{selectedCount !== 1 ? 's' : ''}
            </Badge>
            {selectedCount > 0 && (
              <Badge variant="outline" className="text-xs text-muted-foreground">
                Máx: {maxSelection}
              </Badge>
            )}
          </div>

          {/* Bulk Actions */}
          <div className="flex items-center gap-2">
            {filteredAnimals.length > 0 && canSelectMore && (
              <Button
                variant="ghost"
                size="sm"
                onClick={selectAll}
                disabled={selectedCount === filteredAnimals.length}
              >
                <Check className="mr-1 h-3 w-3" />
                Seleccionar todos
              </Button>
            )}
            {selectedCount > 0 && (
              <Button variant="ghost" size="sm" onClick={deselectAll}>
                <X className="mr-1 h-3 w-3" />
                Limpiar
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Animals List */}
      <ScrollArea className="h-[400px] rounded-md border">
        <div className="p-4 space-y-6">
          {groupedAnimals.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="rounded-full bg-muted p-3 mb-3">
                <Search className="h-6 w-6 text-muted-foreground" />
              </div>
              <p className="text-sm font-medium text-muted-foreground">
                No se encontraron animales
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Intenta ajustar los filtros o búsqueda
              </p>
            </div>
          ) : (
            groupedAnimals.map((group) => (
              <div key={group.key} className="space-y-3">
                {/* Location Header */}
                <div className="flex items-center gap-2 text-sm font-medium">
                  {group.animals[0]?.currentPastureId ? (
                    <MapPin className="h-4 w-4 text-green-600" />
                  ) : group.animals[0]?.currentHerdId ? (
                    <Users className="h-4 w-4 text-blue-600" />
                  ) : (
                    <Home className="h-4 w-4 text-orange-600" />
                  )}
                  <span>{group.label}</span>
                  <span className="text-muted-foreground">•</span>
                  <span className="text-muted-foreground">{group.location}</span>
                  <Badge variant="secondary" className="ml-auto">
                    {group.animals.length}
                  </Badge>
                </div>

                {/* Animals in Group */}
                <div className="space-y-2">
                  {group.animals.map((animal) => {
                    const selected = isSelected(animal.id)
                    const disabled = !selected && !canSelectMore

                    return (
                      <div
                        key={animal.id}
                        onClick={() => !disabled && toggleAnimal(animal.id)}
                        className={cn(
                          'flex items-center gap-3 rounded-lg border p-3 transition-colors cursor-pointer',
                          selected
                            ? 'bg-primary/5 border-primary'
                            : 'hover:bg-muted/50',
                          disabled && 'opacity-50 cursor-not-allowed'
                        )}
                      >
                        <Checkbox
                          checked={selected}
                          disabled={disabled}
                          onCheckedChange={() => !disabled && toggleAnimal(animal.id)}
                          className="pointer-events-none"
                        />

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-sm font-medium">
                              {animal.identifier}
                            </span>
                            {animal.name && (
                              <>
                                <span className="text-muted-foreground">•</span>
                                <span className="text-sm">{animal.name}</span>
                              </>
                            )}
                          </div>
                          <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                            {animal.breed && <span>{animal.breed}</span>}
                            {animal.sex && (
                              <>
                                <span>•</span>
                                <span>{animal.sex}</span>
                              </>
                            )}
                          </div>
                        </div>

                        {selected && (
                          <div className="rounded-full bg-primary p-1">
                            <Check className="h-3 w-3 text-primary-foreground" />
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </ScrollArea>

      {/* Footer Summary */}
      {selectedCount > 0 && (
        <div className="rounded-lg bg-muted p-3 text-sm">
          <p className="text-muted-foreground">
            Has seleccionado <strong className="text-foreground">{selectedCount}</strong>{' '}
            {selectedCount === 1 ? 'animal' : 'animales'} para mover.
          </p>
        </div>
      )}
    </div>
  )
}
