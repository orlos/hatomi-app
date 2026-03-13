/**
 * Photo Picker Component
 * 
 * Image picker with preview and compression
 */

'use client'

import { useState, useRef } from 'react'
import { Camera, X } from 'lucide-react'
import Image from 'next/image'
import { compressImage } from '../utils/animal-helpers'

interface PhotoPickerProps {
  photos: File[]
  onChange: (photos: File[]) => void
  maxPhotos?: number
  maxSizeMB?: number
}

export function PhotoPicker({
  photos,
  onChange,
  maxPhotos = 3,
  maxSizeMB = 5,
}: PhotoPickerProps) {
  const [previews, setPreviews] = useState<string[]>([])
  const [isCompressing, setIsCompressing] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return

    // Check if we're at max capacity
    if (photos.length >= maxPhotos) {
      alert(`Máximo ${maxPhotos} fotos permitidas`)
      return
    }

    // Calculate how many we can add
    const availableSlots = maxPhotos - photos.length
    const filesToAdd = files.slice(0, availableSlots)

    setIsCompressing(true)

    try {
      // Compress images
      const compressedFiles = await Promise.all(
        filesToAdd.map(async (file) => {
          // Check file size
          const sizeMB = file.size / (1024 * 1024)
          if (sizeMB > maxSizeMB) {
            alert(`La foto ${file.name} excede ${maxSizeMB}MB`)
            return null
          }

          // Check file type
          if (!file.type.startsWith('image/')) {
            alert(`${file.name} no es una imagen válida`)
            return null
          }

          // Compress
          try {
            return await compressImage(file, 1200)
          } catch (error) {
            console.error('Error compressing image:', error)
            return file // Return original if compression fails
          }
        })
      )

      // Filter out nulls
      const validFiles = compressedFiles.filter((f): f is File => f !== null)

      if (validFiles.length > 0) {
        // Update photos
        const newPhotos = [...photos, ...validFiles]
        onChange(newPhotos)

        // Generate previews
        const newPreviews = await Promise.all(
          validFiles.map(
            (file) =>
              new Promise<string>((resolve) => {
                const reader = new FileReader()
                reader.onloadend = () => resolve(reader.result as string)
                reader.readAsDataURL(file)
              })
          )
        )
        setPreviews([...previews, ...newPreviews])
      }
    } finally {
      setIsCompressing(false)
      // Reset input
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const handleRemove = (index: number) => {
    const newPhotos = photos.filter((_, i) => i !== index)
    const newPreviews = previews.filter((_, i) => i !== index)
    onChange(newPhotos)
    setPreviews(newPreviews)
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="space-y-3">
      {/* Preview Grid */}
      {previews.length > 0 && (
        <div className="grid grid-cols-3 gap-3">
          {previews.map((preview, index) => (
            <div
              key={index}
              className="group relative aspect-square overflow-hidden rounded-lg border-2 border-gray-200"
            >
              <Image
                src={preview}
                alt={`Preview ${index + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, 200px"
              />
              <button
                type="button"
                onClick={() => handleRemove(index)}
                className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white opacity-0 transition-opacity group-hover:opacity-100"
              >
                <X className="h-4 w-4" />
              </button>
              {index === 0 && (
                <div className="absolute bottom-1 left-1 rounded bg-primary-500 px-2 py-0.5 text-xs font-medium text-white">
                  Principal
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Add Photo Button */}
      {photos.length < maxPhotos && (
        <button
          type="button"
          onClick={handleClick}
          disabled={isCompressing}
          className="flex w-full items-center justify-center gap-3 rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-8 transition-all hover:border-primary-400 hover:bg-primary-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileSelect}
            className="hidden"
          />
          {isCompressing ? (
            <>
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary-200 border-t-primary-500" />
              <span className="text-sm text-gray-600">Comprimiendo...</span>
            </>
          ) : (
            <>
              <div className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-200">
                  <Camera className="h-6 w-6 text-gray-500" />
                </div>
                <p className="mt-2 text-sm font-medium text-gray-700">
                  {photos.length === 0
                    ? 'Agregar fotos'
                    : `Agregar más (${maxPhotos - photos.length} disponibles)`}
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  JPG, PNG o HEIC • Máx {maxSizeMB}MB • Hasta {maxPhotos} fotos
                </p>
              </div>
            </>
          )}
        </button>
      )}

      {/* Info */}
      {photos.length > 0 && (
        <p className="text-xs text-muted-foreground">
          💡 La primera foto será la principal. Arrastra para reordenar (próximamente).
        </p>
      )}
    </div>
  )
}
