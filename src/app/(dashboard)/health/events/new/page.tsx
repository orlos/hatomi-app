/**
 * New Health Event Page
 * 
 * Formulario para registrar un nuevo evento de salud
 */

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'
import { useCreateHealthEvent } from '@/features/health/hooks'
import {
  HealthEventType,
  HealthCategory,
  ApplicationRoute,
  Severity,
} from '@/features/health/types'

export default function NewHealthEventPage() {
  const router = useRouter()
  const createEvent = useCreateHealthEvent()

  const [formData, setFormData] = useState({
    animalId: '',
    type: HealthEventType.VACCINATION,
    category: HealthCategory.PREVENTIVE,
    eventDate: new Date().toISOString().split('T')[0],
    title: '',
    description: '',
    productId: '',
    dosage: '',
    applicationRoute: ApplicationRoute.INJECTABLE_IM,
    diagnosis: '',
    severity: Severity.MILD,
    cost: '',
    notes: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      await createEvent.mutateAsync({
        ...formData,
        animalId: formData.animalId || 'animal-001', // TODO: Animal selector
        eventDate: new Date(formData.eventDate).toISOString(),
        cost: formData.cost ? parseFloat(formData.cost) : undefined,
        currency: 'COP',
      })

      router.push('/health')
    } catch (error) {
      console.error('Error creating event:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Link href="/health" className="text-gray-400 hover:text-gray-600">
              <span className="text-2xl">←</span>
            </Link>
            <span className="text-3xl">➕</span>
            Nuevo Evento de Salud
          </h1>
          <p className="text-gray-600 mt-1">
            Registra una intervención médica o preventiva
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit} className="bg-white rounded-lg border p-6 space-y-6">
          {/* Animal ID (Simplified) */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Animal ID *
            </label>
            <Input
              type="text"
              value={formData.animalId}
              onChange={(e) => setFormData({ ...formData, animalId: e.target.value })}
              placeholder="Ej: animal-001, BOV-023"
            />
            <p className="text-xs text-gray-500 mt-1">
              TODO: Implementar selector de animales
            </p>
          </div>

          {/* Type & Category */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Tipo de Evento *
              </label>
              <select
                value={formData.type}
                onChange={(e) =>
                  setFormData({ ...formData, type: e.target.value as HealthEventType })
                }
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                required
              >
                <option value={HealthEventType.VACCINATION}>💉 Vacunación</option>
                <option value={HealthEventType.DEWORMING}>🪱 Desparasitación</option>
                <option value={HealthEventType.TREATMENT}>💊 Tratamiento</option>
                <option value={HealthEventType.DIAGNOSIS}>🩺 Diagnóstico</option>
                <option value={HealthEventType.OTHER}>📋 Otros</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Categoría *
              </label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value as HealthCategory })
                }
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                required
              >
                <option value={HealthCategory.PREVENTIVE}>Preventivo</option>
                <option value={HealthCategory.CURATIVE}>Curativo</option>
                <option value={HealthCategory.DIAGNOSTIC}>Diagnóstico</option>
              </select>
            </div>
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Fecha del Evento *
            </label>
            <Input
              type="date"
              value={formData.eventDate}
              onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
              max={new Date().toISOString().split('T')[0]}
              required
            />
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Título *
            </label>
            <Input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Ej: Vacuna Fiebre Aftosa, Tratamiento Mastitis"
              required
              minLength={3}
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Descripción
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Detalles adicionales sobre el evento..."
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              rows={3}
            />
          </div>

          {/* Product & Dosage */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Producto
              </label>
              <Input
                type="text"
                value={formData.productId}
                onChange={(e) => setFormData({ ...formData, productId: e.target.value })}
                placeholder="ID del producto"
              />
              <p className="text-xs text-gray-500 mt-1">
                TODO: Implementar selector de productos
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Dosis
              </label>
              <Input
                type="text"
                value={formData.dosage}
                onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
                placeholder="Ej: 2 ml, 10 ml/50kg"
              />
            </div>
          </div>

          {/* Application Route */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Vía de Aplicación
            </label>
            <select
              value={formData.applicationRoute}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  applicationRoute: e.target.value as ApplicationRoute,
                })
              }
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value={ApplicationRoute.INJECTABLE_IM}>Inyectable IM</option>
              <option value={ApplicationRoute.INJECTABLE_SC}>Inyectable SC</option>
              <option value={ApplicationRoute.INJECTABLE_IV}>Inyectable IV</option>
              <option value={ApplicationRoute.ORAL}>Oral</option>
              <option value={ApplicationRoute.TOPICAL}>Tópico</option>
              <option value={ApplicationRoute.POUR_ON}>Pour-on</option>
              <option value={ApplicationRoute.INTRANASAL}>Intranasal</option>
              <option value={ApplicationRoute.INTRAMAMMARY}>Intramamaria</option>
            </select>
          </div>

          {/* Diagnosis & Severity (for treatments) */}
          {formData.type === HealthEventType.TREATMENT && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Diagnóstico
                </label>
                <Input
                  type="text"
                  value={formData.diagnosis}
                  onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
                  placeholder="Ej: Mastitis Aguda"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Severidad
                </label>
                <select
                  value={formData.severity}
                  onChange={(e) =>
                    setFormData({ ...formData, severity: e.target.value as Severity })
                  }
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value={Severity.MILD}>🟢 Leve</option>
                  <option value={Severity.MODERATE}>🟡 Moderado</option>
                  <option value={Severity.SEVERE}>🟠 Severo</option>
                  <option value={Severity.CRITICAL}>🔴 Crítico</option>
                </select>
              </div>
            </div>
          )}

          {/* Cost */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Costo (COP)
            </label>
            <Input
              type="number"
              value={formData.cost}
              onChange={(e) => setFormData({ ...formData, cost: e.target.value })}
              placeholder="0"
              min="0"
              step="1000"
            />
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Notas Adicionales
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Observaciones, efectos secundarios, seguimiento..."
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              rows={3}
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-6 border-t">
            <Link href="/health">
              <Button type="button" variant="outline">
                Cancelar
              </Button>
            </Link>
            <Button
              type="submit"
              disabled={createEvent.isPending}
            >
              {createEvent.isPending ? 'Guardando...' : 'Guardar Evento'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
