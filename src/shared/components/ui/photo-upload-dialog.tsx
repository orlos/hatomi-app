/**
 * Photo Upload Dialog Component
 * 
 * Modal para subir y cambiar foto de perfil con preview
 */

'use client'

import { useState, useRef, ChangeEvent } from 'react'
import { Camera, Upload, X } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/components/ui/dialog'

interface PhotoUploadDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  currentPhoto?: string | null
  onSave: (photoUrl: string) => void
}

export function PhotoUploadDialog({
  open,
  onOpenChange,
  currentPhoto,
  onSave,
}: PhotoUploadDialogProps) {
  const [preview, setPreview] = useState<string | null>(currentPhoto || null)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validar tipo de archivo
    if (!file.type.startsWith('image/')) {
      alert('Por favor selecciona un archivo de imagen válido')
      return
    }

    // Validar tamaño (máximo 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('La imagen no debe superar los 5MB')
      return
    }

    setSelectedFile(file)

    // Crear preview
    const reader = new FileReader()
    reader.onloadend = () => {
      setPreview(reader.result as string)
    }
    reader.readAsDataURL(file)
  }

  const handleRemovePhoto = () => {
    setPreview(null)
    setSelectedFile(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleSave = async () => {
    if (!preview) return

    setIsLoading(true)
    try {
      // TODO: Implementar upload a S3 o servicio de storage
      // Por ahora solo simulamos el upload con delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      onSave(preview)
      onOpenChange(false)
      
      // Reset state
      setPreview(null)
      setSelectedFile(null)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    } catch (error) {
      console.error('Error uploading photo:', error)
      alert('Error al subir la foto. Por favor intenta de nuevo.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleOpenFileDialog = () => {
    fileInputRef.current?.click()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='sm:max-w-md'>
        <DialogHeader>
          <DialogTitle>Cambiar foto de perfil</DialogTitle>
          <DialogDescription>
            Sube una foto que te represente. Acepta JPG, PNG o GIF (máx. 5MB)
          </DialogDescription>
        </DialogHeader>

        <div className='space-y-4 overflow-hidden'>
          {/* Preview Area */}
          <div className='flex justify-center'>
            <div className='relative'>
              {preview ? (
                <>
                  <img
                    src={preview}
                    alt='Preview'
                    className='h-48 w-48 rounded-full object-cover shadow-lg'
                  />
                  <button
                    onClick={handleRemovePhoto}
                    className='absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-red-500 text-white shadow-lg transition-colors hover:bg-red-600'
                  >
                    <X className='h-4 w-4' />
                  </button>
                </>
              ) : (
                <div className='flex h-48 w-48 items-center justify-center rounded-full border-2 border-dashed border-gray-300 bg-gray-50'>
                  <Camera className='h-12 w-12 text-gray-400' />
                </div>
              )}
            </div>
          </div>

          {/* Upload Button */}
          <input
            ref={fileInputRef}
            type='file'
            accept='image/*'
            onChange={handleFileSelect}
            className='hidden'
          />

          <Button
            type='button'
            variant='outline'
            onClick={handleOpenFileDialog}
            className='w-full'
          >
            <Upload className='mr-2 h-4 w-4' />
            {preview ? 'Cambiar imagen' : 'Seleccionar imagen'}
          </Button>

          {/* File Info */}
          {selectedFile && (
            <div className='rounded-lg bg-green-50 p-3 text-sm'>
              <p className='truncate font-medium text-green-900' title={selectedFile.name}>
                {selectedFile.name}
              </p>
              <p className='text-green-700'>
                {(selectedFile.size / 1024).toFixed(2)} KB
              </p>
            </div>
          )}
        </div>

        <DialogFooter className='flex-col gap-2 sm:flex-row sm:gap-0'>
          <Button
            type='button'
            variant='outline'
            onClick={() => onOpenChange(false)}
            disabled={isLoading}
            className='w-full sm:w-auto'
          >
            Cancelar
          </Button>
          <Button
            type='button'
            onClick={handleSave}
            disabled={!preview || isLoading}
            className='w-full sm:w-auto'
          >
            {isLoading ? 'Guardando...' : 'Guardar foto'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
