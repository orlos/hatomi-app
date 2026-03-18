/**
 * Mobile Navigation Component
 * 
 * Navegación mobile con barra inferior sticky
 */

'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Beef,
  Activity,
  Bell,
  Menu,
  X,
  FileText,
  Package,
} from 'lucide-react'
import { cn } from '@/shared/utils/cn'
import { useCriticalAlerts } from '@/features/alerts/hooks'
import { Logo } from '@/shared/components/ui/logo'

const bottomNavItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Animales', href: '/animals', icon: Beef },
  { name: 'Salud', href: '/health', icon: Activity },
  { name: 'Reportes', href: '/reports', icon: FileText },
  { name: 'Alertas', href: '/alertas', icon: Bell, showBadge: true },
]

const drawerNavItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Animales', href: '/animals', icon: Beef },
  { name: 'Salud', href: '/health', icon: Activity },
  { name: 'Reproducción', href: '/reproduction', icon: Activity },
  { name: 'Leche', href: '/milk', icon: Activity },
  { name: 'Inventario', href: '/inventory', icon: Package },
  { name: 'Reportes', href: '/reports', icon: FileText },
  { name: 'Alertas', href: '/alertas', icon: Bell, showBadge: true },
]

export function MobileNav() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const pathname = usePathname()
  const companyId = 'company-1'
  
  const { data: criticalAlerts = [] } = useCriticalAlerts(companyId)
  const criticalAlertsCount = criticalAlerts.length

  return (
    <>
      {/* Mobile Header - Only visible on mobile */}
      <header className='fixed left-0 right-0 top-0 z-30 border-b bg-white md:hidden'>
        <div className='flex h-16 items-center justify-between px-4'>
          <Link href='/dashboard' className='flex items-center space-x-3'>
            <div className='w-9 h-9'>
              <Logo />
            </div>
            <div className='flex flex-col'>
              <span className='text-lg font-bold text-gray-900'>Hatomi</span>
              <span className='text-[10px] text-gray-500'>Gestión Ganadera</span>
            </div>
          </Link>
          
          <button
            onClick={() => setIsDrawerOpen(true)}
            className='flex h-10 w-10 items-center justify-center rounded-xl text-gray-600 hover:bg-gray-100'
          >
            <Menu className='h-6 w-6' />
          </button>
        </div>
      </header>

      {/* Drawer Overlay */}
      {isDrawerOpen && (
        <div
          className='fixed inset-0 z-40 bg-black/50 md:hidden'
          onClick={() => setIsDrawerOpen(false)}
        />
      )}

      {/* Drawer Menu */}
      <div
        className={cn(
          'fixed right-0 top-0 z-50 h-full w-80 transform bg-white shadow-xl transition-transform duration-300 md:hidden',
          isDrawerOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        {/* Drawer Header */}
        <div className='flex h-16 items-center justify-between border-b px-4'>
          <span className='text-lg font-semibold text-gray-900'>Menú</span>
          <button
            onClick={() => setIsDrawerOpen(false)}
            className='flex h-10 w-10 items-center justify-center rounded-xl text-gray-600 hover:bg-gray-100'
          >
            <X className='h-6 w-6' />
          </button>
        </div>

        {/* Drawer Navigation */}
        <nav className='space-y-1 p-3'>
          {drawerNavItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
            const showBadge = item.showBadge && criticalAlertsCount > 0
            
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsDrawerOpen(false)}
                className={cn(
                  'flex items-center gap-3 rounded-xl px-4 py-3 text-base font-medium transition-all',
                  isActive
                    ? 'bg-green-50 text-green-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                )}
              >
                <item.icon className='h-5 w-5' />
                <span className='flex-1'>{item.name}</span>
                {showBadge && (
                  <span className='flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1.5 text-xs font-bold text-white'>
                    {criticalAlertsCount > 99 ? '99+' : criticalAlertsCount}
                  </span>
                )}
              </Link>
            )
          })}
        </nav>
      </div>

      {/* Bottom Navigation Bar - Only visible on mobile */}
      <nav className='fixed bottom-0 left-0 right-0 z-30 border-t bg-white md:hidden'>
        <div className='flex items-center justify-around px-2 py-2 safe-area-inset-bottom'>
          {bottomNavItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
            const showBadge = item.showBadge && criticalAlertsCount > 0
            
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'relative flex min-w-[60px] flex-col items-center gap-1 rounded-xl px-3 py-2 transition-all',
                  isActive
                    ? 'text-green-600'
                    : 'text-gray-500 hover:text-gray-900'
                )}
              >
                <div className='relative'>
                  <item.icon className='h-6 w-6' />
                  {showBadge && (
                    <span className='absolute -right-2 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white'>
                      {criticalAlertsCount > 9 ? '9+' : criticalAlertsCount}
                    </span>
                  )}
                </div>
                <span className='text-[11px] font-medium'>{item.name}</span>
              </Link>
            )
          })}
        </div>
      </nav>
    </>
  )
}
