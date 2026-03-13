/**
 * EmptyState Component
 * 
 * Displayed when no animals are found
 */

'use client'

import { Button } from '@/shared/components/ui/button'
import { Plus } from 'lucide-react'

interface EmptyStateProps {
  title?: string
  description?: string
  actionLabel?: string
  onAction?: () => void
  icon?: React.ReactNode
}

export function EmptyState({
  title = 'No hay animales registrados',
  description = 'Comienza registrando tu primer animal',
  actionLabel = 'Registrar Animal',
  onAction,
  icon,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-muted text-4xl">
        {icon || '🐄'}
      </div>
      <h3 className="mb-2 text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mb-6 max-w-sm text-sm text-muted-foreground">
        {description}
      </p>
      {onAction && (
        <Button onClick={onAction} size="lg">
          <Plus className="mr-2 h-4 w-4" />
          {actionLabel}
        </Button>
      )}
    </div>
  )
}
