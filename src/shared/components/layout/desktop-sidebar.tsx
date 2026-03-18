/**
 * Desktop Sidebar Component
 * 
 * Sidebar lateral moderno y colapsable para desktop
 */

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
  ChevronLeft,
  ChevronRight,
  FileText,
} from 'lucide-react'
import { cn } from '@/shared/utils/cn'
import { useCriticalAlerts } from '@/features/alerts/hooks'
import { Logo } from '@/shared/components/ui/logo'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, color: 'text-blue-600' },
  { name: 'Animales', href: '/animals', icon: Beef, color: 'text-amber-600' },
  { name: 'Movimientos', href: '/movements', icon: ArrowRightLeft, color: 'text-purple-600' },
  { name: 'Salud', href: '/health', icon: Activity, color: 'text-red-600' },
  { name: 'Reproducción', href: '/reproduction', icon: Heart, color: 'text-pink-600' },
  { name: 'Leche', href: '/milk', icon: Droplets, color: 'text-cyan-600' },
  { name: 'Inventario', href: '/inventory', icon: Package, color: 'text-orange-600' },
  { name: 'Reportes', href: '/reports', icon: FileText, color: 'text-indigo-600' },
  { name: 'Alertas', href: '/alertas', icon: Bell, showBadge: true, color: 'text-yellow-600' },
  { name: 'Eventos', href: '/events', icon: Calendar, color: 'text-green-600' },
  { name: 'Fincas', href: '/farms', icon: MapPin, color: 'text-teal-600' },
]

interface DesktopSidebarProps {
  collapsed: boolean
  onToggleCollapse: () => void
}

export function DesktopSidebar({ collapsed, onToggleCollapse }: DesktopSidebarProps) {
  const pathname = usePathname()
  const companyId = 'company-1'
  
  const { data: criticalAlerts = [] } = useCriticalAlerts(companyId)
  const criticalAlertsCount = criticalAlerts.length

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-30 hidden h-screen flex-col border-r bg-white transition-all duration-300 md:flex',
        collapsed ? 'w-20' : 'w-64'
      )}
    >
      {/* Logo Section */}
      <div className='flex h-16 items-center justify-between border-b px-4'>
        {!collapsed && (
          <Link href='/dashboard' className='flex items-center space-x-3'>
            <div className='w-9 h-9'>
              <Logo />
            </div>
            <div className='flex flex-col'>
              <span className='text-lg font-bold text-gray-900'>Hatomi</span>
              <span className='text-[10px] text-gray-500'>Gestión Ganadera</span>
            </div>
          </Link>
        )}
        
        {collapsed && (
          <Link href='/dashboard' className='flex w-full justify-center'>
            <div className='w-9 h-9'>
              <Logo />
            </div>
          </Link>
        )}
      </div>

      {/* Navigation Links */}
      <nav className='flex-1 space-y-1 overflow-y-auto p-3 scrollbar-thin scrollbar-thumb-gray-300'>
        {navigation.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
          const showBadge = item.showBadge && criticalAlertsCount > 0
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all',
                isActive
                  ? 'bg-green-50 text-green-700 shadow-sm'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              )}
              title={collapsed ? item.name : undefined}
            >
              {/* Active Indicator */}
              {isActive && (
                <div className='absolute left-0 h-8 w-1 rounded-r-full bg-green-600' />
              )}
              
              {/* Icon */}
              <item.icon 
                className={cn(
                  'h-5 w-5 flex-shrink-0 transition-colors',
                  isActive ? 'text-green-600' : item.color
                )} 
              />
              
              {/* Label */}
              {!collapsed && (
                <span className='flex-1'>{item.name}</span>
              )}
              
              {/* Badge */}
              {!collapsed && showBadge && (
                <span className='flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1.5 text-[10px] font-bold text-white animate-pulse'>
                  {criticalAlertsCount > 99 ? '99+' : criticalAlertsCount}
                </span>
              )}
              
              {/* Collapsed Badge */}
              {collapsed && showBadge && (
                <span className='absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white animate-pulse'>
                  {criticalAlertsCount > 9 ? '9+' : criticalAlertsCount}
                </span>
              )}
              
              {/* Tooltip on hover when collapsed */}
              {collapsed && (
                <div className='pointer-events-none absolute left-full top-1/2 ml-2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-gray-900 px-3 py-1.5 text-xs text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100'>
                  {item.name}
                </div>
              )}
            </Link>
          )
        })}
      </nav>

      {/* Settings at bottom */}
      <div className='border-t p-3'>
        <Link
          href='/settings'
          className={cn(
            'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all',
            pathname === '/settings'
              ? 'bg-green-50 text-green-700'
              : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
          )}
          title={collapsed ? 'Configuración' : undefined}
        >
          <Settings className='h-5 w-5 flex-shrink-0' />
          {!collapsed && <span>Configuración</span>}
          
          {collapsed && (
            <div className='pointer-events-none absolute left-full top-1/2 ml-2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-gray-900 px-3 py-1.5 text-xs text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100'>
              Configuración
            </div>
          )}
        </Link>
      </div>

      {/* Collapse Toggle Button */}
      <div className='border-t p-3'>
        <button
          onClick={onToggleCollapse}
          className={cn(
            'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-600 transition-all hover:bg-gray-50 hover:text-gray-900',
            collapsed && 'justify-center'
          )}
          title={collapsed ? 'Expandir menú' : 'Contraer menú'}
        >
          {collapsed ? (
            <ChevronRight className='h-5 w-5' />
          ) : (
            <>
              <ChevronLeft className='h-5 w-5' />
              <span>Contraer</span>
            </>
          )}
        </button>
      </div>
    </aside>
  )
}
