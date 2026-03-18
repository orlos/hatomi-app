/**
 * Events Page
 * 
 * Vista consolidada de todos los eventos del sistema
 */

'use client'

import Link from 'next/link'
import { Plus, Calendar, Activity, Heart, Syringe, AlertCircle } from 'lucide-react'
import { Card } from '@/shared/components/ui/card'
import { Button } from '@/shared/components/ui/button'
import { Badge } from '@/shared/components/ui/badge'

export default function EventsPage() {
  // Mock data - TODO: Replace with real events from different modules
  const recentEvents = [
    {
      id: '1',
      type: 'health',
      title: 'Vacunación antiaftosa',
      animal: 'Margarita (V-001)',
      date: '2024-03-14',
      time: '10:30',
      status: 'completed',
      icon: '💉',
      color: 'blue'
    },
    {
      id: '2',
      type: 'reproduction',
      title: 'Servicio de inseminación',
      animal: 'Luna (V-002)',
      date: '2024-03-13',
      time: '08:00',
      status: 'completed',
      icon: '🐮',
      color: 'pink'
    },
    {
      id: '3',
      type: 'health',
      title: 'Control de parásitos',
      animal: 'Rosa (V-003)',
      date: '2024-03-12',
      time: '14:15',
      status: 'completed',
      icon: '💊',
      color: 'green'
    },
  ]

  const eventCategories = [
    {
      id: 'health',
      name: 'Salud',
      icon: Activity,
      count: 45,
      color: 'blue',
      link: '/health'
    },
    {
      id: 'reproduction',
      name: 'Reproducción',
      icon: Heart,
      count: 28,
      color: 'pink',
      link: '/reproduction'
    },
    {
      id: 'movements',
      name: 'Movimientos',
      icon: Calendar,
      count: 34,
      color: 'purple',
      link: '/movements'
    },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Eventos</h1>
          <p className="mt-1 text-sm text-gray-600">
            Historial consolidado de eventos del sistema
          </p>
        </div>
        <Link
          href="/health/events/new"
          className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-violet-600 hover:bg-violet-700 rounded-lg transition"
        >
          <Plus className="mr-2 h-4 w-4" />
          Nuevo Evento
        </Link>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {eventCategories.map((category) => (
          <Link
            key={category.id}
            href={category.link}
            className="bg-white rounded-xl border border-gray-200 p-6 hover:border-violet-300 hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className={`p-3 bg-${category.color}-50 rounded-lg`}>
                  <category.icon className={`w-6 h-6 text-${category.color}-600`} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{category.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{category.count} eventos</p>
                </div>
              </div>
              <span className="text-gray-400">→</span>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent Events */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-gray-900">Eventos Recientes</h2>
          <Link
            href="/health/history"
            className="text-sm text-violet-600 hover:text-violet-700 font-medium"
          >
            Ver historial completo →
          </Link>
        </div>

        <div className="space-y-4">
          {recentEvents.map((event) => (
            <div
              key={event.id}
              className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <span className="text-3xl">{event.icon}</span>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{event.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{event.animal}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{event.date}</p>
                <p className="text-xs text-gray-500">{event.time}</p>
              </div>
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                Completado
              </Badge>
            </div>
          ))}
        </div>

        {recentEvents.length === 0 && (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No hay eventos recientes
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Los eventos se mostrarán aquí a medida que se registren
            </p>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl border border-violet-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Accesos Rápidos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            href="/health/events/new"
            className="flex items-center gap-3 p-4 bg-white rounded-lg hover:shadow-md transition-all"
          >
            <div className="p-2 bg-blue-50 rounded-lg">
              <Syringe className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Registrar Evento de Salud</h3>
              <p className="text-xs text-gray-600">Vacunas, tratamientos, exámenes</p>
            </div>
          </Link>
          <Link
            href="/health/calendar"
            className="flex items-center gap-3 p-4 bg-white rounded-lg hover:shadow-md transition-all"
          >
            <div className="p-2 bg-purple-50 rounded-lg">
              <Calendar className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Ver Calendario</h3>
              <p className="text-xs text-gray-600">Eventos programados</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}
