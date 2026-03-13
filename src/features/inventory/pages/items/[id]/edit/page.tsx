/**
 * Edit Inventory Item Page
 * 
 * Formulario para editar un item existente de inventario
 * Similar al create pero pre-llenado con datos del item
 */

'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { useCompany } from '@/features/auth/hooks/use-company'
import { useInventoryItem, useUpdateItem } from '../../../../hooks'
import { ItemCategory, MeasurementUnit } from '../../../../types'
import { ITEM_CATEGORY_LABELS, MEASUREMENT_UNIT_LABELS } from '../../../../utils'
import type { UpdateInventoryItemDTO } from '../../../../types'

export default function EditInventoryItemPage() {
  const { currentCompanyId } = useCompany()
  const params = useParams()
  const router = useRouter()
  const itemId = params?.id as string

  const { data: item, isLoading: itemLoading } = useInventoryItem(itemId, currentCompanyId!)
  const updateItem = useUpdateItem(itemId)

  const [formData, setFormData] = useState<Partial<UpdateInventoryItemDTO>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})

  // Pre-fill form when item loads
  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name,
        code: item.code,
        description: item.description,
        minStock: item.minStock,
        maxStock: item.maxStock,
        preferredSupplier: item.preferredSupplier,
        // Note: No permitimos editar currentStock, unitCost, totalValue, category, unit aquí
        // Stock/cost se modifican mediante movimientos
        // Category/unit son inmutables después de creación
      })
    }
  }, [item])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})

    // Basic validation
    const newErrors: Record<string, string> = {}

    if (!formData.name?.trim()) {
      newErrors.name = 'El nombre es requerido'
    }

    if (formData.minStock === undefined || formData.minStock < 0) {
      newErrors.minStock = 'El stock mínimo debe ser mayor o igual a 0'
    }

    if (formData.maxStock !== undefined && formData.maxStock < formData.minStock!) {
      newErrors.maxStock = 'El stock máximo debe ser mayor al mínimo'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    try {
      await updateItem.mutateAsync({
        id: itemId,
        data: formData as UpdateInventoryItemDTO,
      })
      router.push(`/inventory/items/${itemId}`)
      // TODO: Mostrar toast de éxito
    } catch (error) {
      console.error('Error updating item:', error)
      setErrors({ submit: 'Error al actualizar el item. Intenta nuevamente.' })
      // TODO: Mostrar toast de error
    }
  }

  const updateField = (field: keyof UpdateInventoryItemDTO, value: any) => {
    setFormData((prev: Partial<UpdateInventoryItemDTO>) => ({ ...prev, [field]: value }))
    if (errors[field as string]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[field as string]
        return newErrors
      })
    }
  }

  if (itemLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-violet-200 border-t-violet-600" />
          <p className="mt-4 text-sm text-gray-600">Cargando item...</p>
        </div>
      </div>
    )
  }

  if (!item) {
    return (
      <div className="text-center py-12">
        <p className="text-sm text-gray-600">Item no encontrado</p>
        <Link
          href="/inventory/items"
          className="mt-4 inline-block text-violet-600 hover:text-violet-700"
        >
          Volver a items
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link
          href={`/inventory/items/${itemId}`}
          className="text-violet-600 hover:text-violet-700"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Editar item</h1>
          <p className="mt-1 text-sm text-gray-600">{item.name}</p>
        </div>
      </div>

      {/* Warning about stock and cost */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <svg className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <div className="flex-1">
            <p className="text-sm font-medium text-yellow-800">
              Nota: El stock actual y el costo unitario no pueden editarse aquí
            </p>
            <p className="text-sm text-yellow-700 mt-1">
              Para modificar el stock, registra un movimiento. Los costos se actualizan automáticamente con los movimientos de entrada.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Información básica */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Información básica</h2>

          <div className="space-y-4">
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
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-600">{errors.name}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Código
              </label>
              <input
                type="text"
                value={formData.code || ''}
                onChange={(e) => updateField('code', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Descripción
              </label>
              <textarea
                value={formData.description || ''}
                onChange={(e) => updateField('description', e.target.value)}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Categoría <span className="text-gray-500 text-xs">(no editable)</span>
                </label>
                <select
                  value={item.category}
                  disabled
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600 cursor-not-allowed"
                >
                  {Object.values(ItemCategory).map(cat => (
                    <option key={cat} value={cat}>
                      {ITEM_CATEGORY_LABELS[cat]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Unidad de medida <span className="text-gray-500 text-xs">(no editable)</span>
                </label>
                <select
                  value={item.unit}
                  disabled
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600 cursor-not-allowed"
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
              />
              {errors.minStock && (
                <p className="mt-1 text-sm text-red-600">{errors.minStock}</p>
              )}
            </div>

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
              />
              {errors.maxStock && (
                <p className="mt-1 text-sm text-red-600">{errors.maxStock}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Stock actual (solo lectura)
              </label>
              <input
                type="text"
                value={item.currentStock}
                disabled
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500"
              />
            </div>
          </div>
        </div>

        {/* Proveedor */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Datos adicionales</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Proveedor preferido
            </label>
            <input
              type="text"
              value={formData.preferredSupplier || ''}
              onChange={(e) => updateField('preferredSupplier', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
            />
          </div>
        </div>

        {errors.submit && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-red-600">{errors.submit}</p>
          </div>
        )}

        <div className="flex items-center justify-end gap-3">
          <Link
            href={`/inventory/items/${itemId}`}
            className="px-6 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-lg transition"
          >
            Cancelar
          </Link>
          <button
            type="submit"
            disabled={updateItem.isPending}
            className="px-6 py-2 text-sm font-medium text-white bg-violet-600 hover:bg-violet-700 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {updateItem.isPending ? 'Guardando...' : 'Guardar cambios'}
          </button>
        </div>
      </form>
    </div>
  )
}
