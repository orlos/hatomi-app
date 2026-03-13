/**
 * AlertBadge Component
 * 
 * Badge contador de alertas con animación pulsante
 */

'use client'

import { useEffect, useState } from 'react'
import type { AlertSeverity } from '@/features/alerts/types'
import { AlertSeverity as ASev } from '@/features/alerts/types'

interface AlertBadgeProps {
  count: number
  severity?: AlertSeverity  // Muestra el color de la severidad más alta
  pulse?: boolean           // Animación pulsante si hay urgentes
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function AlertBadge({
  count,
  severity = ASev.INFO,
  pulse = false,
  size = 'md',
  className = '',
}: AlertBadgeProps) {
  const [isAnimating, setIsAnimating] = useState(false)
  
  // Trigger animation cuando count cambia
  useEffect(() => {
    if (count > 0) {
      setIsAnimating(true)
      const timer = setTimeout(() => setIsAnimating(false), 500)
      return () => clearTimeout(timer)
    }
    return undefined
  }, [count])
  
  if (count === 0) return null
  
  // Colores según severidad
  const bgColor = {
    [ASev.URGENT]: 'bg-red-500',
    [ASev.CRITICAL]: 'bg-orange-500',
    [ASev.WARNING]: 'bg-yellow-500',
    [ASev.INFO]: 'bg-blue-500',
  }[severity]
  
  // Tamaños
  const badgeSize = {
    sm: 'h-4 min-w-[16px] text-[9px]',
    md: 'h-5 min-w-[20px] text-[10px]',
    lg: 'h-6 min-w-[24px] text-xs',
  }[size]
  
  return (
    <span
      className={`
        inline-flex items-center justify-center
        ${badgeSize} px-1.5
        rounded-full
        ${bgColor}
        text-white font-bold
        shadow-sm
        ${isAnimating ? 'animate-[scale_0.3s_ease-in-out]' : ''}
        ${pulse ? 'animate-pulse' : ''}
        ${className}
      `}
      style={{
        animation: isAnimating ? 'scaleUp 0.3s ease-in-out' : undefined,
      }}
    >
      {count > 99 ? '99+' : count}
      
      <style jsx>{`
        @keyframes scaleUp {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.2); }
        }
      `}</style>
    </span>
  )
}
