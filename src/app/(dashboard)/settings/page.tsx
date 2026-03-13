import { Card } from '@/shared/components/ui/card'

export default function SettingsPage() {
  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Configuración</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Administra tu cuenta y preferencias
        </p>
      </div>

      <Card className="p-12">
        <div className="text-center">
          <p className="text-muted-foreground">
            Módulo de configuración en construcción
          </p>
        </div>
      </Card>
    </div>
  )
}
