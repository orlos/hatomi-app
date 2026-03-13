/**
 * LoadingState Component
 * 
 * Skeleton loading state for animal cards
 */

import { Card } from '@/shared/components/ui/card'

interface LoadingStateProps {
  count?: number
}

export function LoadingState({ count = 5 }: LoadingStateProps) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <Card key={i} className="p-4">
          <div className="flex items-center gap-4 animate-pulse">
            {/* Photo skeleton */}
            <div className="h-16 w-16 shrink-0 rounded-lg bg-gray-200" />

            {/* Info skeleton */}
            <div className="flex-1 space-y-2">
              <div className="h-5 w-24 rounded bg-gray-200" />
              <div className="h-4 w-32 rounded bg-gray-200" />
              <div className="h-3 w-48 rounded bg-gray-200" />
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
