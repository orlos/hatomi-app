/**
 * New Animal Page
 * 
 * Multi-step form for registering new animals
 */

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/shared/components/ui/button'
import { Card } from '@/shared/components/ui/card'
import { ArrowLeft, Check } from 'lucide-react'
import { useCreateAnimal } from '@/features/animals/hooks/use-animal-mutations'
import type { AnimalFormData } from '@/features/animals/types'
import { AnimalSpecies, AnimalOrigin } from '@/features/animals/types'
import { StepIdentification } from '@/features/animals/components/form-steps/step-identification'
import { StepBasicInfo } from '@/features/animals/components/form-steps/step-basic-info'
import { StepLocation } from '@/features/animals/components/form-steps/step-location'
import { StepGenealogy } from '@/features/animals/components/form-steps/step-genealogy'
import { StepReview } from '@/features/animals/components/form-steps/step-review'

const STEPS = [
  { id: 'identification', title: 'Identificación', isOptional: false },
  { id: 'basic-info', title: 'Información', isOptional: false },
  { id: 'location', title: 'Ubicación', isOptional: false },
  { id: 'genealogy', title: 'Genealogía', isOptional: true },
  { id: 'review', title: 'Confirmar', isOptional: false },
]

export default function NewAnimalPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState<AnimalFormData>({
    identifier: '',
    origin: AnimalOrigin.Born,
  })

  const createAnimal = useCreateAnimal()

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    } else {
      router.back()
    }
  }

  const handleSubmit = async () => {
    if (!formData.sex || !formData.birthDate || !formData.currentFarmId) {
      return
    }

    try {
      const animal = await createAnimal.mutateAsync({
        identifier: formData.identifier,
        name: formData.name,
        species: AnimalSpecies.Bovine,
        breed: formData.breed,
        sex: formData.sex,
        birthDate: formData.birthDate.toISOString(),
        currentFarmId: formData.currentFarmId,
        currentPastureId: formData.currentPastureId,
        currentHerdId: formData.currentHerdId,
        motherId: formData.motherId,
        fatherId: formData.fatherId,
        origin: formData.origin || AnimalOrigin.Born,
        acquisitionDate: formData.acquisitionDate?.toISOString(),
        notes: formData.notes,
      })

      router.push(`/animals/${animal.id}`)
    } catch (error) {
      console.error('Error creating animal:', error)
    }
  }

  const progress = ((currentStep + 1) / STEPS.length) * 100

  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <Button variant="ghost" size="sm" onClick={handleBack}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          {currentStep === 0 ? 'Cancelar' : 'Atrás'}
        </Button>
        <span className="text-sm text-muted-foreground">
          Paso {currentStep + 1} de {STEPS.length}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
          <div
            className="h-full bg-primary-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-2 flex justify-between">
          {STEPS.map((step, index) => (
            <div
              key={step.id}
              className={`flex items-center gap-1 text-xs ${
                index <= currentStep
                  ? 'text-primary-600 font-medium'
                  : 'text-gray-400'
              }`}
            >
              {index < currentStep ? (
                <Check className="h-3 w-3" />
              ) : (
                <span className="flex h-3 w-3 items-center justify-center rounded-full border">
                  {index + 1}
                </span>
              )}
              <span className="hidden sm:inline">{step.title}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Form Steps */}
      <Card className="p-6">
        {currentStep === 0 && (
          <StepIdentification
            data={formData}
            onChange={setFormData}
            onNext={handleNext}
          />
        )}
        {currentStep === 1 && (
          <StepBasicInfo
            data={formData}
            onChange={setFormData}
            onNext={handleNext}
            onBack={handleBack}
          />
        )}
        {currentStep === 2 && (
          <StepLocation
            data={formData}
            onChange={setFormData}
            onNext={handleNext}
            onBack={handleBack}
          />
        )}
        {currentStep === 3 && (
          <StepGenealogy
            data={formData}
            onChange={setFormData}
            onNext={handleNext}
            onBack={handleBack}
          />
        )}
        {currentStep === 4 && (
          <StepReview
            data={formData}
            onSubmit={handleSubmit}
            onBack={handleBack}
            isSubmitting={createAnimal.isPending}
          />
        )}
      </Card>
    </div>
  )
}
