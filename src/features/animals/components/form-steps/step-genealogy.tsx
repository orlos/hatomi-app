/**
 * Step 4: Genealogy
 * 
 * Mother and father selection (optional)
 */

'use client'

import { useState } from 'react'
import { Button } from '@/shared/components/ui/button'
import { Search, X } from 'lucide-react'
import type { AnimalFormData } from '../../types'

interface StepGenealogyProps {
  data: AnimalFormData
  onChange: (data: AnimalFormData) => void
  onNext: () => void
  onBack: () => void
}

// Mock animals for parent selection
const MOCK_FEMALES = [
  { id: '1', identifier: 'COW-001', name: 'Margarita' },
  { id: '2', identifier: 'COW-002', name: 'Luna' },
  { id: '3', identifier: 'COW-003', name: 'Rosa' },
]

const MOCK_MALES = [
  { id: '4', identifier: 'BULL-001', name: 'Toro Negro' },
  { id: '5', identifier: 'BULL-002', name: 'Campeón' },
  { id: '6', identifier: 'BULL-003', name: null },
]

export function StepGenealogy({
  data,
  onChange,
  onNext,
  onBack,
}: StepGenealogyProps) {
  const [motherSearch, setMotherSearch] = useState('')
  const [fatherSearch, setFatherSearch] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newErrors: Record<string, string> = {}

    // Validate that mother and father are not the same
    if (data.motherId && data.fatherId && data.motherId === data.fatherId) {
      newErrors.both = 'La madre y el padre no pueden ser el mismo animal'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      onNext()
    }
  }

  const selectedMother = MOCK_FEMALES.find((f) => f.id === data.motherId)
  const selectedFather = MOCK_MALES.find((m) => m.id === data.fatherId)

  const filteredFemales = MOCK_FEMALES.filter(
    (f) =>
      f.identifier.toLowerCase().includes(motherSearch.toLowerCase()) ||
      f.name?.toLowerCase().includes(motherSearch.toLowerCase())
  )

  const filteredMales = MOCK_MALES.filter(
    (m) =>
      m.identifier.toLowerCase().includes(fatherSearch.toLowerCase()) ||
      m.name?.toLowerCase().includes(fatherSearch.toLowerCase())
  )

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Genealogía</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Información de los padres (opcional)
        </p>
      </div>

      {/* Error message */}
      {errors.both && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-800">
          {errors.both}
        </div>
      )}

      {/* Mother */}
      <div>
        <label className="mb-3 block text-sm font-medium">
          Madre (opcional)
        </label>

        {selectedMother ? (
          <div className="flex items-center justify-between rounded-lg border-2 border-primary-500 bg-primary-50 p-4">
            <div>
              <p className="font-semibold text-primary-700">
                🐄 {selectedMother.identifier}
              </p>
              {selectedMother.name && (
                <p className="text-sm text-primary-600">{selectedMother.name}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => onChange({ ...data, motherId: undefined })}
              className="rounded-full p-2 hover:bg-primary-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Buscar hembra..."
                value={motherSearch}
                onChange={(e) => setMotherSearch(e.target.value)}
                className="h-10 w-full rounded-lg border border-input bg-background pl-9 pr-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>

            {motherSearch && (
              <div className="max-h-48 space-y-1 overflow-y-auto rounded-lg border border-gray-200 bg-white p-2">
                {filteredFemales.length === 0 ? (
                  <p className="p-4 text-center text-sm text-muted-foreground">
                    No se encontraron hembras
                  </p>
                ) : (
                  filteredFemales.map((female) => (
                    <button
                      key={female.id}
                      type="button"
                      onClick={() => {
                        onChange({ ...data, motherId: female.id })
                        setMotherSearch('')
                      }}
                      className="w-full rounded-md p-3 text-left hover:bg-gray-50"
                    >
                      <p className="font-medium">🐄 {female.identifier}</p>
                      {female.name && (
                        <p className="text-sm text-muted-foreground">
                          {female.name}
                        </p>
                      )}
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Father */}
      <div>
        <label className="mb-3 block text-sm font-medium">
          Padre (opcional)
        </label>

        {selectedFather ? (
          <div className="flex items-center justify-between rounded-lg border-2 border-primary-500 bg-primary-50 p-4">
            <div>
              <p className="font-semibold text-primary-700">
                🐃 {selectedFather.identifier}
              </p>
              {selectedFather.name && (
                <p className="text-sm text-primary-600">{selectedFather.name}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => onChange({ ...data, fatherId: undefined })}
              className="rounded-full p-2 hover:bg-primary-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Buscar macho..."
                value={fatherSearch}
                onChange={(e) => setFatherSearch(e.target.value)}
                className="h-10 w-full rounded-lg border border-input bg-background pl-9 pr-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>

            {fatherSearch && (
              <div className="max-h-48 space-y-1 overflow-y-auto rounded-lg border border-gray-200 bg-white p-2">
                {filteredMales.length === 0 ? (
                  <p className="p-4 text-center text-sm text-muted-foreground">
                    No se encontraron machos
                  </p>
                ) : (
                  filteredMales.map((male) => (
                    <button
                      key={male.id}
                      type="button"
                      onClick={() => {
                        onChange({ ...data, fatherId: male.id })
                        setFatherSearch('')
                      }}
                      className="w-full rounded-md p-3 text-left hover:bg-gray-50"
                    >
                      <p className="font-medium">🐃 {male.identifier}</p>
                      {male.name && (
                        <p className="text-sm text-muted-foreground">
                          {male.name}
                        </p>
                      )}
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="rounded-lg bg-blue-50 p-4">
        <p className="text-sm text-blue-800">
          💡 La información de genealogía es completamente opcional. Puedes
          completarla más adelante.
        </p>
      </div>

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
