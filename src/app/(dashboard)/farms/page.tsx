import { Card } from '@/shared/components/ui/card'
import { Button } from '@/shared/components/ui/button'
import { Plus } from 'lucide-react'

export default function FarmsPage() {
  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Fincas</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Gestiona tus propiedades y ubicaciones
          </p>
        </div>
        <Button size="lg">
          <Plus className="mr-2 h-4 w-4" />
          Nueva Finca
        </Button>
      </div>

      <Card className="p-12">
        <div className="text-center">
          <p className="text-muted-foreground">
            Módulo de fincas en construcción
          </p>
        </div>
      </Card>
    </div>
  )
}
