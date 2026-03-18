/**
 * New Diagnosis Page
 * 
 * Página para registrar un nuevo diagnóstico de preñez
 */

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Save } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/shared/components/ui/button'
import { Card } from '@/shared/components/ui/card'

export default function NewDiagnosisPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // TODO: Implement diagnosis creation
    console.log('Creating diagnosis...')

    setTimeout(() => {
      setIsLoading(false)
      router.push('/reproduction/diagnoses')
    }, 1000)
  }

  return (
    <div className='min-h-screen bg-gray-50 p-6'>
      <div className='mx-auto max-w-4xl space-y-6'>
        {/* Header */}
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-4'>
            <Link
              href='/reproduction/diagnoses'
              className='flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-600 transition-colors hover:bg-gray-50'
            >
              <ArrowLeft className='h-5 w-5' />
            </Link>
            <div>
              <h1 className='text-3xl font-bold text-gray-900'>
                Nuevo Diagnóstico de Preñez
              </h1>
              <p className='mt-1 text-sm text-gray-500'>
                Registra el diagnóstico de preñez de una hembra
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <Card className='p-6'>
            <div className='space-y-6'>
              {/* Animal Selection */}
              <div>
                <label className='block text-sm font-medium text-gray-700'>
                  Animal
                </label>
                <select
                  required
                  className='mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20'
                >
                  <option value=''>Selecciona un animal</option>
                  <option value='1'>Margarita - #001</option>
                  <option value='2'>Luna - #002</option>
                  <option value='3'>Rosa - #003</option>
                </select>
              </div>

              {/* Diagnosis Date */}
              <div>
                <label className='block text-sm font-medium text-gray-700'>
                  Fecha del diagnóstico
                </label>
                <input
                  type='date'
                  required
                  className='mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20'
                />
              </div>

              {/* Result */}
              <div>
                <label className='block text-sm font-medium text-gray-700'>
                  Resultado
                </label>
                <select
                  required
                  className='mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20'
                >
                  <option value=''>Selecciona el resultado</option>
                  <option value='positive'>Preñada</option>
                  <option value='negative'>Vacía</option>
                  <option value='doubtful'>Dudoso</option>
                </select>
              </div>

              {/* Method */}
              <div>
                <label className='block text-sm font-medium text-gray-700'>
                  Método
                </label>
                <select
                  required
                  className='mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20'
                >
                  <option value=''>Selecciona el método</option>
                  <option value='palpation'>Palpación rectal</option>
                  <option value='ultrasound'>Ecografía</option>
                  <option value='blood_test'>Análisis de sangre</option>
                </select>
              </div>

              {/* Days Pregnant */}
              <div>
                <label className='block text-sm font-medium text-gray-700'>
                  Días de gestación (estimado)
                </label>
                <input
                  type='number'
                  min='0'
                  max='285'
                  placeholder='Ej: 60'
                  className='mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20'
                />
              </div>

              {/* Veterinarian */}
              <div>
                <label className='block text-sm font-medium text-gray-700'>
                  Veterinario
                </label>
                <input
                  type='text'
                  placeholder='Nombre del veterinario'
                  className='mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20'
                />
              </div>

              {/* Notes */}
              <div>
                <label className='block text-sm font-medium text-gray-700'>
                  Observaciones
                </label>
                <textarea
                  rows={4}
                  placeholder='Observaciones adicionales sobre el diagnóstico...'
                  className='mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20'
                />
              </div>
            </div>

            {/* Actions */}
            <div className='mt-8 flex items-center justify-end gap-3 border-t pt-6'>
              <Link href='/reproduction/diagnoses'>
                <Button type='button' variant='outline'>
                  Cancelar
                </Button>
              </Link>
              <Button type='submit' disabled={isLoading}>
                <Save className='mr-2 h-4 w-4' />
                {isLoading ? 'Guardando...' : 'Guardar diagnóstico'}
              </Button>
            </div>
          </Card>
        </form>
      </div>
    </div>
  )
}
