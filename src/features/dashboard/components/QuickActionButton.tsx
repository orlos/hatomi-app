/**
 * Quick Action Button Component
 * 
 * Botón premium para acciones rápidas
 */

'use client'

import Link from 'next/link'

interface QuickActionButtonProps {
  label: string
  emoji: string
  href: string
  color: string
}

export function QuickActionButton({ label, emoji, href, color }: QuickActionButtonProps) {
  return (
    <Link
      href={href}
      className={`
        ${color}
        rounded-2xl p-5
        transition-all duration-200
        hover:shadow-lg hover:scale-105
        active:scale-95
        flex flex-col items-center justify-center
        text-center gap-2
        min-h-[120px]
      `}
    >
      <span className="text-4xl">{emoji}</span>
      <span className="text-sm font-semibold text-gray-900 leading-tight">
        {label}
      </span>
    </Link>
  )
}

/**
 * Grid container para quick actions
 */
export function QuickActionsGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
      {children}
    </div>
  )
}
