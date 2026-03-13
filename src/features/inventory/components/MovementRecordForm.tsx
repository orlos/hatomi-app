/**
 * Movement Record Form Component
 * 
 * Formulario optimizado para registro rápido de movimientos (< 15s)
 * RUX-01: Objetivo de 15 segundos para completar el registro
 */

'use client'

import { useState, useEffect } from 'react'
import type {
  InventoryItem,
  CreateMovementDTO,
  MovementType,
  MovementSubtype,
} from '../types'
import {
  MovementType as MT,
  MovementSubtype as MS,
} from '../types'
import {
  MOVEMENT_TYPE_LABELS,
  MOVEMENT_SUBTYPE_LABELS,
  formatQuantity,
  calculateStockAfterMovement,
} from '../utils'
import { QuickAddButtons } from './QuickAddButtons'

interface MovementRecordFormProps {
  item: InventoryItem
  onSubmit: (dto: CreateMovementDTO) => void | Promise<void>
  onCancel: () => void
  defaultType?: MovementType
  isSubmitting?: boolean
  className?: string
}

export function MovementRecordForm({
  item,
  onSubmit,
  onCancel,
  defaultType = MT.OUT,
  isSubmitting = false,
  className = '',
}: MovementRecordFormProps) {
  const [type, setType] = useState<MovementType>(defaultType)
  const [quantity, setQuantity] = useState<string>('')
  const [unitCost, setUnitCost] = useState<string>(item.unitCost.toString())
  const [subtype, setSubtype] = useState<MovementSubtype>(MS.USE)
  const [reason, setReason] = useState('')
  const [notes, setNotes] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})

  // Subtypes disponibles por tipo
  const availableSubtypes: Record<MovementType, MovementSubtype[]> = {
    in: [MS.PURCHASE, MS.DONATION, MS.RETURN],
    out: [MS.USE, MS.SALE, MS.LOSS, MS.EXPIRED, MS.THEFT],
    adjustment: [MS.COUNT_ADJUSTMENT, MS.CORRECTION],
    transfer: [],
  }

  // Actualizar subtype cuando cambia type
  useEffect(() => {
    const subtypes = availableSubtypes[type]
    if (subtypes.length > 0 && !subtypes.includes(subtype)) {
      setSubtype(subtypes[0])
    }
  }, [type])

  // Calcular stock resultante
  const calculateResultStock = () => {
    const qty = parseFloat(quantity)
    if (isNaN(qty)) return null
    return calculateStockAfterMovement(item.currentStock, qty, type)
  }

  const resultStock = calculateResultStock()

  // Validar formulario
  const validate = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!quantity || isNaN(parseFloat(quantity)) || parseFloat(quantity) <= 0) {
      newErrors.quantity = 'Ingrese una cantidad válida'
    }

    if (type === MT.OUT && parseFloat(quantity) > item.currentStock) {
      newErrors.quantity = `Stock insuficiente. Disponible: ${item.currentStock} ${item.unit}`
    }

    if (type === MT.IN && (!unitCost || isNaN(parseFloat(unitCost)) || parseFloat(unitCost) < 0)) {
      newErrors.unitCost = 'Ingrese un costo unitario válido para entradas'
    }

    if (!reason.trim()) {
      newErrors.reason = 'Ingrese un motivo'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validate()) return

    const now = new Date()
    const dto: CreateMovementDTO = {
      itemId: item.id,
      type,
      subtype,
      quantity: parseFloat(quantity),
      unitCost: type === MT.IN ? parseFloat(unitCost) : undefined,
      reason: reason.trim(),
      notes: notes.trim() || undefined,
      date: now.toISOString().split('T')[0],
      time: `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`,
    }

    await onSubmit(dto)
  }

  const handleQuickAdd = (qty: number) => {
    setQuantity((prev) => {
      const current = parseFloat(prev) || 0
      return (current + qty).toString()
    })
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-6 ${className}`}>
      {/* Item Info */}
      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-500">Item</div>
            <div className="font-semibold text-gray-900">{item.name}</div>
            <div className="text-sm text-gray-600 mt-1">
              Stock actual: <span className="font-semibold">{formatQuantity(item.currentStock, item.unit)}</span>
            </div>
          </div>
          {type === MT.IN && (
            <div className="text-right">
              <div className="text-sm text-gray-500">Costo actual</div>
              <div className="font-semibold text-gray-900">${item.unitCost.toFixed(2)}</div>
            </div>
          )}
        </div>
      </div>

      {/* Type Selector */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Tipo de movimiento
        </label>
        <div className="grid grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => setType(MT.IN)}
            className={`
              px-4 py-3 rounded-lg font-medium text-sm transition-all
              ${type === MT.IN
                ? 'bg-green-600 text-white border-2 border-green-700 shadow-md'
                : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-green-400'
              }
            `}
          >
            ↗️ {MOVEMENT_TYPE_LABELS[MT.IN]}
          </button>
          <button
            type="button"
            onClick={() => setType(MT.OUT)}
            className={`
              px-4 py-3 rounded-lg font-medium text-sm transition-all
              ${type === MT.OUT
                ? 'bg-red-600 text-white border-2 border-red-700 shadow-md'
                : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-red-400'
              }
            `}
          >
            ↘️ {MOVEMENT_TYPE_LABELS[MT.OUT]}
          </button>
          <button
            type="button"
            onClick={() => setType(MT.ADJUSTMENT)}
            className={`
              px-4 py-3 rounded-lg font-medium text-sm transition-all
              ${type === MT.ADJUSTMENT
                ? 'bg-blue-600 text-white border-2 border-blue-700 shadow-md'
                : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-blue-400'
              }
            `}
          >
            ⚖️ {MOVEMENT_TYPE_LABELS[MT.ADJUSTMENT]}
          </button>
        </div>
      </div>

      {/* Subtype Selector */}
      {availableSubtypes[type].length > 0 && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Subtipo
          </label>
          <select
            value={subtype}
            onChange={(e) => setSubtype(e.target.value as MovementSubtype)}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500"
          >
            {availableSubtypes[type].map((st) => (
              <option key={st} value={st}>
                {MOVEMENT_SUBTYPE_LABELS[st]}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Quantity Input */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Cantidad ({item.unit})
        </label>
        <div className="space-y-3">
          <div className="relative">
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              step="0.01"
              min="0"
              placeholder="0.00"
              className={`
                w-full px-4 py-3 text-lg font-semibold border rounded-lg
                focus:ring-2 focus:ring-violet-500
                ${errors.quantity ? 'border-red-500' : 'border-gray-300'}
              `}
            />
            <div className="absolute right-3 top-3 text-gray-500 font-medium">
              {item.unit}
            </div>
          </div>
          {errors.quantity && (
            <p className="text-sm text-red-600">{errors.quantity}</p>
          )}

          {/* Quick Add Buttons */}
          <QuickAddButtons
            onSelect={handleQuickAdd}
            options={type === MT.IN ? [1, 5, 10, 20] : [1, 2, 5, 10]}
            disabled={isSubmitting}
          />
        </div>
      </div>

      {/* Unit Cost (for IN movements only) */}
      {type === MT.IN && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Costo unitario ({item.currency})
          </label>
          <div className="relative">
            <span className="absolute left-3 top-3 text-gray-500 font-medium">$</span>
            <input
              type="number"
              value={unitCost}
              onChange={(e) => setUnitCost(e.target.value)}
              step="0.01"
              min="0"
              placeholder="0.00"
              className={`
                w-full pl-8 pr-4 py-3 text-lg font-semibold border rounded-lg
                focus:ring-2 focus:ring-violet-500
                ${errors.unitCost ? 'border-red-500' : 'border-gray-300'}
              `}
            />
          </div>
          {errors.unitCost && (
            <p className="text-sm text-red-600">{errors.unitCost}</p>
          )}
        </div>
      )}

      {/* Reason */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Motivo *
        </label>
        <input
          type="text"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Ej: Tratamiento del lote 3, Compra mensual, etc."
          className={`
            w-full px-4 py-2.5 border rounded-lg
            focus:ring-2 focus:ring-violet-500
            ${errors.reason ? 'border-red-500' : 'border-gray-300'}
          `}
        />
        {errors.reason && (
          <p className="text-sm text-red-600">{errors.reason}</p>
        )}
      </div>

      {/* Notes (Optional) */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Notas (opcional)
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          placeholder="Información adicional..."
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500"
        />
      </div>

      {/* Result Preview */}
      {resultStock !== null && (
        <div className={`
          p-4 rounded-lg border-2
          ${resultStock === 0
            ? 'bg-red-50 border-red-300'
            : resultStock <= item.minStock
            ? 'bg-yellow-50 border-yellow-300'
            : 'bg-green-50 border-green-300'
          }
        `}>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">Stock resultante:</span>
            <span className={`text-lg font-bold ${
              resultStock === 0
                ? 'text-red-700'
                : resultStock <= item.minStock
                ? 'text-yellow-700'
                : 'text-green-700'
            }`}>
              {formatQuantity(resultStock, item.unit)}
            </span>
          </div>
          {resultStock <= item.minStock && resultStock > 0 && (
            <p className="text-xs text-yellow-700 mt-1">
              ⚠️ El stock quedará por debajo del mínimo ({formatQuantity(item.minStock, item.unit)})
            </p>
          )}
          {resultStock === 0 && (
            <p className="text-xs text-red-700 mt-1">
              🚨 Este movimiento dejará el item sin stock
            </p>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3 pt-4 border-t border-gray-200">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="flex-1 px-4 py-3 border-2 border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 disabled:opacity-50"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex-1 px-4 py-3 bg-violet-600 text-white font-medium rounded-lg hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Registrando...' : 'Registrar movimiento'}
        </button>
      </div>
    </form>
  )
}
