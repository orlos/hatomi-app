import Link from 'next/link'
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'

export default function RegisterPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2 text-center">
        <h2 className="text-2xl font-bold">Crear Cuenta</h2>
        <p className="text-sm text-muted-foreground">
          Comienza a gestionar tu ganadería hoy
        </p>
      </div>

      <form className="space-y-4">
        <div className="space-y-2">
          <label
            htmlFor="name"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Nombre completo
          </label>
          <Input id="name" type="text" placeholder="Juan Pérez" required />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="company"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Nombre de tu empresa
          </label>
          <Input
            id="company"
            type="text"
            placeholder="Hacienda El Roble"
            required
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="email"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Email
          </label>
          <Input
            id="email"
            type="email"
            placeholder="tu@email.com"
            required
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="password"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Contraseña
          </label>
          <Input
            id="password"
            type="password"
            placeholder="Mínimo 8 caracteres"
            required
          />
          <p className="text-xs text-muted-foreground">
            Debe incluir letras, números y caracteres especiales
          </p>
        </div>

        <Button type="submit" className="w-full" size="lg">
          Crear Cuenta
        </Button>
      </form>

      <div className="text-center text-sm">
        <span className="text-muted-foreground">¿Ya tienes cuenta? </span>
        <Link href="/login" className="text-primary-600 hover:underline">
          Inicia sesión
        </Link>
      </div>
    </div>
  )
}
