/**
 * Animals Module - Mutation Hooks
 * 
 * Custom hooks for creating, updating, and deleting animals.
 */

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import type {
  Animal,
  CreateAnimalDTO,
  UpdateAnimalDTO,
  UpdateAnimalStatusDTO,
} from '../types'
import * as animalService from '../services/animal-service'
import { animalKeys } from './use-animals'

// ============================================
// useCreateAnimal - Create new animal
// ============================================

export function useCreateAnimal() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateAnimalDTO) => animalService.createAnimal(data),
    onSuccess: (newAnimal) => {
      // Invalidate animals list to refetch
      queryClient.invalidateQueries({ queryKey: animalKeys.lists() })
      queryClient.invalidateQueries({ queryKey: animalKeys.stats() })

      // Optionally set the new animal in cache
      queryClient.setQueryData(animalKeys.detail(newAnimal.id), newAnimal)

      toast.success('Animal creado exitosamente', {
        description: `${newAnimal.identifier} ha sido registrado`,
      })
    },
    onError: (error: Error) => {
      console.error('Error creating animal:', error)
      toast.error('Error al crear animal', {
        description: error.message || 'Intenta nuevamente',
      })
    },
  })
}

// ============================================
// useUpdateAnimal - Update animal info
// ============================================

export function useUpdateAnimal() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateAnimalDTO }) =>
      animalService.updateAnimal(id, data),
    onMutate: async ({ id, data }) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: animalKeys.detail(id) })

      // Snapshot previous value
      const previousAnimal = queryClient.getQueryData<Animal>(
        animalKeys.detail(id)
      )

      // Optimistically update
      if (previousAnimal) {
        queryClient.setQueryData<Animal>(animalKeys.detail(id), {
          ...previousAnimal,
          ...data,
          updatedAt: new Date().toISOString(),
        })
      }

      return { previousAnimal }
    },
    onSuccess: (updatedAnimal, { id }) => {
      // Update cache with server data
      queryClient.setQueryData(animalKeys.detail(id), updatedAnimal)

      // Invalidate lists
      queryClient.invalidateQueries({ queryKey: animalKeys.lists() })

      toast.success('Animal actualizado', {
        description: `${updatedAnimal.identifier} ha sido actualizado`,
      })
    },
    onError: (error: Error, { id }, context) => {
      // Rollback on error
      if (context?.previousAnimal) {
        queryClient.setQueryData(animalKeys.detail(id), context.previousAnimal)
      }

      console.error('Error updating animal:', error)
      toast.error('Error al actualizar animal', {
        description: error.message || 'Intenta nuevamente',
      })
    },
  })
}

// ============================================
// useUpdateAnimalStatus - Update status
// ============================================

export function useUpdateAnimalStatus() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateAnimalStatusDTO }) =>
      animalService.updateAnimalStatus(id, data),
    onSuccess: (updatedAnimal, { id }) => {
      // Update cache
      queryClient.setQueryData(animalKeys.detail(id), updatedAnimal)

      // Invalidate lists and stats
      queryClient.invalidateQueries({ queryKey: animalKeys.lists() })
      queryClient.invalidateQueries({ queryKey: animalKeys.stats() })

      toast.success('Estado actualizado', {
        description: `${updatedAnimal.identifier} ahora está ${updatedAnimal.status}`,
      })
    },
    onError: (error: Error) => {
      console.error('Error updating animal status:', error)
      toast.error('Error al actualizar estado', {
        description: error.message || 'Intenta nuevamente',
      })
    },
  })
}

// ============================================
// useDeleteAnimal - Delete animal
// ============================================

export function useDeleteAnimal() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => animalService.deleteAnimal(id),
    onSuccess: (_, id) => {
      // Remove from cache
      queryClient.removeQueries({ queryKey: animalKeys.detail(id) })

      // Invalidate lists and stats
      queryClient.invalidateQueries({ queryKey: animalKeys.lists() })
      queryClient.invalidateQueries({ queryKey: animalKeys.stats() })

      toast.success('Animal eliminado', {
        description: 'El animal ha sido eliminado del sistema',
      })
    },
    onError: (error: Error) => {
      console.error('Error deleting animal:', error)
      toast.error('Error al eliminar animal', {
        description: error.message || 'Intenta nuevamente',
      })
    },
  })
}
