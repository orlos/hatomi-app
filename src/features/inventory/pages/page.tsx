/**
 * Inventory Dashboard Page
 * 
 * Vista principal del módulo de inventario con:
 * - Métricas clave (total items, valor, alertas)
 * - Gráfico de tendencia de valor
 * - Alertas activas
 * - Items con stock bajo
 */

'use client'

import Link from 'next/link'
import { useCompany } from '@/features/auth/hooks/use-company'
import { useInventoryItems, useInventoryAlerts } from '../hooks'
import { ItemCard, StockAlert, StockChart } from '../components'
import type { InventoryAlert, InventoryItem } from '../types'

export default function InventoryDashboardPage() {
  const { currentCompanyId } = useCompany()

  const { data: items = [], isLoading: itemsLoading } = useInventoryItems(currentCompanyId!, {})
  const { data: alerts = [], isLoading: alertsLoading } = useInventoryAlerts(currentCompanyId!)
  
  // TODO: Implementar hooks para métricas y tendencias
  // const { data: metrics } = useInventoryMetrics()
  // const { data: trendData } = useInventoryTrend({ days: 30 })

  // Mock metrics por ahora
  const totalItems = items.length
  const totalValue = items.reduce((sum: number, item: InventoryItem) => sum + item.totalValue, 0)
  const criticalAlerts = alerts.filter((a: InventoryAlert) => a.severity === 'critical').length
  const lowStockItems = items.filter((item: InventoryItem) => item.status === 'low_stock')

  // Mock trend data (últimos 30 días)
  const trendData = Array.from({ length: 30 }, (_, i) => ({
    date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    totalValue: totalValue * (0.85 + Math.random() * 0.3),
  }))

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Inventario</h1>
          <p className="mt-1 text-sm text-gray-600">
            Gestión de insumos y movimientos de stock
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/inventory/movements"
            className="px-4 py-2 text-sm font-medium text-violet-600 bg-violet-50 hover:bg-violet-100 rounded-lg transition"
          >
            Ver historial
          </Link>
          <Link
            href="/inventory/items/new"
            className="px-4 py-2 text-sm font-medium text-white bg-violet-600 hover:bg-violet-700 rounded-lg transition"
          >
            Agregar item
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Items */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total de items</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">
                {itemsLoading ? '...' : totalItems}
              </p>
            </div>
            <div className="p-3 bg-violet-50 rounded-lg">
              <svg className="w-6 h-6 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
          </div>
        </div>

        {/* Total Value */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Valor total</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">
                {itemsLoading ? '...' : `$${totalValue.toLocaleString('es', { minimumFractionDigits: 2 })}`}
              </p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Critical Alerts */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Alertas críticas</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">
                {alertsLoading ? '...' : criticalAlerts}
              </p>
            </div>
            <div className="p-3 bg-red-50 rounded-lg">
              <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Low Stock Items */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Stock bajo</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">
                {itemsLoading ? '...' : lowStockItems.length}
              </p>
            </div>
            <div className="p-3 bg-yellow-50 rounded-lg">
              <svg className="w-6 h-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Tendencia de valor */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Tendencia de valor</h2>
          <span className="text-sm text-gray-500">Últimos 30 días</span>
        </div>
        <StockChart
          data={trendData}
          dataKey="totalValue"
          label="Valor total"
          color="#8B5CF6"
          height={300}
        />
      </div>

      {/* Active Alerts */}
      {alerts.length > 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Alertas activas</h2>
            <Link
              href="/inventory/items?filter=alerts"
              className="text-sm text-violet-600 hover:text-violet-700 font-medium"
            >
              Ver todas
            </Link>
          </div>
          <div className="space-y-3">
            {alerts.slice(0, 5).map((alert: InventoryAlert) => (
              <StockAlert
                key={alert.id}
                alert={alert}
                itemName={items.find((item: InventoryItem) => item.id === alert.itemId)?.name}
                compact
              />
            ))}
          </div>
        </div>
      )}

      {/* Low Stock Items */}
      {lowStockItems.length > 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Items con stock bajo</h2>
            <Link
              href="/inventory/items?filter=low_stock"
              className="text-sm text-violet-600 hover:text-violet-700 font-medium"
            >
              Ver todos
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {lowStockItems.slice(0, 6).map((item: InventoryItem) => (
              <ItemCard key={item.id} item={item} compact />
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {!itemsLoading && items.length === 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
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
              d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
            />
          </svg>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No hay items en el inventario
          </h3>
          <p className="text-sm text-gray-600 mb-6">
            Comienza agregando tu primer item de inventario
          </p>
          <Link
            href="/inventory/items/new"
            className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-violet-600 hover:bg-violet-700 rounded-lg transition"
          >
            Agregar primer item
          </Link>
        </div>
      )}
    </div>
  )
}
