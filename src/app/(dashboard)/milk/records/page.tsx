/**
 * Milk Records History Page
 * 
 * Lista completa de registros con filtros
 */

'use client'

import { useState } from 'react'
import { useMilkRecords } from '@/features/milk/hooks'
import { MilkRecordCard } from '@/features/milk/components'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select'
import { Input } from '@/shared/components/ui/input'
import { Button } from '@/shared/components/ui/button'
import { Skeleton } from '@/shared/components/ui/skeleton'
import type { MilkingSession, MilkQuality } from '@/features/milk/types'
import { MILKING_SESSION_LABELS, MILK_QUALITY_LABELS } from '@/features/milk/types'

export default function MilkRecordsPage() {
  const [animalId, setAnimalId] = useState<string>('')
  const [session, setSession] = useState<MilkingSession | ''>('')
  const [quality, setQuality] = useState<MilkQuality | ''>('')
  const [startDate, setStartDate] = useState<string>('')
  const [endDate, setEndDate] = useState<string>('')

  const filters = {
    animalId: animalId || undefined,
    milkingSession: session || undefined,
    quality: quality || undefined,
    startDate: startDate || undefined,
    endDate: endDate || undefined,
  }

  const { data: records, isLoading } = useMilkRecords(filters)

  const handleClearFilters = () => {
    setAnimalId('')
    setSession('')
    setQuality('')
    setStartDate('')
    setEndDate('')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFFBF5] to-white">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl">📋</span>
            <h1 className="text-3xl font-bold text-gray-900">Historial de Registros</h1>
          </div>
          <p className="text-gray-600">
            Consulta y gestiona todos los registros de ordeño
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Filtros</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {/* Animal ID */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                ID Animal
              </label>
              <Input
                placeholder="Ej: V-001"
                value={animalId}
                onChange={(e) => setAnimalId(e.target.value)}
                className="rounded-xl"
              />
            </div>

            {/* Session */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Sesión
              </label>
              <Select value={session} onValueChange={(value) => setSession(value as MilkingSession)}>
                <SelectTrigger className="rounded-xl">
                  <SelectValue placeholder="Todas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Todas</SelectItem>
                  {Object.entries(MILKING_SESSION_LABELS).map(([key, label]) => (
                    <SelectItem key={key} value={key}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Quality */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Calidad
              </label>
              <Select value={quality} onValueChange={(value) => setQuality(value as MilkQuality)}>
                <SelectTrigger className="rounded-xl">
                  <SelectValue placeholder="Todas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Todas</SelectItem>
                  {Object.entries(MILK_QUALITY_LABELS).map(([key, label]) => (
                    <SelectItem key={key} value={key}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Start Date */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Desde
              </label>
              <Input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="rounded-xl"
              />
            </div>

            {/* End Date */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Hasta
              </label>
              <Input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="rounded-xl"
              />
            </div>
          </div>

          {/* Clear Filters Button */}
          <div className="mt-4">
            <Button
              variant="outline"
              onClick={handleClearFilters}
              className="rounded-xl"
            >
              Limpiar filtros
            </Button>
          </div>
        </div>

        {/* Results */}
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-gray-600">
            {records?.length || 0} registros encontrados
          </p>
        </div>

        {/* Records List */}
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-32 rounded-xl" />
            <Skeleton className="h-32 rounded-xl" />
            <Skeleton className="h-32 rounded-xl" />
          </div>
        ) : records && records.length > 0 ? (
          <div className="space-y-4">
            {records.map((record) => (
              <MilkRecordCard
                key={record.id}
                record={record}
                animalName={`Animal ${record.animalId.slice(-4)}`}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-gray-200 bg-white p-12 text-center">
            <span className="mb-4 block text-4xl">📝</span>
            <p className="text-gray-600">
              No se encontraron registros con los filtros aplicados
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
