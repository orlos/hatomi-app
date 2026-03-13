/**
 * Operation Score Card Component
 * 
 * Card premium para mostrar el score general de operación
 */

'use client'

interface OperationScoreCardProps {
  score: number
  breakdown?: {
    alerts: number
    production: number
    health: number
    reproduction: number
  }
  loading?: boolean
}

export function OperationScoreCard({ score, breakdown, loading = false }: OperationScoreCardProps) {
  // Determinar color y mensaje basado en el score
  const getScoreConfig = (score: number) => {
    if (score >= 80) {
      return {
        color: 'text-green-600',
        bg: 'bg-green-50',
        ringColor: 'stroke-green-600',
        message: 'Excelente',
        emoji: '🎉',
      }
    }
    if (score >= 60) {
      return {
        color: 'text-blue-600',
        bg: 'bg-blue-50',
        ringColor: 'stroke-blue-600',
        message: 'Bien',
        emoji: '👍',
      }
    }
    if (score >= 40) {
      return {
        color: 'text-amber-600',
        bg: 'bg-amber-50',
        ringColor: 'stroke-amber-600',
        message: 'Atención',
        emoji: '⚠️',
      }
    }
    return {
      color: 'text-red-600',
      bg: 'bg-red-50',
      ringColor: 'stroke-red-600',
      message: 'Crítico',
      emoji: '🚨',
    }
  }

  const config = getScoreConfig(score)
  const circumference = 2 * Math.PI * 36 // radio = 36
  const strokeDashoffset = circumference - (score / 100) * circumference

  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-24 h-24 bg-gray-200 rounded-full animate-pulse" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-32 bg-gray-200 rounded animate-pulse" />
            <div className="h-6 w-24 bg-gray-200 rounded animate-pulse" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`${config.bg} rounded-2xl p-6 border border-gray-200 shadow-sm`}>
      <div className="flex items-center gap-6">
        {/* Score Ring */}
        <div className="relative flex-shrink-0">
          <svg className="w-24 h-24 transform -rotate-90">
            {/* Background circle */}
            <circle
              cx="48"
              cy="48"
              r="36"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              className="text-gray-200"
            />
            {/* Progress circle */}
            <circle
              cx="48"
              cy="48"
              r="36"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className={`${config.ringColor} transition-all duration-1000 ease-out`}
            />
          </svg>
          
          {/* Score number */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className={`text-2xl font-bold ${config.color}`}>
              {score}
            </span>
          </div>
        </div>
        
        {/* Info */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-600 mb-1">
            Estado General
          </p>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">{config.emoji}</span>
            <h3 className={`text-2xl font-bold ${config.color}`}>
              {config.message}
            </h3>
          </div>
          
          {/* Breakdown */}
          {breakdown && (
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-gray-500">Alertas:</span>{' '}
                <span className="font-semibold text-gray-700">{breakdown.alerts}</span>
              </div>
              <div>
                <span className="text-gray-500">Producción:</span>{' '}
                <span className="font-semibold text-gray-700">{breakdown.production}</span>
              </div>
              <div>
                <span className="text-gray-500">Salud:</span>{' '}
                <span className="font-semibold text-gray-700">{breakdown.health}</span>
              </div>
              <div>
                <span className="text-gray-500">Reproducción:</span>{' '}
                <span className="font-semibold text-gray-700">{breakdown.reproduction}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
