import { Card } from '@/shared/components/ui/card'
import { Button } from '@/shared/components/ui/button'
import { Badge } from '@/shared/components/ui/badge'
import { Plus } from 'lucide-react'

export default function EventsPage() {
  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Eventos</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Historial de eventos sanitarios y reproductivos
          </p>
        </div>
        <Button size="lg">
          <Plus className="mr-2 h-4 w-4" />
          Nuevo Evento
        </Button>
      </div>

      <Card className="p-12">
        <div className="text-center">
          <p className="text-muted-foreground">
            Módulo de eventos en construcción
          </p>
        </div>
      </Card>
    </div>
  )
}
