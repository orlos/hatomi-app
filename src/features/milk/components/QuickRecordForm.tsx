/**
 * Quick Record Form Component
 * 
 * Formulario ultra-rápido para registro de ordeño
 * RUX-01: Menos de 10 segundos, 3 toques
 */

'use client'

import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Button } from '@/shared/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shared/components/ui/form'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select'
import { Textarea } from '@/shared/components/ui/textarea'
import { toast } from 'sonner'
import { quickRecordSchema, type QuickRecordFormData } from '../schemas'
import { useQuickRecord } from '../hooks'
import { cn } from '@/shared/utils/cn'

interface QuickRecordFormProps {
  animals: Array<{ id: string; identifier: string; name?: string }>
  onSuccess?: () => void
  className?: string
}

export function QuickRecordForm({ animals, onSuccess, className }: QuickRecordFormProps) {
  const [liters, setLiters] = useState<number>(0)
  const quickRecord = useQuickRecord()

  const form = useForm<QuickRecordFormData>({
    resolver: zodResolver(quickRecordSchema),
    defaultValues: {
      animalId: '',
      liters: 0,
      notes: '',
    },
  })

  const incrementLiters = (amount: number) => {
    const newValue = Math.max(0.1, Math.min(50, liters + amount))
    setLiters(newValue)
    form.setValue('liters', newValue)
  }

  const onSubmit = async (data: QuickRecordFormData) => {
    try {
      await quickRecord.mutateAsync({
        animalId: data.animalId,
        liters: data.liters,
        notes: data.notes,
      })

      toast.success('Registro creado', {
        description: `${data.liters.toFixed(1)}L registrados correctamente`,
      })

      // Reset form
      form.reset()
      setLiters(0)
      onSuccess?.()
    } catch (error) {
      toast.error('Error al registrar', {
        description: error instanceof Error ? error.message : 'Intenta nuevamente',
      })
    }
  }

  return (
    <div className={cn('rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 to-white p-6 shadow-sm', className)}>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Registro Rápido</h3>
        <span className="text-2xl">🥛</span>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {/* Animal Selection */}
          <FormField
            control={form.control}
            name="animalId"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium text-gray-700">Animal</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="h-12 rounded-xl border-gray-300 text-base">
                      <SelectValue placeholder="Seleccionar animal" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {animals.map((animal) => (
                      <SelectItem key={animal.id} value={animal.id} className="text-base">
                        {animal.identifier} {animal.name && `- ${animal.name}`}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Liters Input with +/- buttons */}
          <FormField
            control={form.control}
            name="liters"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium text-gray-700">Litros</FormLabel>
                <div className="flex items-center gap-3">
                  {/* Minus Button */}
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    className="h-14 w-14 shrink-0 rounded-full border-2 border-gray-300 text-xl font-bold hover:bg-gray-100"
                    onClick={() => incrementLiters(-0.5)}
                  >
                    −
                  </Button>

                  {/* Liters Display */}
                  <div className="relative flex-1">
                    <input
                      type="number"
                      step="0.1"
                      min="0.1"
                      max="50"
                      {...field}
                      value={liters || ''}
                      onChange={(e) => {
                        const value = parseFloat(e.target.value) || 0
                        setLiters(value)
                        field.onChange(value)
                      }}
                      className="h-16 w-full rounded-2xl border-2 border-indigo-300 bg-white text-center text-4xl font-bold text-indigo-600 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-lg font-medium text-gray-400">
                      L
                    </span>
                  </div>

                  {/* Plus Button */}
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    className="h-14 w-14 shrink-0 rounded-full border-2 border-indigo-300 bg-indigo-50 text-xl font-bold text-indigo-600 hover:bg-indigo-100"
                    onClick={() => incrementLiters(0.5)}
                  >
                    +
                  </Button>
                </div>

                {/* Quick Add Buttons */}
                <div className="mt-3 grid grid-cols-4 gap-2">
                  {[5, 10, 15, 20].map((amount) => (
                    <Button
                      key={amount}
                      type="button"
                      variant="outline"
                      size="sm"
                      className="h-9 rounded-xl border-gray-300 text-sm font-medium hover:bg-indigo-50 hover:border-indigo-300"
                      onClick={() => {
                        setLiters(amount)
                        form.setValue('liters', amount)
                      }}
                    >
                      {amount}L
                    </Button>
                  ))}
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Notes (Optional) */}
          <FormField
            control={form.control}
            name="notes"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium text-gray-700">Notas (opcional)</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Agregar observaciones..."
                    className="min-h-[80px] rounded-xl border-gray-300 text-base resize-none"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Submit Button */}
          <Button
            type="submit"
            className="h-14 w-full rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 text-lg font-semibold text-white shadow-lg hover:from-indigo-700 hover:to-indigo-600"
            disabled={quickRecord.isPending}
          >
            {quickRecord.isPending ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Guardando...
              </span>
            ) : (
              'Guardar Registro'
            )}
          </Button>
        </form>
      </Form>

      {/* Helper Text */}
      <p className="mt-4 text-center text-xs text-gray-500">
        La sesión y fecha se detectan automáticamente
      </p>
    </div>
  )
}
