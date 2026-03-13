import Image from 'next/image'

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
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-500 shadow-lg">
              <span className="text-2xl font-bold text-white">H</span>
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
