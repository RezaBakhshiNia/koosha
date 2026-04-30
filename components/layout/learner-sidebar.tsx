'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/context/auth-context'
import { FARSI_CONTENT } from '@/lib/constants/farsi-content'
import { Button } from '@/components/ui/button'
import { 
  LayoutDashboard, 
  BookOpen, 
  TrendingUp, 
  MessageSquare, 
  User, 
  Settings, 
  LogOut,
  Menu,
  X 
} from 'lucide-react'
import { useState } from 'react'

const navItems = [
  { href: '/learner/dashboard', label: FARSI_CONTENT.learner.nav.dashboard, icon: LayoutDashboard },
  { href: '/learner/courses', label: FARSI_CONTENT.learner.nav.courses, icon: BookOpen },
  { href: '/learner/progress', label: FARSI_CONTENT.learner.nav.progress, icon: TrendingUp },
  { href: '/learner/messages', label: FARSI_CONTENT.learner.nav.messages, icon: MessageSquare },
  { href: '/learner/profile', label: FARSI_CONTENT.learner.nav.profile, icon: User },
  { href: '/learner/settings', label: FARSI_CONTENT.learner.nav.settings, icon: Settings },
]

export function LearnerSidebar() {
  const pathname = usePathname()
  // const { user, logout } = useAuth()
  let user = {name: 'اسم دانش آموز'}
  const [isOpen, setIsOpen] = useState(false)

  const handleLogout = () => {
    // logout()
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="lg:hidden w-full rounded-t-sm py-1 fixed bottom-0 z-50">
        <Button
          onClick={() => {
            setIsOpen(!isOpen)
            console.log('Mobile Menu Button: Clicked!')
          }}
          className="p-2 hover:bg-muted rounded-lg"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </Button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed right-0 top-0 h-screen bg-sidebar border-l border-border w-64 p-6 flex flex-col transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } lg:static lg:w-64 z-40`}
      >
        {/* Logo */}
        <div className="mb-8">
          <Link href="/learner/dashboard" className="text-2xl font-bold text-primary">
            {FARSI_CONTENT.common.appName}
          </Link>
        </div>

        {/* User Info */}
        {user && (
          <div className="mb-8 pb-8 border-b border-sidebar-border">
            <p className="text-sm text-muted-foreground">{FARSI_CONTENT.common.welcome}</p>
            <p className="font-semibold text-foreground">{user.name}</p>
          </div>
        )}

        {/* Navigation Items */}
        <nav className="flex-1 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>

        {/* Logout Button */}
        <Button
          onClick={handleLogout}
          variant="outline"
          className="w-full flex items-center justify-center gap-2"
        >
          <LogOut className="w-4 h-4" />
          {FARSI_CONTENT.learner.nav.logout}
        </Button>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}
