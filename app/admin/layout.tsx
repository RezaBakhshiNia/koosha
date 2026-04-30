'use client'

import { AdminSidebar } from '@/components/layout/admin-sidebar'
// import { ProtectedRoute } from '@/components/auth/protected-route'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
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
