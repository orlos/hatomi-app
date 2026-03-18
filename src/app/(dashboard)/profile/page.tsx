/**
 * Profile Page
 * 
 * Página de perfil del usuario
 */

'use client'

import { useState } from 'react'
import { Camera, Mail, Phone, MapPin, Calendar, Building, Shield } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import { Card } from '@/shared/components/ui/card'
import { PhotoUploadDialog } from '@/shared/components/ui/photo-upload-dialog'

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [photoDialogOpen, setPhotoDialogOpen] = useState(false)
  const [userAvatar, setUserAvatar] = useState<string | null>(null)

  // Mock user data - TODO: Replace with real user data from auth
  const user = {
    name: 'Usuario',
    email: 'usuario@hatomi.com',
    role: 'Administrador',
    phone: '+593 99 123 4567',
    location: 'Ecuador',
    joinDate: 'Enero 2024',
    company: 'Hatomi Ganadera',
  }

  const handlePhotoUpload = () => {
    setPhotoDialogOpen(true)
  }

  const handlePhotoSave = (photoUrl: string) => {
    setUserAvatar(photoUrl)
    // TODO: Save to backend/storage
    console.log('Photo saved:', photoUrl)
  }

  const handleSaveProfile = () => {
    // TODO: Implement save profile
    setIsEditing(false)
    console.log('Save profile')
  }

  return (
    <div className='min-h-screen bg-gray-50 p-6'>
      <div className='mx-auto max-w-4xl space-y-6'>
        {/* Header */}
        <div className='flex items-center justify-between'>
          <div>
            <h1 className='text-3xl font-bold text-gray-900'>Mi Perfil</h1>
            <p className='mt-1 text-sm text-gray-500'>
              Gestiona tu información personal y preferencias
            </p>
          </div>
          {!isEditing ? (
            <Button onClick={() => setIsEditing(true)}>
              Editar perfil
            </Button>
          ) : (
            <div className='flex gap-2'>
              <Button
                variant='outline'
                onClick={() => setIsEditing(false)}
              >
                Cancelar
              </Button>
              <Button onClick={handleSaveProfile}>
                Guardar cambios
              </Button>
            </div>
          )}
        </div>

        {/* Profile Card */}
        <Card className='overflow-hidden'>
          {/* Cover Image */}
          <div className='h-32 bg-gradient-to-r from-green-500 to-green-600' />
          
          {/* Profile Content */}
          <div className='px-6 pb-6'>
            {/* Avatar */}
            <div className='relative -mt-16 mb-4'>
              <div className='inline-block'>
                <div className='relative'>
                  <div className='flex h-32 w-32 items-center justify-center rounded-full border-4 border-white bg-green-100 text-green-600 shadow-lg'>
                    {userAvatar ? (
                      <img
                        src={userAvatar}
                        alt={user.name}
                        className='h-full w-full rounded-full object-cover'
                      />
                    ) : (
                      <span className='text-4xl font-bold'>
                        {user.name.charAt(0)}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={handlePhotoUpload}
                    className='absolute bottom-0 right-0 flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-green-600 text-white shadow-lg transition-colors hover:bg-green-700'
                  >
                    <Camera className='h-5 w-5' />
                  </button>
                </div>
              </div>
            </div>

            {/* User Info */}
            <div className='space-y-1'>
              <h2 className='text-2xl font-bold text-gray-900'>{user.name}</h2>
              <div className='flex items-center gap-2 text-sm text-gray-500'>
                <Shield className='h-4 w-4' />
                <span>{user.role}</span>
              </div>
            </div>

            {/* Details Grid */}
            <div className='mt-6 grid gap-4 sm:grid-cols-2'>
              {/* Email */}
              <div className='flex items-start gap-3 rounded-lg border border-gray-200 bg-gray-50 p-4'>
                <Mail className='mt-0.5 h-5 w-5 text-gray-400' />
                <div>
                  <p className='text-xs font-medium text-gray-500'>Email</p>
                  {isEditing ? (
                    <input
                      type='email'
                      defaultValue={user.email}
                      className='mt-1 w-full rounded border border-gray-300 px-2 py-1 text-sm'
                    />
                  ) : (
                    <p className='mt-1 text-sm font-medium text-gray-900'>
                      {user.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Phone */}
              <div className='flex items-start gap-3 rounded-lg border border-gray-200 bg-gray-50 p-4'>
                <Phone className='mt-0.5 h-5 w-5 text-gray-400' />
                <div>
                  <p className='text-xs font-medium text-gray-500'>Teléfono</p>
                  {isEditing ? (
                    <input
                      type='tel'
                      defaultValue={user.phone}
                      className='mt-1 w-full rounded border border-gray-300 px-2 py-1 text-sm'
                    />
                  ) : (
                    <p className='mt-1 text-sm font-medium text-gray-900'>
                      {user.phone}
                    </p>
                  )}
                </div>
              </div>

              {/* Location */}
              <div className='flex items-start gap-3 rounded-lg border border-gray-200 bg-gray-50 p-4'>
                <MapPin className='mt-0.5 h-5 w-5 text-gray-400' />
                <div>
                  <p className='text-xs font-medium text-gray-500'>Ubicación</p>
                  {isEditing ? (
                    <input
                      type='text'
                      defaultValue={user.location}
                      className='mt-1 w-full rounded border border-gray-300 px-2 py-1 text-sm'
                    />
                  ) : (
                    <p className='mt-1 text-sm font-medium text-gray-900'>
                      {user.location}
                    </p>
                  )}
                </div>
              </div>

              {/* Join Date */}
              <div className='flex items-start gap-3 rounded-lg border border-gray-200 bg-gray-50 p-4'>
                <Calendar className='mt-0.5 h-5 w-5 text-gray-400' />
                <div>
                  <p className='text-xs font-medium text-gray-500'>
                    Miembro desde
                  </p>
                  <p className='mt-1 text-sm font-medium text-gray-900'>
                    {user.joinDate}
                  </p>
                </div>
              </div>

              {/* Company */}
              <div className='flex items-start gap-3 rounded-lg border border-gray-200 bg-gray-50 p-4 sm:col-span-2'>
                <Building className='mt-0.5 h-5 w-5 text-gray-400' />
                <div>
                  <p className='text-xs font-medium text-gray-500'>Empresa</p>
                  {isEditing ? (
                    <input
                      type='text'
                      defaultValue={user.company}
                      className='mt-1 w-full rounded border border-gray-300 px-2 py-1 text-sm'
                    />
                  ) : (
                    <p className='mt-1 text-sm font-medium text-gray-900'>
                      {user.company}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Additional Sections */}
        <div className='grid gap-6 md:grid-cols-2'>
          {/* Security Card */}
          <Card className='p-6'>
            <h3 className='text-lg font-semibold text-gray-900'>Seguridad</h3>
            <p className='mt-1 text-sm text-gray-500'>
              Gestiona tu contraseña y configuración de seguridad
            </p>
            <Button variant='outline' className='mt-4 w-full'>
              Cambiar contraseña
            </Button>
          </Card>

          {/* Notifications Card */}
          <Card className='p-6'>
            <h3 className='text-lg font-semibold text-gray-900'>
              Notificaciones
            </h3>
            <p className='mt-1 text-sm text-gray-500'>
              Configura tus preferencias de notificaciones
            </p>
            <Button variant='outline' className='mt-4 w-full'>
              Configurar
            </Button>
          </Card>
        </div>
      </div>

      {/* Photo Upload Dialog */}
      <PhotoUploadDialog
        open={photoDialogOpen}
        onOpenChange={setPhotoDialogOpen}
        currentPhoto={userAvatar}
        onSave={handlePhotoSave}
      />
    </div>
  )
}
