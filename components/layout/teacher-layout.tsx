'use client'

import { TeacherSidebar } from './teacher-sidebar'
import { ProtectedRoute } from '@/components/auth/protected-route'

interface TeacherLayoutProps {
  children: React.ReactNode
}

export function TeacherLayoutWrapper({ children }: TeacherLayoutProps) {
  return (
    <ProtectedRoute requiredRole="teacher">
      <div className="flex min-h-screen bg-background">
        <TeacherSidebar />
        <main className="flex-1 md:mr-64 p-4 md:p-8">
          {children}
        </main>
      </div>
    </ProtectedRoute>
  )
}
