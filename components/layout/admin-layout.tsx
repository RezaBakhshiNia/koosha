'use client'

import { AdminSidebar } from './admin-sidebar'
// import { ProtectedRoute } from '@/components/auth/protected-route'

interface AdminLayoutProps {
  children: React.ReactNode
}

export function AdminLayoutWrapper({ children }: AdminLayoutProps) {
  return (
    // <ProtectedRoute requiredRole="school-admin">
      <div className="flex min-h-screen bg-background">
        <AdminSidebar />
        <main className="flex-1 md:mr-64 p-4 md:p-8">
          {children}
        </main>
      </div>
    // </ProtectedRoute>
  )
}
