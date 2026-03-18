/**
 * Diagnoses List Page
 * 
 * Página de listado de diagnósticos de preñez
 */

'use client'

import Link from 'next/link'
import { Plus, Search, Calendar, CheckCircle, XCircle, HelpCircle } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import { Card } from '@/shared/components/ui/card'

// Mock data
const mockDiagnoses = [
  {
    id: '1',
    animalName: 'Margarita',
    animalId: '#001',
    date: '2024-03-10',
    result: 'positive',
    method: 'ultrasound',
    daysPregnant: 60,
    veterinarian: 'Dr. García',
  },
  {
    id: '2',
    animalName: 'Luna',
    animalId: '#002',
    date: '2024-03-08',
    result: 'negative',
    method: 'palpation',
    daysPregnant: null,
    veterinarian: 'Dr. García',
  },
  {
    id: '3',
    animalName: 'Rosa',
    animalId: '#003',
    date: '2024-03-05',
    result: 'positive',
    method: 'ultrasound',
    daysPregnant: 45,
    veterinarian: 'Dr. Martínez',
  },
]

const resultConfig = {
  positive: {
    label: 'Preñada',
    icon: CheckCircle,
    color: 'text-green-600',
    bg: 'bg-green-50',
  },
  negative: {
    label: 'Vacía',
    icon: XCircle,
    color: 'text-red-600',
    bg: 'bg-red-50',
  },
  doubtful: {
    label: 'Dudoso',
    icon: HelpCircle,
    color: 'text-yellow-600',
    bg: 'bg-yellow-50',
  },
}

const methodLabels: Record<string, string> = {
  palpation: 'Palpación rectal',
  ultrasound: 'Ecografía',
  blood_test: 'Análisis de sangre',
}

export default function DiagnosesListPage() {
  return (
    <div className='min-h-screen bg-gray-50 p-6'>
      <div className='mx-auto max-w-7xl space-y-6'>
        {/* Header */}
        <div className='flex items-center justify-between'>
          <div>
            <h1 className='text-3xl font-bold text-gray-900'>
              Diagnósticos de Preñez
            </h1>
            <p className='mt-1 text-sm text-gray-500'>
              Historial de diagnósticos de preñez del ganado
            </p>
          </div>
          <Link href='/reproduction/diagnoses/new'>
            <Button>
              <Plus className='mr-2 h-4 w-4' />
              Nuevo diagnóstico
            </Button>
          </Link>
        </div>

        {/* Filters */}
        <Card className='p-4'>
          <div className='flex items-center gap-4'>
            <div className='relative flex-1'>
              <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400' />
              <input
                type='text'
                placeholder='Buscar por animal...'
                className='w-full rounded-lg border border-gray-300 py-2 pl-10 pr-4 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20'
              />
            </div>
            <select className='rounded-lg border border-gray-300 px-3 py-2 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20'>
              <option value=''>Todos los resultados</option>
              <option value='positive'>Preñada</option>
              <option value='negative'>Vacía</option>
              <option value='doubtful'>Dudoso</option>
            </select>
          </div>
        </Card>

        {/* Diagnoses List */}
        <div className='space-y-4'>
          {mockDiagnoses.map((diagnosis) => {
            const config = resultConfig[diagnosis.result as keyof typeof resultConfig]
            const ResultIcon = config.icon

            return (
              <Card key={diagnosis.id} className='p-6 hover:shadow-lg transition-shadow'>
                <div className='flex items-start justify-between'>
                  <div className='flex items-start gap-4'>
                    {/* Result Badge */}
                    <div className={`flex h-12 w-12 items-center justify-center rounded-full ${config.bg}`}>
                      <ResultIcon className={`h-6 w-6 ${config.color}`} />
                    </div>

                    {/* Info */}
                    <div className='flex-1'>
                      <div className='flex items-center gap-3'>
                        <h3 className='text-lg font-semibold text-gray-900'>
                          {diagnosis.animalName}
                        </h3>
                        <span className='text-sm text-gray-500'>
                          {diagnosis.animalId}
                        </span>
                        <span className={`rounded-full px-2 py-1 text-xs font-medium ${config.bg} ${config.color}`}>
                          {config.label}
                        </span>
                      </div>

                      <div className='mt-2 flex items-center gap-6 text-sm text-gray-600'>
                        <div className='flex items-center gap-1'>
                          <Calendar className='h-4 w-4' />
                          <span>{new Date(diagnosis.date).toLocaleDateString('es-ES')}</span>
                        </div>
                        <span>Método: {methodLabels[diagnosis.method]}</span>
                        {diagnosis.daysPregnant && (
                          <span className='font-medium text-green-600'>
                            {diagnosis.daysPregnant} días de gestación
                          </span>
                        )}
                      </div>

                      <div className='mt-2 text-sm text-gray-500'>
                        Veterinario: {diagnosis.veterinarian}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className='flex items-center gap-2'>
                    <Button variant='outline' size='sm'>
                      Ver detalles
                    </Button>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Empty State */}
        {mockDiagnoses.length === 0 && (
          <Card className='p-12 text-center'>
            <div className='mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-100'>
              <CheckCircle className='h-8 w-8 text-gray-400' />
            </div>
            <h3 className='mt-4 text-lg font-medium text-gray-900'>
              No hay diagnósticos registrados
            </h3>
            <p className='mt-2 text-sm text-gray-500'>
              Comienza registrando el primer diagnóstico de preñez
            </p>
            <Link href='/reproduction/diagnoses/new' className='mt-6 inline-block'>
              <Button>
                <Plus className='mr-2 h-4 w-4' />
                Nuevo diagnóstico
              </Button>
            </Link>
          </Card>
        )}
      </div>
    </div>
  )
}
