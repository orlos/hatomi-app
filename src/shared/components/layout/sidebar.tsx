'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Beef,
  ArrowRightLeft,
  Activity,
  Heart,
  Droplets,
  Package,
  Bell,
  Calendar,
  MapPin,
  Settings,
  X,
} from 'lucide-react'
import { cn } from '@/shared/utils/cn'
import { useCriticalAlerts } from '@/features/alerts/hooks'
import { useUser } from '@/features/auth/hooks/use-user'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Animales', href: '/animals', icon: Beef },
  { name: 'Movimientos', href: '/movements', icon: ArrowRightLeft },
  { name: 'Salud', href: '/health', icon: Activity },
  { name: 'Reproducción', href: '/reproduction', icon: Heart },
  { name: 'Leche', href: '/milk', icon: Droplets },
  { name: 'Inventario', href: '/inventory', icon: Package },
  { name: 'Alertas', href: '/alertas', icon: Bell, showBadge: true },
  { name: 'Eventos', href: '/events', icon: Calendar },
  { name: 'Fincas', href: '/farms', icon: MapPin },
  { name: 'Configuración', href: '/settings', icon: Settings },
]

interface SidebarProps {
  onClose?: () => void
}

export function Sidebar({ onClose }: SidebarProps) {
  const pathname = usePathname()
  useUser() // Initialize user context
  const companyId = 'company-1' // TODO: Get from currentUser when available
  
  // Get critical alerts count for badge
  const { data: criticalAlerts = [] } = useCriticalAlerts(companyId)
  const criticalAlertsCount = criticalAlerts.length

  return (
    <aside className="flex h-screen flex-col border-r bg-background">
      {/* Mobile close button */}
      {onClose && (
        <div className="flex h-14 items-center justify-between border-b px-4 md:hidden">
          <span className="text-lg font-bold">Menú</span>
          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-muted"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      )}

      <nav className="flex-1 space-y-1 p-4">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          const showBadge = item.showBadge && criticalAlertsCount > 0
          
          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={onClose}
              className={cn(
                'flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary-100 text-primary-900'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <div className="flex items-center space-x-3">
                <item.icon className="h-5 w-5" />
                <span>{item.name}</span>
              </div>
              
              {showBadge && (
                <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1.5 text-[10px] font-bold text-white animate-pulse">
                  {criticalAlertsCount > 99 ? '99+' : criticalAlertsCount}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      <div className="border-t p-4">
        <p className="text-xs text-muted-foreground">
          Hatomi v0.1.0
        </p>
      </div>
    </aside>
  )
}
