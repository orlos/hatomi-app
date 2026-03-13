/**
 * Quick Add Buttons Component
 * 
 * Botones para agregar cantidades predefinidas rápidamente
 * Optimizado para uso móvil (meta: < 15 segundos para registrar movimiento)
 */

'use client'

interface QuickAddButtonsProps {
  onSelect: (quantity: number) => void
  selectedQuantity?: number
  options?: number[]
  disabled?: boolean
  className?: string
}

export function QuickAddButtons({
  onSelect,
  selectedQuantity,
  options = [1, 5, 10, 20],
  disabled = false,
  className = '',
}: QuickAddButtonsProps) {
  return (
    <div className={`flex gap-2 flex-wrap ${className}`}>
      {options.map((qty) => (
        <button
          key={qty}
          type="button"
          onClick={() => onSelect(qty)}
          disabled={disabled}
          className={`
            min-w-[60px] px-4 py-2.5 rounded-lg font-semibold text-sm
            transition-all duration-200
            disabled:opacity-50 disabled:cursor-not-allowed
            ${
              selectedQuantity === qty
                ? 'bg-violet-600 text-white border-2 border-violet-700 shadow-md scale-105'
                : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-violet-400 hover:shadow'
            }
          `}
        >
          +{qty}
        </button>
      ))}
    </div>
  )
}
