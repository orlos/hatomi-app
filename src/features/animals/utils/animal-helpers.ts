/**
 * Animals Module - Utility Functions
 * 
 * Helper functions for animal-related operations.
 */

import { differenceInYears, differenceInMonths, format } from 'date-fns'
import { es } from 'date-fns/locale'
import type { Animal, AnimalAge } from '../types'

// ============================================
// Age Calculation
// ============================================

/**
 * Calculate animal age from birth date
 */
export function calculateAnimalAge(birthDate: string | Date): AnimalAge {
  const birth = typeof birthDate === 'string' ? new Date(birthDate) : birthDate
  const now = new Date()

  const years = differenceInYears(now, birth)
  const months = differenceInMonths(now, birth) % 12

  return { years, months }
}

/**
 * Format age as human-readable string
 */
export function formatAnimalAge(age: AnimalAge): string {
  if (age.years === 0) {
    return `${age.months} ${age.months === 1 ? 'mes' : 'meses'}`
  }

  if (age.months === 0) {
    return `${age.years} ${age.years === 1 ? 'año' : 'años'}`
  }

  return `${age.years} ${age.years === 1 ? 'año' : 'años'} ${age.months} ${
    age.months === 1 ? 'mes' : 'meses'
  }`
}

/**
 * Get formatted age from birth date
 */
export function getFormattedAge(birthDate: string | Date): string {
  const age = calculateAnimalAge(birthDate)
  return formatAnimalAge(age)
}

// ============================================
// Date Formatting
// ============================================

/**
 * Format date for display
 */
export function formatDate(date: string | Date, formatStr = 'dd/MM/yyyy'): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return format(d, formatStr, { locale: es })
}

/**
 * Format date relative to now (e.g., "Hace 2 días")
 */
export function formatRelativeDate(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  const now = new Date()
  const diffInMs = now.getTime() - d.getTime()
  const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60))
  const diffInDays = Math.floor(diffInHours / 24)
  const diffInMonths = Math.floor(diffInDays / 30)
  const diffInYears = Math.floor(diffInDays / 365)

  if (diffInHours < 1) return 'Hace menos de 1 hora'
  if (diffInHours < 24) return `Hace ${diffInHours} ${diffInHours === 1 ? 'hora' : 'horas'}`
  if (diffInDays < 30) return `Hace ${diffInDays} ${diffInDays === 1 ? 'día' : 'días'}`
  if (diffInMonths < 12) return `Hace ${diffInMonths} ${diffInMonths === 1 ? 'mes' : 'meses'}`
  return `Hace ${diffInYears} ${diffInYears === 1 ? 'año' : 'años'}`
}

// ============================================
// Identifier Helpers
// ============================================

/**
 * Normalize identifier for search (lowercase, trim)
 */
export function normalizeIdentifier(identifier: string): string {
  return identifier.toLowerCase().trim()
}

/**
 * Check if search term matches identifier or name
 */
export function matchesSearch(animal: Animal, searchTerm: string): boolean {
  if (!searchTerm) return true

  const term = searchTerm.toLowerCase().trim()
  const identifier = animal.identifier.toLowerCase()
  const name = animal.name?.toLowerCase() || ''

  return identifier.includes(term) || name.includes(term)
}

// ============================================
// Photo Helpers
// ============================================

/**
 * Get primary photo URL or placeholder
 */
export function getPrimaryPhotoUrl(animal: Animal): string | null {
  if (animal.photos.length === 0) return null
  const index = animal.primaryPhotoIndex || 0
  return animal.photos[index] || animal.photos[0] || null
}

/**
 * Get placeholder for animal without photo
 */
export function getAnimalPlaceholder(animal: Animal): string {
  // Return last 3 characters of identifier
  return animal.identifier.slice(-3).toUpperCase()
}

// ============================================
// Stats Helpers
// ============================================

/**
 * Calculate total age in months
 */
export function getTotalMonths(birthDate: string | Date): number {
  const birth = typeof birthDate === 'string' ? new Date(birthDate) : birthDate
  return differenceInMonths(new Date(), birth)
}

/**
 * Group animals by age range
 */
export function groupByAgeRange(animals: Animal[]): Record<string, number> {
  const ranges = {
    '0-6 meses': 0,
    '6-12 meses': 0,
    '1-2 años': 0,
    '2-4 años': 0,
    '4+ años': 0,
  }

  animals.forEach((animal) => {
    const months = getTotalMonths(animal.birthDate)
    
    if (months < 6) ranges['0-6 meses']++
    else if (months < 12) ranges['6-12 meses']++
    else if (months < 24) ranges['1-2 años']++
    else if (months < 48) ranges['2-4 años']++
    else ranges['4+ años']++
  })

  return ranges
}

// ============================================
// Sorting Helpers
// ============================================

/**
 * Compare function for sorting animals
 */
export function compareAnimals(
  a: Animal,
  b: Animal,
  field: 'identifier' | 'name' | 'birthDate' | 'createdAt' | 'updatedAt',
  direction: 'asc' | 'desc' = 'asc'
): number {
  let comparison = 0

  switch (field) {
    case 'identifier':
      comparison = a.identifier.localeCompare(b.identifier)
      break
    case 'name':
      comparison = (a.name || '').localeCompare(b.name || '')
      break
    case 'birthDate':
      comparison = new Date(a.birthDate).getTime() - new Date(b.birthDate).getTime()
      break
    case 'createdAt':
      comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      break
    case 'updatedAt':
      comparison = new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime()
      break
  }

  return direction === 'asc' ? comparison : -comparison
}

// ============================================
// Validation Helpers
// ============================================

/**
 * Check if identifier is valid format
 */
export function isValidIdentifier(identifier: string): boolean {
  return /^[a-zA-Z0-9-_]{1,20}$/.test(identifier)
}

/**
 * Check if date is in valid range for birth date
 */
export function isValidBirthDate(date: Date): boolean {
  const now = new Date()
  const thirtyYearsAgo = new Date()
  thirtyYearsAgo.setFullYear(thirtyYearsAgo.getFullYear() - 30)

  return date <= now && date > thirtyYearsAgo
}

// ============================================
// File Helpers
// ============================================

/**
 * Validate image file
 */
export function isValidImageFile(file: File): boolean {
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/heic']
  const maxSize = 5 * 1024 * 1024 // 5MB

  return validTypes.includes(file.type) && file.size <= maxSize
}

/**
 * Compress image file (client-side)
 */
export async function compressImage(file: File, maxWidth = 1200): Promise<File> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = (event) => {
      const img = new Image()
      img.src = event.target?.result as string
      img.onload = () => {
        const canvas = document.createElement('canvas')
        let width = img.width
        let height = img.height

        if (width > maxWidth) {
          height = (height * maxWidth) / width
          width = maxWidth
        }

        canvas.width = width
        canvas.height = height

        const ctx = canvas.getContext('2d')
        ctx?.drawImage(img, 0, 0, width, height)

        canvas.toBlob(
          (blob) => {
            if (blob) {
              const compressedFile = new File([blob], file.name, {
                type: 'image/jpeg',
                lastModified: Date.now(),
              })
              resolve(compressedFile)
            } else {
              reject(new Error('Failed to compress image'))
            }
          },
          'image/jpeg',
          0.8
        )
      }
      img.onerror = reject
    }
    reader.onerror = reject
  })
}

// ============================================
// Format Helpers
// ============================================

/**
 * Format identifier for display (uppercase)
 */
export function formatIdentifier(identifier: string): string {
  return identifier.toUpperCase()
}

/**
 * Generate thumbnail URL from S3 URL
 * (In real implementation, this would be handled by CloudFront or Lambda@Edge)
 */
export function getThumbnailUrl(url: string, size: 'small' | 'medium' = 'small'): string {
  // For now, return original URL
  // In production, append CloudFront transformation parameters
  return url
}
