'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Beef, ArrowRightLeft, Calendar, Menu } from 'lucide-react'
import { cn } from '@/shared/utils/cn'

const navigation = [
  { name: 'Inicio', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Animales', href: '/animals', icon: Beef },
  { name: 'Movimientos', href: '/movements', icon: ArrowRightLeft },
  { name: 'Eventos', href: '/events', icon: Calendar },
  { name: 'Más', href: '/settings', icon: Menu },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t bg-background">
      <div className="grid h-16 grid-cols-5">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex flex-col items-center justify-center space-y-1',
                isActive
                  ? 'text-primary-600'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <item.icon className="h-5 w-5" />
              <span className="text-xs font-medium">{item.name}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
