import { redirect } from 'next/navigation'

export default function HomePage() {
  // Redirect to dashboard
  // En producción, aquí verificarías autenticación primero
  redirect('/dashboard')
}
