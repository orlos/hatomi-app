import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { QueryProvider } from '@/providers/query-provider'
import { Toaster } from 'sonner'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Hatomi - Gestión Ganadera Premium',
  description:
    'Plataforma moderna de gestión ganadera con enfoque móvil. Trazabilidad completa, producción de leche, alertas inteligentes.',
  keywords: [
    'ganadería',
    'gestión ganadera',
    'trazabilidad',
    'producción de leche',
    'bovinos',
  ],
  authors: [{ name: 'Hatomi Team' }],
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
  themeColor: '#10b981',
  manifest: '/manifest.json',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="min-h-screen bg-background font-sans antialiased">
        <QueryProvider>
          {children}
          <Toaster position="top-center" richColors />
        </QueryProvider>
      </body>
    </html>
  )
}
