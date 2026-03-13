/**
 * Medical Products Page
 * 
 * Catálogo de productos médicos veterinarios
 */

'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'
import { useMedicalProducts, useLowStockProducts } from '@/features/health/hooks'
import { ProductType, type MedicalProduct } from '@/features/health/types'

export default function MedicalProductsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState<ProductType | undefined>()

  const { data: products, isLoading } = useMedicalProducts({
    search: searchQuery,
    type: typeFilter,
    isActive: true,
  })
  const { data: lowStockProducts } = useLowStockProducts()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-gray-600">Cargando productos...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <Link href="/health" className="text-gray-400 hover:text-gray-600">
                  <span className="text-2xl">←</span>
                </Link>
                <span className="text-3xl">💊</span>
                Productos Médicos
              </h1>
              <p className="text-gray-600 mt-1">
                {products?.length || 0} productos en catálogo
              </p>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Input
                type="search"
                placeholder="Buscar por nombre, ingrediente, fabricante..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>

            <select
              value={typeFilter || ''}
              onChange={(e) =>
                setTypeFilter(e.target.value ? (e.target.value as ProductType) : undefined)
              }
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">Todos los tipos</option>
              <option value={ProductType.VACCINE}>Vacuna</option>
              <option value={ProductType.ANTIBIOTIC}>Antibiótico</option>
              <option value={ProductType.ANTIPARASITIC}>Antiparasitario</option>
              <option value={ProductType.ANTI_INFLAMMATORY}>Antiinflamatorio</option>
              <option value={ProductType.VITAMIN}>Vitamina</option>
              <option value={ProductType.MINERAL}>Mineral</option>
              <option value={ProductType.HORMONE}>Hormona</option>
              <option value={ProductType.ANESTHETIC}>Anestésico</option>
            </select>

            {(searchQuery || typeFilter) && (
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery('')
                  setTypeFilter(undefined)
                }}
              >
                Limpiar
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Low Stock Alert */}
        {lowStockProducts && lowStockProducts.length > 0 && (
          <div className="bg-amber-50 border-2 border-amber-200 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">⚠️</span>
              <div>
                <h2 className="text-xl font-bold text-amber-900">
                  Stock Bajo
                </h2>
                <p className="text-sm text-amber-700">
                  {lowStockProducts.length} productos necesitan reabastecimiento
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {lowStockProducts.map((product: MedicalProduct) => (
                <span
                  key={product.id}
                  className="px-3 py-1 bg-white border border-amber-300 rounded-full text-sm"
                >
                  {product.name} ({product.currentStock}{product.unit})
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Products Grid */}
        {products && products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product: MedicalProduct) => {
              const isLowStock =
                product.currentStock !== undefined &&
                product.lowStockThreshold !== undefined &&
                product.currentStock <= product.lowStockThreshold

              return (
                <div
                  key={product.id}
                  className="bg-white rounded-lg border p-6 hover:shadow-lg transition-shadow"
                >
                  {/* Header */}
                  <div className="mb-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-lg font-bold text-gray-900">
                        {product.name}
                      </h3>
                      {isLowStock && (
                        <span className="text-xl" title="Stock bajo">
                          ⚠️
                        </span>
                      )}
                    </div>
                    {product.activeIngredient && (
                      <p className="text-sm text-gray-600">
                        {product.activeIngredient}
                      </p>
                    )}
                  </div>

                  {/* Type */}
                  <div className="mb-4">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 border border-blue-200">
                      {product.type}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="space-y-2 mb-4 text-sm">
                    {product.manufacturer && (
                      <p className="text-gray-600">
                        <span className="font-semibold">Fabricante:</span>{' '}
                        {product.manufacturer}
                      </p>
                    )}
                    {product.defaultDosage && (
                      <p className="text-gray-600">
                        <span className="font-semibold">Dosis:</span>{' '}
                        {product.defaultDosage}
                      </p>
                    )}
                  </div>

                  {/* Withdrawal Period */}
                  {(product.withdrawalPeriodMeat || product.withdrawalPeriodMilk) && (
                    <div className="mb-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                      <p className="text-xs font-semibold text-orange-900 mb-1">
                        Período de Retiro:
                      </p>
                      {product.withdrawalPeriodMeat && (
                        <p className="text-xs text-orange-800">
                          Carne: {product.withdrawalPeriodMeat} días
                        </p>
                      )}
                      {product.withdrawalPeriodMilk && (
                        <p className="text-xs text-orange-800">
                          Leche: {product.withdrawalPeriodMilk} días
                        </p>
                      )}
                    </div>
                  )}

                  {/* Stock */}
                  {product.currentStock !== undefined && (
                    <div className="pt-4 border-t">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Stock:</span>
                        <span
                          className={`text-sm font-semibold ${
                            isLowStock ? 'text-amber-700' : 'text-gray-900'
                          }`}
                        >
                          {product.currentStock} {product.unit}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        ) : (
          <div className="text-center py-16">
            <span className="text-6xl block mb-4">💊</span>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              No se encontraron productos
            </h2>
            <p className="text-gray-600 mb-6">
              {searchQuery || typeFilter
                ? 'Intenta ajustar los filtros'
                : 'El catálogo de productos está vacío'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
