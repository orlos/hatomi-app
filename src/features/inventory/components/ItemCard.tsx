/**
 * Item Card Component
 * 
 * Tarjeta de item de inventario con información completa
 */

'use client'

import Link from 'next/link'
import type { InventoryItem } from '../types'
import { formatQuantity, formatCost, formatRelativeDate } from '../utils'
import { CategoryBadge } from './CategoryBadge'
import { StockIndicator } from './StockIndicator'

interface ItemCardProps {
  item: InventoryItem
  onClick?: (item: InventoryItem) => void
  showActions?: boolean
  compact?: boolean
  className?: string
}

export function ItemCard({
  item,
  onClick,
  showActions = true,
  compact = false,
  className = '',
}: ItemCardProps) {
  const cardClassName = `
    block w-full text-left
    bg-white rounded-lg border border-gray-200
    hover:border-violet-300 hover:shadow-md
    transition-all duration-200
    ${compact ? 'p-4' : 'p-6'}
    ${className}
  `

  const content = (
    <>
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <CategoryBadge category={item.category} size={compact ? 'sm' : 'md'} />
            {item.code && (
              <span className="text-xs text-gray-500 font-mono">
                {item.code}
              </span>
            )}
          </div>
          <h3 className={`font-semibold text-gray-900 truncate ${compact ? 'text-base' : 'text-lg'}`}>
            {item.name}
          </h3>
          {item.description && !compact && (
            <p className="text-sm text-gray-600 line-clamp-2 mt-1">
              {item.description}
            </p>
          )}
        </div>

        {/* Valor total */}
        <div className="text-right flex-shrink-0">
          <div className="text-xs text-gray-500">Valor total</div>
          <div className={`font-bold text-gray-900 ${compact ? 'text-base' : 'text-lg'}`}>
            {formatCost(item.totalValue, item.currency)}
          </div>
          {!compact && (
            <div className="text-xs text-gray-500 mt-0.5">
              {formatCost(item.unitCost, item.currency)}/
              {item.unit === 'kg' ? 'kg' : item.unit === 'l' ? 'L' : 'u'}
            </div>
          )}
        </div>
      </div>

      {/* Stock Indicator */}
      {!compact && (
        <div className="mb-4">
          <StockIndicator
            currentStock={item.currentStock}
            minStock={item.minStock}
            maxStock={item.maxStock}
            unit={item.unit}
            status={item.status}
            size="md"
          />
        </div>
      )}

      {/* Stats Grid */}
      <div className={`grid ${compact ? 'grid-cols-2' : 'grid-cols-3'} gap-4`}>
        {/* Stock actual */}
        <div>
          <div className="text-xs text-gray-500">Stock actual</div>
          <div className="text-sm font-semibold text-gray-900">
            {formatQuantity(item.currentStock, item.unit)}
          </div>
        </div>

        {/* Stock mínimo */}
        <div>
          <div className="text-xs text-gray-500">Stock mínimo</div>
          <div className="text-sm font-semibold text-gray-900">
            {formatQuantity(item.minStock, item.unit)}
          </div>
        </div>

        {/* Stock máximo o última actualización */}
        {!compact && item.maxStock ? (
          <div>
            <div className="text-xs text-gray-500">Stock máximo</div>
            <div className="text-sm font-semibold text-gray-900">
              {formatQuantity(item.maxStock, item.unit)}
            </div>
          </div>
        ) : null}
      </div>

      {/* Footer */}
      {showActions && !compact && (
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <div className="text-xs text-gray-500">
            Actualizado {formatRelativeDate(item.updatedAt)}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                // TODO: Abrir modal de movimiento rápido
              }}
              className="text-sm text-violet-600 hover:text-violet-700 font-medium"
            >
              Registrar movimiento
            </button>
          </div>
        </div>
      )}
    </>
  )

  // Renderizado condicional basado en onClick
  if (onClick) {
    return (
      <button
        onClick={() => onClick(item)}
        type="button"
        className={cardClassName}
      >
        {content}
      </button>
    )
  }

  return (
    <Link
      href={`/inventory/items/${item.id}`}
      className={cardClassName}
    >
      {content}
    </Link>
  )
}
