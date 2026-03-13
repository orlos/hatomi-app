/**
 * Inventory Item Detail Page
 * 
 * Vista detallada de un item con:
 * - Información completa del item
 * - Gráfico de tendencia de stock (30 días)
 * - Historial de movimientos recientes
 * - Alertas activas
 * - Acción rápida para registrar movimiento
 */

'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useCompany } from '@/features/auth/hooks/use-company'
import { useUser } from '@/features/auth/hooks/use-user'
import {
  useInventoryItem,
  useMovementsByItem,
  useInventoryAlerts,
  useCreateMovement,
} from '../../../hooks'
import {
  CategoryBadge,
  StockIndicator,
  StockChart,
  MovementHistoryCard,
  StockAlert,
  MovementRecordForm,
} from '../../../components'
import { formatCost, formatQuantity, formatRelativeDate } from '../../../utils'
import type { CreateMovementDTO, InventoryMovement, InventoryAlert } from '../../../types'

export default function InventoryItemDetailPage() {
  const { currentCompanyId } = useCompany()
  const { currentUser } = useUser()
  const params = useParams()
  const itemId = params?.id as string

  const [showMovementForm, setShowMovementForm] = useState(false)

  const { data: item, isLoading: itemLoading } = useInventoryItem(itemId, currentCompanyId!)
  const { data: movements = [], isLoading: movementsLoading } = useMovementsByItem(itemId, currentCompanyId!)
  const { data: alerts = [] } = useInventoryAlerts(currentCompanyId!, { itemId })

  const createMovement = useCreateMovement(currentCompanyId!, currentUser.id)

  // Mock trend data (últimos 30 días)
  const trendData = item
    ? Array.from({ length: 30 }, (_, i) => ({
        date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        stock: item.currentStock * (0.7 + Math.random() * 0.6),
      }))
    : []

  const handleCreateMovement = async (dto: CreateMovementDTO) => {
    try {
      await createMovement.mutateAsync(dto)
      setShowMovementForm(false)
      // TODO: Mostrar toast de éxito
    } catch (error) {
      console.error('Error creating movement:', error)
      // TODO: Mostrar toast de error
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
        <svg
          className="w-16 h-16 mx-auto mb-4 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Item no encontrado</h3>
        <p className="text-sm text-gray-600 mb-6">
          El item que buscas no existe o fue eliminado
        </p>
        <Link
          href="/inventory/items"
          className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-violet-600 hover:bg-violet-700 rounded-lg transition"
        >
          Volver a items
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <Link
              href="/inventory/items"
              className="text-violet-600 hover:text-violet-700"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <CategoryBadge category={item.category} size="md" />
            {item.code && (
              <span className="text-sm text-gray-500 font-mono">{item.code}</span>
            )}
          </div>
          <h1 className="text-3xl font-bold text-gray-900">{item.name}</h1>
          {item.description && (
            <p className="mt-1 text-sm text-gray-600">{item.description}</p>
          )}
          <p className="mt-2 text-sm text-gray-500">
            Actualizado {formatRelativeDate(item.updatedAt)}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href={`/inventory/items/${item.id}/edit`}
            className="px-4 py-2 text-sm font-medium text-violet-600 bg-violet-50 hover:bg-violet-100 rounded-lg transition"
          >
            Editar
          </Link>
          <button
            onClick={() => setShowMovementForm(true)}
            className="px-4 py-2 text-sm font-medium text-white bg-violet-600 hover:bg-violet-700 rounded-lg transition"
          >
            Registrar movimiento
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-sm text-gray-600">Stock actual</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">
            {formatQuantity(item.currentStock, item.unit)}
          </p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-sm text-gray-600">Stock mínimo</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">
            {formatQuantity(item.minStock, item.unit)}
          </p>
        </div>

        {item.maxStock && (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <p className="text-sm text-gray-600">Stock máximo</p>
            <p className="mt-1 text-2xl font-bold text-gray-900">
              {formatQuantity(item.maxStock, item.unit)}
            </p>
          </div>
        )}

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-sm text-gray-600">Valor total</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">
            {formatCost(item.totalValue, item.currency)}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            {formatCost(item.unitCost, item.currency)}/
            {item.unit === 'kg' ? 'kg' : item.unit === 'l' ? 'L' : 'u'}
          </p>
        </div>
      </div>

      {/* Stock Indicator */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Estado de stock</h2>
        <StockIndicator
          currentStock={item.currentStock}
          minStock={item.minStock}
          maxStock={item.maxStock}
          unit={item.unit}
          status={item.status}
          size="lg"
          showLabel
        />
      </div>

      {/* Stock Trend Chart */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Tendencia de stock</h2>
        <p className="text-sm text-gray-600 mb-4">Últimos 30 días</p>
        <StockChart
          data={trendData}
          dataKey="stock"
          label={`Stock (${item.unit})`}
          color="#8B5CF6"
          height={300}
        />
      </div>

      {/* Active Alerts */}
      {alerts.length > 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Alertas activas</h2>
          <div className="space-y-3">
            {alerts.map((alert: InventoryAlert) => (
              <StockAlert
                key={alert.id}
                alert={alert}
                itemName={item.name}
              />
            ))}
          </div>
        </div>
      )}

      {/* Movement History */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Historial de movimientos</h2>
          <Link
            href={`/inventory/movements?itemId=${item.id}`}
            className="text-sm text-violet-600 hover:text-violet-700 font-medium"
          >
            Ver todos
          </Link>
        </div>

        {movementsLoading ? (
          <p className="text-sm text-gray-600">Cargando movimientos...</p>
        ) : movements.length > 0 ? (
          <div className="space-y-3">
            {movements.slice(0, 10).map((movement: InventoryMovement) => (
              <MovementHistoryCard
                key={movement.id}
                movement={movement}
                showItem={false}
                compact
              />
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-600 text-center py-8">
            No hay movimientos registrados para este item
          </p>
        )}
      </div>

      {/* Movement Form Modal */}
      {showMovementForm && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-screen items-center justify-center p-4">
            <div
              className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
              onClick={() => setShowMovementForm(false)}
            />
            <div className="relative bg-white rounded-lg max-w-2xl w-full p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Registrar movimiento
              </h3>
              <MovementRecordForm
                item={item}
                onSubmit={handleCreateMovement}
                onCancel={() => setShowMovementForm(false)}
                isSubmitting={createMovement.isPending}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
