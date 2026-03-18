/**
 * Farms & Locations Page
 * 
 * Gestión de fincas y ubicaciones
 */

'use client'

import Link from 'next/link'
import { Plus, MapPin, Home, Maximize2, Users, Edit, MoreVertical } from 'lucide-react'
import { Card } from '@/shared/components/ui/card'
import { Button } from '@/shared/components/ui/button'
import { Badge } from '@/shared/components/ui/badge'

export default function FarmsPage() {
  // Mock data - TODO: Replace with real farms data
  const mainFarm = {
    id: 'farm-1',
    name: 'Finca Demo',
    location: 'Valle del Cauca, Colombia',
    totalArea: 50,
    totalLocations: 8,
    totalAnimals: 125,
    status: 'active'
  }

  const locations = [
    {
      id: 'loc-1',
      name: 'Potrero Principal',
      type: 'Potrero',
      area: 15,
      capacity: 40,
      currentAnimals: 35,
      status: 'active'
    },
    {
      id: 'loc-2',
      name: 'Corral de Ordeño',
      type: 'Corral',
      area: 2,
      capacity: 20,
      currentAnimals: 18,
      status: 'active'
    },
    {
      id: 'loc-3',
      name: 'Potrero Norte',
      type: 'Potrero',
      area: 12,
      capacity: 35,
      currentAnimals: 32,
      status: 'active'
    },
    {
      id: 'loc-4',
      name: 'Establo de Terneros',
      type: 'Establo',
      area: 3,
      capacity: 15,
      currentAnimals: 12,
      status: 'active'
    },
    {
      id: 'loc-5',
      name: 'Potrero Sur',
      type: 'Potrero',
      area: 10,
      capacity: 30,
      currentAnimals: 28,
      status: 'active'
    },
    {
      id: 'loc-6',
      name: 'Zona de Cuarentena',
      type: 'Corral',
      area: 1.5,
      capacity: 5,
      currentAnimals: 0,
      status: 'active'
    },
  ]

  const getUtilizationPercentage = (current: number, capacity: number) => {
    return Math.round((current / capacity) * 100)
  }

  const getUtilizationColor = (percentage: number) => {
    if (percentage >= 90) return 'text-red-600 bg-red-50 border-red-200'
    if (percentage >= 70) return 'text-yellow-600 bg-yellow-50 border-yellow-200'
    return 'text-green-600 bg-green-50 border-green-200'
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Fincas y Ubicaciones</h1>
          <p className="mt-1 text-sm text-gray-600">
            Gestiona tus propiedades y ubicaciones
          </p>
        </div>
        <Button className="bg-violet-600 hover:bg-violet-700">
          <Plus className="mr-2 h-4 w-4" />
          Nueva Ubicación
        </Button>
      </div>

      {/* Main Farm Card */}
      <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl border border-violet-200 p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white rounded-xl shadow-sm">
              <Home className="w-8 h-8 text-violet-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{mainFarm.name}</h2>
              <p className="text-sm text-gray-600 mt-1 flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {mainFarm.location}
              </p>
              <div className="flex items-center gap-4 mt-4">
                <div>
                  <p className="text-xs text-gray-500">Área Total</p>
                  <p className="text-lg font-bold text-gray-900">{mainFarm.totalArea} Ha</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Ubicaciones</p>
                  <p className="text-lg font-bold text-gray-900">{mainFarm.totalLocations}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Animales</p>
                  <p className="text-lg font-bold text-gray-900">{mainFarm.totalAnimals}</p>
                </div>
              </div>
            </div>
          </div>
          <Button variant="outline" size="sm">
            <Edit className="w-4 h-4 mr-2" />
            Editar
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Ubicaciones</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">{locations.length}</p>
            </div>
            <div className="p-3 bg-violet-50 rounded-lg">
              <MapPin className="w-6 h-6 text-violet-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Área Total</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">
                {locations.reduce((sum, loc) => sum + loc.area, 0)} Ha
              </p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <Maximize2 className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Capacidad Total</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">
                {locations.reduce((sum, loc) => sum + loc.capacity, 0)}
              </p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Ocupación</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">
                {Math.round(
                  (locations.reduce((sum, loc) => sum + loc.currentAnimals, 0) /
                    locations.reduce((sum, loc) => sum + loc.capacity, 0)) *
                    100
                )}%
              </p>
            </div>
            <div className="p-3 bg-yellow-50 rounded-lg">
              <Home className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Locations List */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-gray-900">Ubicaciones</h2>
          <Link
            href="/movements/location-status"
            className="text-sm text-violet-600 hover:text-violet-700 font-medium"
          >
            Ver distribución completa →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {locations.map((location) => {
            const utilization = getUtilizationPercentage(location.currentAnimals, location.capacity)
            const colorClass = getUtilizationColor(utilization)

            return (
              <div
                key={location.id}
                className="border border-gray-200 rounded-lg p-4 hover:border-violet-300 hover:shadow-md transition-all cursor-pointer"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900">{location.name}</h3>
                    <p className="text-xs text-gray-500 mt-1">{location.type}</p>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Área:</span>
                    <span className="font-medium text-gray-900">{location.area} Ha</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Capacidad:</span>
                    <span className="font-medium text-gray-900">{location.capacity} animales</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Actuales:</span>
                    <span className="font-medium text-gray-900">{location.currentAnimals} animales</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">Ocupación</span>
                    <Badge className={`${colorClass} border text-xs`}>
                      {utilization}%
                    </Badge>
                  </div>
                  <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        utilization >= 90
                          ? 'bg-red-500'
                          : utilization >= 70
                          ? 'bg-yellow-500'
                          : 'bg-green-500'
                      }`}
                      style={{ width: `${utilization}%` }}
                    />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {locations.length === 0 && (
          <div className="text-center py-12">
            <MapPin className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No hay ubicaciones registradas
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Comienza agregando tu primera ubicación
            </p>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Agregar Ubicación
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
