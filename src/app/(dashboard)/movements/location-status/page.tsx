'use client'

/**
 * Location Status Page
 * 
 * Vista del estado de ocupación de potreros y hatos
 */

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { usePastures } from '@/features/movements/hooks/use-pastures'
import { useHerds } from '@/features/movements/hooks/use-herds'
import { CapacityBadge } from '@/features/movements/components/capacity-badge'
import { PastureStatus } from '@/features/movements/types'
import {
  calculateCapacityLevel,
  formatMovementDate,
} from '@/features/movements/utils/movement-helpers'
import {
  MapPin,
  Users,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  ArrowLeft,
  Calendar,
} from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import { Badge } from '@/shared/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select'
import { Progress } from '@/shared/components/ui/progress'
import { cn } from '@/shared/utils/cn'

// Mock farms data
const MOCK_FARMS = [
  { id: 'f1', name: 'La Esperanza' },
  { id: 'f2', name: 'El Porvenir' },
  { id: 'f3', name: 'Santa Rosa' },
]

export default function LocationStatusPage() {
  const router = useRouter()
  const [selectedFarmId, setSelectedFarmId] = useState<string>('f1')

  // Fetch pastures and herds
  const { data: allPastures = [] } = usePastures()
  const { data: allHerds = [] } = useHerds()

  // Filter by selected farm
  const farmPastures = allPastures.filter((p) => p.farmId === selectedFarmId)
  const farmHerds = allHerds.filter((h) => h.farmId === selectedFarmId)

  // Calculate farm statistics
  const farmStats = useMemo(() => {
    const totalPastures = farmPastures.length
    const activePastures = farmPastures.filter(
      (p) => p.status === PastureStatus.AVAILABLE
    ).length
    const restingPastures = farmPastures.filter(
      (p) => p.status === PastureStatus.RESTING
    ).length

    const totalCapacity = farmPastures.reduce((sum, p) => sum + p.capacity, 0)
    const currentLoad = farmPastures.reduce((sum, p) => sum + p.currentLoad, 0)
    const utilizationPercent =
      totalCapacity > 0 ? Math.round((currentLoad / totalCapacity) * 100) : 0

    const overcapacityPastures = farmPastures.filter(
      (p) =>
        calculateCapacityLevel(p.currentLoad, p.capacity) === 'critical' ||
        calculateCapacityLevel(p.currentLoad, p.capacity) === 'full'
    ).length

    return {
      totalPastures,
      activePastures,
      restingPastures,
      totalCapacity,
      currentLoad,
      utilizationPercent,
      overcapacityPastures,
      totalHerds: farmHerds.length,
      totalHerdAnimals: farmHerds.reduce((sum, h) => sum + h.animalCount, 0),
    }
  }, [farmPastures, farmHerds])

  // Sort pastures: overcapacity first, then by status
  const sortedPastures = useMemo(() => {
    return [...farmPastures].sort((a, b) => {
      const aLevel = calculateCapacityLevel(a.currentLoad, a.capacity)
      const bLevel = calculateCapacityLevel(b.currentLoad, b.capacity)

      const levelOrder = { full: 0, critical: 1, warning: 2, ok: 3 }
      const aOrder = levelOrder[aLevel as keyof typeof levelOrder]
      const bOrder = levelOrder[bLevel as keyof typeof levelOrder]

      if (aOrder !== bOrder) return aOrder - bOrder

      // Secondary sort by status
      if (a.status !== b.status) {
        if (a.status === PastureStatus.AVAILABLE) return -1
        if (b.status === PastureStatus.AVAILABLE) return 1
      }

      return a.name.localeCompare(b.name)
    })
  }, [farmPastures])

  const selectedFarm = MOCK_FARMS.find((f) => f.id === selectedFarmId)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Volver</span>
            </button>
            <h1 className="text-lg font-semibold text-gray-900">
              Estado de Ubicaciones
            </h1>
            <div className="w-20" /> {/* Spacer */}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Farm Selector */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            🏡 Selecciona una finca
          </label>
          <Select value={selectedFarmId} onValueChange={setSelectedFarmId}>
            <SelectTrigger className="w-full max-w-md">
              <SelectValue placeholder="Selecciona una finca" />
            </SelectTrigger>
            <SelectContent>
              {MOCK_FARMS.map((farm) => (
                <SelectItem key={farm.id} value={farm.id}>
                  {farm.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Farm Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Total Pastures */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <MapPin className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">Potreros</p>
                <p className="text-2xl font-bold text-gray-900">
                  {farmStats.totalPastures}
                </p>
              </div>
            </div>
          </div>

          {/* Utilization */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">Utilización</p>
                <p className="text-2xl font-bold text-gray-900">
                  {farmStats.utilizationPercent}%
                </p>
              </div>
            </div>
          </div>

          {/* Animals in Pastures */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Users className="w-5 h-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">Animales</p>
                <p className="text-2xl font-bold text-gray-900">
                  {farmStats.currentLoad}
                </p>
              </div>
            </div>
          </div>

          {/* Alerts */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  'p-2 rounded-lg',
                  farmStats.overcapacityPastures > 0
                    ? 'bg-red-100'
                    : 'bg-green-100'
                )}
              >
                {farmStats.overcapacityPastures > 0 ? (
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                ) : (
                  <CheckCircle className="w-5 h-5 text-green-600" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">Alertas</p>
                <p className="text-2xl font-bold text-gray-900">
                  {farmStats.overcapacityPastures}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Pastures List */}
        <div className="bg-white rounded-xl border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  🌾 Potreros de {selectedFarm?.name}
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  {farmStats.activePastures} activos •{' '}
                  {farmStats.restingPastures} en descanso
                </p>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link href="/movements/new">
                  Mover Animales
                </Link>
              </Button>
            </div>
          </div>

          <div className="divide-y divide-gray-200">
            {sortedPastures.length === 0 ? (
              <div className="p-12 text-center">
                <div className="inline-block p-3 bg-gray-100 rounded-full mb-3">
                  <MapPin className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-gray-600 font-medium">
                  No hay potreros registrados
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Crea potreros para gestionar la ubicación de tus animales
                </p>
              </div>
            ) : (
              sortedPastures.map((pasture) => {
                const capacityLevel = calculateCapacityLevel(
                  pasture.currentLoad,
                  pasture.capacity
                )
                const utilizationPercent = Math.round(
                  (pasture.currentLoad / pasture.capacity) * 100
                )

                return (
                  <div
                    key={pasture.id}
                    className="p-6 hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-start gap-4">
                      {/* Icon */}
                      <div
                        className={cn(
                          'p-2 rounded-lg mt-1',
                          pasture.status === PastureStatus.AVAILABLE &&
                            'bg-green-100',
                          pasture.status === PastureStatus.RESTING &&
                            'bg-amber-100',
                          pasture.status === PastureStatus.MAINTENANCE &&
                            'bg-gray-100'
                        )}
                      >
                        <MapPin
                          className={cn(
                            'w-5 h-5',
                            pasture.status === PastureStatus.AVAILABLE &&
                              'text-green-600',
                            pasture.status === PastureStatus.RESTING &&
                              'text-amber-600',
                            pasture.status === PastureStatus.MAINTENANCE &&
                              'text-gray-600'
                          )}
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        {/* Name & Status */}
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-gray-900">
                            {pasture.name}
                          </h3>
                          {pasture.code && (
                            <span className="text-sm text-gray-500 font-mono">
                              {pasture.code}
                            </span>
                          )}
                          {pasture.status === PastureStatus.RESTING && (
                            <Badge variant="secondary" className="text-xs">
                              En descanso
                            </Badge>
                          )}
                          {pasture.status === PastureStatus.MAINTENANCE && (
                            <Badge variant="secondary" className="text-xs">
                              Mantenimiento
                            </Badge>
                          )}
                        </div>

                        {/* Capacity */}
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">
                              Ocupación
                            </span>
                            <CapacityBadge
                              currentLoad={pasture.currentLoad}
                              capacity={pasture.capacity}
                              size="sm"
                            />
                          </div>
                          <Progress
                            value={utilizationPercent}
                            className={cn(
                              'h-2',
                              capacityLevel === 'ok' && '[&>div]:bg-green-500',
                              capacityLevel === 'warning' &&
                                '[&>div]:bg-amber-500',
                              (capacityLevel === 'critical' ||
                                capacityLevel === 'full') &&
                                '[&>div]:bg-red-500'
                            )}
                          />
                        </div>

                        {/* Additional Info */}
                        <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
                          {pasture.area && (
                            <span>📐 {pasture.area} ha</span>
                          )}
                          {pasture.lastRotationDate && (
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              Última rotación:{' '}
                              {formatMovementDate(pasture.lastRotationDate)}
                            </span>
                          )}
                          {pasture.restingSince && (
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              En descanso desde:{' '}
                              {formatMovementDate(pasture.restingSince)}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>

        {/* Herds Section */}
        {farmHerds.length > 0 && (
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-900">
                🐮 Hatos de {selectedFarm?.name}
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                {farmStats.totalHerds} hatos •{' '}
                {farmStats.totalHerdAnimals} animales
              </p>
            </div>

            <div className="divide-y divide-gray-200">
              {farmHerds.map((herd) => (
                <div
                  key={herd.id}
                  className="p-6 hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Users className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="font-semibold text-gray-900">
                          {herd.name}
                        </h3>
                        {herd.code && (
                          <span className="text-sm text-gray-500 font-mono">
                            {herd.code}
                          </span>
                        )}
                        <Badge variant="outline" className="text-xs">
                          {herd.purpose}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                        <span>🐄 {herd.animalCount} animales</span>
                        {herd.averageAge && (
                          <span>📅 ~{herd.averageAge} meses</span>
                        )}
                        {herd.averageWeight && (
                          <span>⚖️ ~{herd.averageWeight} kg</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
