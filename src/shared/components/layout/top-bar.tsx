/**
 * Top Bar Component
 * 
 * Barra superior para desktop con breadcrumbs, búsqueda y usuario
 */

'use client'

import { useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { Search, Bell, ChevronDown, User, Settings, LogOut, Camera, HelpCircle, UserCircle } from 'lucide-react'
import { useCriticalAlerts } from '@/features/alerts/hooks'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu'
import { PhotoUploadDialog } from '@/shared/components/ui/photo-upload-dialog'

const routeNames: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/animals': 'Animales',
  '/movements': 'Movimientos',
  '/health': 'Salud',
  '/reproduction': 'Reproducción',
  '/milk': 'Leche',
  '/inventory': 'Inventario',
  '/reports': 'Reportes',
  '/alertas': 'Alertas',
  '/events': 'Eventos',
  '/farms': 'Fincas',
  '/settings': 'Configuración',
  '/profile': 'Mi Perfil',
}

export function TopBar() {
  const pathname = usePathname()
  const router = useRouter()
  const companyId = 'company-1'
  const [photoDialogOpen, setPhotoDialogOpen] = useState(false)
  const [userAvatar, setUserAvatar] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  
  const { data: criticalAlerts = [] } = useCriticalAlerts(companyId)
  const criticalAlertsCount = criticalAlerts.length

  // Get page title from pathname
  const getPageTitle = () => {
    // Buscar coincidencia exacta primero
    if (routeNames[pathname]) {
      return routeNames[pathname]
    }
    
    // Buscar coincidencia por prefijo para rutas anidadas
    const matchingRoute = Object.keys(routeNames).find(route => 
      pathname.startsWith(route) && route !== '/'
    )
    
    return matchingRoute ? routeNames[matchingRoute] : 'Hatomi'
  }

  const handleLogout = () => {
    // TODO: Implementar lógica de logout con Amplify
    console.log('Logout clicked')
    // Por ahora solo redirigir al login
    router.push('/login')
  }

  const handleProfile = () => {
    router.push('/profile')
  }

  const handleSettings = () => {
    router.push('/settings')
  }

  const handleChangePhoto = () => {
    setPhotoDialogOpen(true)
  }

  const handlePhotoSave = (photoUrl: string) => {
    setUserAvatar(photoUrl)
    // TODO: Save to backend/storage
    console.log('Photo saved:', photoUrl)
  }

  const handleHelp = () => {
    // TODO: Abrir documentación o centro de ayuda
    console.log('Help clicked')
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchTerm.trim()) {
      // Navegar a la página de animales con el término de búsqueda
      router.push(`/animals?search=${encodeURIComponent(searchTerm.trim())}`)
      setSearchTerm('')
    }
  }

  return (
    <header className='hidden border-b bg-white md:block'>
      <div className='flex h-16 items-center justify-between px-6'>
        {/* Left Section - Page Title */}
        <div className='flex items-center gap-3'>
          <h1 className='text-xl font-semibold text-gray-900'>{getPageTitle()}</h1>
        </div>

        {/* Right Section - Search & Actions */}
        <div className='flex items-center gap-3'>
          {/* Search Bar */}
          <form onSubmit={handleSearch} className='relative'>
            <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400' />
            <input
              type='text'
              placeholder='Buscar animales...'
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className='h-10 w-64 rounded-xl border border-gray-200 bg-gray-50 pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 focus:border-green-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-500/20'
            />
          </form>

          {/* Notifications Button */}
          <button 
            onClick={() => router.push('/alertas')}
            className='relative flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer'
          >
            <Bell className='h-5 w-5' />
            {criticalAlertsCount > 0 && (
              <span className='absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white'>
                {criticalAlertsCount > 9 ? '9+' : criticalAlertsCount}
              </span>
            )}
          </button>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className='flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 hover:bg-gray-50 transition-colors'>
                <div className='flex h-7 w-7 items-center justify-center rounded-full bg-green-100 overflow-hidden'>
                  {userAvatar ? (
                    <img
                      src={userAvatar}
                      alt='Usuario'
                      className='h-full w-full object-cover'
                    />
                  ) : (
                    <User className='h-4 w-4 text-green-600' />
                  )}
                </div>
                <div className='hidden text-left lg:block'>
                  <div className='text-sm font-medium text-gray-900'>Usuario</div>
                  <div className='text-xs text-gray-500'>Administrador</div>
                </div>
                <ChevronDown className='h-4 w-4 text-gray-400' />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end' className='w-56'>
              <DropdownMenuLabel className='font-normal'>
                <div className='flex flex-col space-y-1'>
                  <p className='text-sm font-medium leading-none'>Usuario</p>
                  <p className='text-xs leading-none text-gray-500'>
                    usuario@hatomi.com
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleProfile}>
                <UserCircle className='mr-2 h-4 w-4' />
                <span>Ver perfil</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleChangePhoto}>
                <Camera className='mr-2 h-4 w-4' />
                <span>Cambiar foto</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleSettings}>
                <Settings className='mr-2 h-4 w-4' />
                <span>Configuración</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleHelp}>
                <HelpCircle className='mr-2 h-4 w-4' />
                <span>Ayuda y soporte</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                onClick={handleLogout}
                className='text-red-600 focus:text-red-600 focus:bg-red-50'
              >
                <LogOut className='mr-2 h-4 w-4' />
                <span>Cerrar sesión</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Photo Upload Dialog */}
      <PhotoUploadDialog
        open={photoDialogOpen}
        onOpenChange={setPhotoDialogOpen}
        currentPhoto={userAvatar}
        onSave={handlePhotoSave}
      />
    </header>
  )
}
