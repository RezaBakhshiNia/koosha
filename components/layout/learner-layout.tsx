'use client'

import { LearnerSidebar } from './learner-sidebar'
import { ProtectedRoute } from '@/components/auth/protected-route'

interface LearnerLayoutProps {
  children: React.ReactNode
}

export function LearnerLayout({ children }: LearnerLayoutProps) {
  return (
    // <ProtectedRoute requiredRole="learner">
      <div className="flex h-screen bg-background">
        {/* Sidebar */}
        <LearnerSidebar />

        {/* Main Content */}
        <main className="flex-1 overflow-auto lg:mr-4">
          <div className="p-6 md:p-8">
            {children}
          </div>
        </main>
      </div>
    // </ProtectedRoute>
  )
}
