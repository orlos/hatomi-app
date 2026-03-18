'use client'

import { useState } from 'react'
import { DesktopSidebar } from '@/shared/components/layout/desktop-sidebar'
import { MobileNav } from '@/shared/components/layout/mobile-nav'
import { TopBar } from '@/shared/components/layout/top-bar'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Desktop Sidebar - Fixed on the left */}
      <DesktopSidebar 
        collapsed={sidebarCollapsed} 
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)} 
      />

      {/* Main Content Area - with dynamic margin for sidebar */}
      <div 
        className={`flex min-h-screen flex-col transition-all duration-300 ${
          sidebarCollapsed ? 'md:ml-20' : 'md:ml-64'
        }`}
      >
        {/* Top Bar (Desktop only) */}
        <TopBar />

        {/* Page Content */}
        <main className="flex-1 pb-20 pt-16 md:pb-0 md:pt-0">
          {children}
        </main>
      </div>

      {/* Mobile Navigation */}
      <MobileNav />
    </div>
  )
}
