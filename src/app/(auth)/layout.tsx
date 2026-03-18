import Image from 'next/image'
import { Logo } from '@/shared/components/ui/logo'

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mb-4 flex justify-center">
            <div className="h-16 w-16 text-[64px]">
              <Logo />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Hatomi</h1>
          <p className="mt-2 text-sm text-gray-600">
            Gestión ganadera premium
          </p>
        </div>
        <div className="rounded-2xl bg-white p-8 shadow-xl">{children}</div>
      </div>
    </div>
  )
}
