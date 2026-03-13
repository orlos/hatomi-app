/**
 * Animals Module - Type Definitions
 * 
 * Complete type system for the Animals feature.
 * Includes all entities, enums, and utility types.
 */

// ============================================
// Enums
// ============================================

export enum AnimalStatus {
  Active = 'active',
  Sold = 'sold',
  Dead = 'dead',
  Culled = 'culled',
  Transferred = 'transferred',
}

export enum AnimalSex {
  Male = 'male',
  Female = 'female',
}

export enum AnimalSpecies {
  Bovine = 'bovine',
}

export enum AnimalOrigin {
  Born = 'born',
  Purchased = 'purchased',
}

// ============================================
// Main Animal Type
// ============================================

export interface Animal {
  // Identification
  id: string
  companyId: string
  identifier: string
  name?: string

  // Biology
  species: AnimalSpecies
  breed?: string
  sex: AnimalSex
  birthDate: string // ISO date string

  // Location
  currentFarmId: string
  currentPastureId?: string
  currentHerdId?: string
  lastLocationUpdate: string // ISO date string

  // Genealogy
  motherId?: string
  fatherId?: string
  origin: AnimalOrigin
  acquisitionDate?: string // ISO date string (if purchased)

  // Status
  status: AnimalStatus
  statusChangedAt: string // ISO date string
  statusReason?: string

  // Multimedia
  photos: string[] // S3 URLs
  primaryPhotoIndex: number

  // Metadata
  createdAt: string
  updatedAt: string
  createdBy: string
  notes?: string
}

// ============================================
// Related Entities
// ============================================

export interface Farm {
  id: string
  name: string
  code?: string
  address?: string
  totalArea?: number
  companyId: string
}

export interface Pasture {
  id: string
  name: string
  farmId: string
  area?: number
  capacity?: number
  companyId: string
}

export interface Herd {
  id: string
  name: string
  type?: string
  companyId: string
}

// ============================================
// DTOs (Data Transfer Objects)
// ============================================

export interface CreateAnimalDTO {
  identifier: string
  name?: string
  species: AnimalSpecies
  breed?: string
  sex: AnimalSex
  birthDate: string
  currentFarmId: string
  currentPastureId?: string
  currentHerdId?: string
  motherId?: string
  fatherId?: string
  origin: AnimalOrigin
  acquisitionDate?: string
  photos?: string[]
  notes?: string
}

export interface UpdateAnimalDTO {
  identifier?: string
  name?: string
  breed?: string
  currentFarmId?: string
  currentPastureId?: string
  currentHerdId?: string
  notes?: string
  photos?: string[]
  primaryPhotoIndex?: number
}

export interface UpdateAnimalStatusDTO {
  status: AnimalStatus
  statusReason?: string
}

// ============================================
// API Response Types
// ============================================

export interface AnimalListResponse {
  items: Animal[]
  nextToken?: string
  total?: number
}

export interface AnimalWithRelations extends Animal {
  farm?: Farm
  pasture?: Pasture
  herd?: Herd
  mother?: Animal
  father?: Animal
}

// ============================================
// Filter & Sort Types
// ============================================

export interface AnimalFilters {
  search?: string
  sex?: AnimalSex
  status?: AnimalStatus
  farmId?: string
  pastureId?: string
  herdId?: string
  breed?: string
  minAge?: number
  maxAge?: number
}

export type AnimalSortField = 
  | 'identifier' 
  | 'name' 
  | 'birthDate' 
  | 'createdAt'
  | 'updatedAt'

export type SortDirection = 'asc' | 'desc'

export interface AnimalSort {
  field: AnimalSortField
  direction: SortDirection
}

// ============================================
// UI State Types
// ============================================

export interface AnimalCardProps {
  animal: Animal
  onClick?: () => void
  isSelected?: boolean
  showFarm?: boolean
}

export interface AnimalFormStep {
  id: string
  title: string
  isValid: boolean
  isOptional?: boolean
}

export interface AnimalFormData {
  // Step 1: Identification
  identifier: string
  name?: string
  photos?: File[]

  // Step 2: Basic Info
  sex?: AnimalSex
  birthDate?: Date
  breed?: string
  origin?: AnimalOrigin
  acquisitionDate?: Date

  // Step 3: Location
  currentFarmId?: string
  currentPastureId?: string
  currentHerdId?: string

  // Step 4: Genealogy (optional)
  motherId?: string
  fatherId?: string

  // Additional
  notes?: string
}

// ============================================
// Utility Types
// ============================================

export type AnimalAge = {
  years: number
  months: number
}

export interface AnimalStatistics {
  totalAnimals: number
  activeAnimals: number
  maleCount: number
  femaleCount: number
  averageAge: number
  recentlyAdded: number
}

// ============================================
// Breed Catalog
// ============================================

export const CATTLE_BREEDS = [
  'Holstein',
  'Angus',
  'Brahman',
  'Hereford',
  'Simmental',
  'Charolais',
  'Gyr',
  'Nelore',
  'Guzerat',
  'Jersey',
  'Brown Swiss',
  'Limousin',
  'Brangus',
  'Beefmaster',
  'Santa Gertrudis',
  'Mestizo',
  'Criollo',
  'Otro',
] as const

export type CattleBreed = typeof CATTLE_BREEDS[number]

// ============================================
// Status Labels & Colors
// ============================================

export const ANIMAL_STATUS_LABELS: Record<AnimalStatus, string> = {
  [AnimalStatus.Active]: 'Activo',
  [AnimalStatus.Sold]: 'Vendido',
  [AnimalStatus.Dead]: 'Muerto',
  [AnimalStatus.Culled]: 'Descartado',
  [AnimalStatus.Transferred]: 'Transferido',
}

export const ANIMAL_STATUS_COLORS: Record<AnimalStatus, {
  bg: string
  text: string
  border: string
  dot: string
}> = {
  [AnimalStatus.Active]: {
    bg: 'bg-green-100',
    text: 'text-green-800',
    border: 'border-green-300',
    dot: 'bg-green-500',
  },
  [AnimalStatus.Sold]: {
    bg: 'bg-blue-100',
    text: 'text-blue-800',
    border: 'border-blue-300',
    dot: 'bg-blue-500',
  },
  [AnimalStatus.Dead]: {
    bg: 'bg-gray-100',
    text: 'text-gray-800',
    border: 'border-gray-300',
    dot: 'bg-gray-500',
  },
  [AnimalStatus.Culled]: {
    bg: 'bg-orange-100',
    text: 'text-orange-800',
    border: 'border-orange-300',
    dot: 'bg-orange-500',
  },
  [AnimalStatus.Transferred]: {
    bg: 'bg-purple-100',
    text: 'text-purple-800',
    border: 'border-purple-300',
    dot: 'bg-purple-500',
  },
}

export const ANIMAL_SEX_LABELS: Record<AnimalSex, string> = {
  [AnimalSex.Male]: 'Macho',
  [AnimalSex.Female]: 'Hembra',
}

export const ANIMAL_ORIGIN_LABELS: Record<AnimalOrigin, string> = {
  [AnimalOrigin.Born]: 'Nacido en finca',
  [AnimalOrigin.Purchased]: 'Comprado',
}
