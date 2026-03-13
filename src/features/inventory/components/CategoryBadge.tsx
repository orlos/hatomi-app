/**
 * Category Badge Component
 * 
 * Badge de categoría con icono y color
 */

import type { ItemCategory } from '../types'
import { ITEM_CATEGORY_LABELS, getCategoryIcon } from '../utils'

interface CategoryBadgeProps {
  category: ItemCategory
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
  className?: string
}

export function CategoryBadge({
  category,
  size = 'md',
  showLabel = true,
  className = '',
}: CategoryBadgeProps) {
  const icon = getCategoryIcon(category)
  const label = ITEM_CATEGORY_LABELS[category]

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-1.5',
  }

  const iconSizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  }

  const getCategoryColor = (cat: ItemCategory) => {
    const colors = {
      medicine: 'bg-violet-100 text-violet-700 border-violet-200',
      vaccine: 'bg-blue-100 text-blue-700 border-blue-200',
      supplement: 'bg-green-100 text-green-700 border-green-200',
      feed: 'bg-amber-100 text-amber-700 border-amber-200',
      equipment: 'bg-gray-100 text-gray-700 border-gray-200',
      supply: 'bg-indigo-100 text-indigo-700 border-indigo-200',
      chemical: 'bg-red-100 text-red-700 border-red-200',
      consumable: 'bg-teal-100 text-teal-700 border-teal-200',
    }
    return colors[cat]
  }

  return (
    <span
      className={`
        inline-flex items-center gap-1.5
        rounded-full border font-medium
        ${sizeClasses[size]}
        ${getCategoryColor(category)}
        ${className}
      `}
    >
      <span className={iconSizes[size]}>{icon}</span>
      {showLabel && <span>{label}</span>}
    </span>
  )
}
