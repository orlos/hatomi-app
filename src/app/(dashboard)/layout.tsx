import { Navigation } from '@/shared/components/layout/navigation'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <main className="flex-1 pb-20 md:pb-0">{children}</main>
    </div>
  )
}
