/**
 * Create Inventory Item Page
 * 
 * Formulario para crear un nuevo item de inventario con:
 * - Información básica (nombre, código, descripción)
 * - Configuración de categoría y unidad
 * - Configuración de stock (mínimo, máximo, inicial)
 * - Datos económicos (costo unitario, proveedor)
 */

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useCompany } from '@/features/auth/hooks/use-company'
import { useUser } from '@/features/auth/hooks/use-user'
import { useCreateItem } from '../../../hooks'
import { ItemCategory, MeasurementUnit } from '../../../types'
import { ITEM_CATEGORY_LABELS, MEASUREMENT_UNIT_LABELS } from '../../../utils'
import type { CreateInventoryItemDTO } from '../../../types'

export default function CreateInventoryItemPage() {
  const { currentCompanyId } = useCompany()
  const { currentUser } = useUser()
  const router = useRouter()
  const createItem = useCreateItem(currentCompanyId!, currentUser.id)

  const [formData, setFormData] = useState<Partial<CreateInventoryItemDTO>>({
    category: ItemCategory.MEDICINE,
    unit: MeasurementUnit.UNIT,
    currency: 'USD',
    initialStock: 0,
    minStock: 0,
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})

    // Basic validation
    const newErrors: Record<string, string> = {}

    if (!formData.name?.trim()) {
      newErrors.name = 'El nombre es requerido'
    }

    if (formData.initialStock === undefined || formData.initialStock < 0) {
      newErrors.initialStock = 'El stock inicial debe ser mayor o igual a 0'
    }

    if (formData.minStock === undefined || formData.minStock < 0) {
      newErrors.minStock = 'El stock mínimo debe ser mayor o igual a 0'
    }

    if (formData.maxStock !== undefined && formData.maxStock < formData.minStock!) {
      newErrors.maxStock = 'El stock máximo debe ser mayor al mínimo'
    }

    if (formData.unitCost === undefined || formData.unitCost <= 0) {
      newErrors.unitCost = 'El costo unitario debe ser mayor a 0'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    try {
      const result = await createItem.mutateAsync(formData as CreateInventoryItemDTO)
      router.push(`/inventory/items/${result.id}`)
      // TODO: Mostrar toast de éxito
    } catch (error) {
      console.error('Error creating item:', error)
      setErrors({ submit: 'Error al crear el item. Intenta nuevamente.' })
      // TODO: Mostrar toast de error
    }
  }

  const updateField = (field: keyof CreateInventoryItemDTO, value: any) => {
    setFormData((prev: Partial<CreateInventoryItemDTO>) => ({ ...prev, [field]: value }))
    // Clear error for this field
    if (errors[field as string]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[field as string]
        return newErrors
      })
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link
          href="/inventory/items"
          className="text-violet-600 hover:text-violet-700"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Nuevo item de inventario</h1>
          <p className="mt-1 text-sm text-gray-600">
            Completa la información del nuevo item
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Información básica */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Información básica</h2>

          <div className="space-y-4">
            {/* Nombre */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nombre <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.name || ''}
                onChange={(e) => updateField('name', e.target.value)}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 ${
                  errors.name ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Ej: Antibiótico Penicilina"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-600">{errors.name}</p>
              )}
            </div>

            {/* Código */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Código
              </label>
              <input
                type="text"
                value={formData.code || ''}
                onChange={(e) => updateField('code', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
                placeholder="Ej: MED-001"
              />
            </div>

            {/* Descripción */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Descripción
              </label>
              <textarea
                value={formData.description || ''}
                onChange={(e) => updateField('description', e.target.value)}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
                placeholder="Descripción detallada del item..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Categoría */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Categoría <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => updateField('category', e.target.value as ItemCategory)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
                >
                  {Object.values(ItemCategory).map(cat => (
                    <option key={cat} value={cat}>
                      {ITEM_CATEGORY_LABELS[cat]}
                    </option>
                  ))}
                </select>
              </div>

              {/* Unidad de medida */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Unidad de medida <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.unit}
                  onChange={(e) => updateField('unit', e.target.value as MeasurementUnit)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
                >
                  {Object.values(MeasurementUnit).map(unit => (
                    <option key={unit} value={unit}>
                      {MEASUREMENT_UNIT_LABELS[unit]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Configuración de stock */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Configuración de stock</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Stock inicial */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Stock inicial <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.initialStock || ''}
                onChange={(e) => updateField('initialStock', parseFloat(e.target.value) || 0)}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 ${
                  errors.initialStock ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="0"
              />
              {errors.initialStock && (
                <p className="mt-1 text-sm text-red-600">{errors.initialStock}</p>
              )}
            </div>

            {/* Stock mínimo */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Stock mínimo <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.minStock || ''}
                onChange={(e) => updateField('minStock', parseFloat(e.target.value) || 0)}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 ${
                  errors.minStock ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="0"
              />
              {errors.minStock && (
                <p className="mt-1 text-sm text-red-600">{errors.minStock}</p>
              )}
            </div>

            {/* Stock máximo */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Stock máximo
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.maxStock || ''}
                onChange={(e) => updateField('maxStock', parseFloat(e.target.value) || undefined)}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 ${
                  errors.maxStock ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Opcional"
              />
              {errors.maxStock && (
                <p className="mt-1 text-sm text-red-600">{errors.maxStock}</p>
              )}
            </div>
          </div>
        </div>

        {/* Datos económicos */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Datos económicos</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Costo unitario */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Costo unitario <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.unitCost || ''}
                onChange={(e) => updateField('unitCost', parseFloat(e.target.value) || 0)}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 ${
                  errors.unitCost ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="0.00"
              />
              {errors.unitCost && (
                <p className="mt-1 text-sm text-red-600">{errors.unitCost}</p>
              )}
            </div>

            {/* Moneda */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Moneda
              </label>
              <select
                value={formData.currency}
                onChange={(e) => updateField('currency', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
              >
                <option value="USD">USD</option>
                <option value="PEN">PEN</option>
              </select>
            </div>
          </div>

          {/* Proveedor */}
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Proveedor preferido
            </label>
            <input
              type="text"
              value={formData.preferredSupplier || ''}
              onChange={(e) => updateField('preferredSupplier', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
              placeholder="Nombre del proveedor"
            />
          </div>
        </div>

        {/* Submit Error */}
        {errors.submit && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-red-600">{errors.submit}</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-end gap-3">
          <Link
            href="/inventory/items"
            className="px-6 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-lg transition"
          >
            Cancelar
          </Link>
          <button
            type="submit"
            disabled={createItem.isPending}
            className="px-6 py-2 text-sm font-medium text-white bg-violet-600 hover:bg-violet-700 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {createItem.isPending ? 'Creando...' : 'Crear item'}
          </button>
        </div>
      </form>
    </div>
  )
}
