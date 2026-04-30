'use client'

import { FARSI_CONTENT } from '@/lib/constants/farsi-content'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Building,
  Users,
  BookOpen,
  BarChart3,
  FileText,
  Settings,
  User,
  LogOut,
  Menu,
  X,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { useAuth } from '@/context/auth-context'
import { useRouter } from 'next/navigation'

const ADMIN_NAV_ITEMS = [
  {
    label: FARSI_CONTENT.admin.nav.dashboard,
    href: '/admin/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: FARSI_CONTENT.admin.nav.organization,
    href: '/admin/organization',
    icon: Building,
  },
  {
    label: FARSI_CONTENT.admin.nav.users,
    href: '/admin/users',
    icon: Users,
  },
  {
    label: FARSI_CONTENT.admin.nav.classes,
    href: '/admin/classes',
    icon: BookOpen,
  },
  {
    label: FARSI_CONTENT.admin.nav.reporting,
    href: '/admin/reporting',
    icon: FileText,
  },
  {
    label: FARSI_CONTENT.admin.nav.analytics,
    href: '/admin/analytics',
    icon: BarChart3,
  },
  {
    label: FARSI_CONTENT.admin.nav.settings,
    href: '/admin/settings',
    icon: Settings,
  },
]

const ADMIN_USER_ITEMS = [
  {
    label: FARSI_CONTENT.admin.nav.profile,
    href: '/admin/profile',
    icon: User,
  },
]

export function AdminSidebar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  // const { logout, user } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    // logout()
    router.push('/auth/login')
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="md:hidden fixed left-4 top-4 z-50">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsOpen(!isOpen)}
          className="h-10 w-10"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed right-0 top-0 h-screen w-64 bg-sidebar border-l border-sidebar-border transform transition-transform duration-300 z-40 md:translate-x-0 flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Logo/Header */}
        <div className="p-6 border-b border-sidebar-border">
          <h2 className="text-lg font-bold text-sidebar-foreground">
            {FARSI_CONTENT.common.appName}
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            مدیر مدرسه
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            {/* {user?.firstName} {user?.lastName} */}
            اسم مدیر - فامیلی مدیر
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {ADMIN_NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/')

            return (
              <Link key={item.href} href={item.href}>
                <button
                  onClick={() => setIsOpen(false)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-right transition-colors ${
                    isActive
                      ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent/10'
                  }`}
                >
                  <Icon className="h-5 w-5 ml-auto" />
                  <span>{item.label}</span>
                </button>
              </Link>
            )
          })}
        </nav>

        {/* Divider */}
        <div className="border-t border-sidebar-border" />

        {/* User Menu */}
        <div className="p-4 space-y-2">
          {ADMIN_USER_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href

            return (
              <Link key={item.href} href={item.href}>
                <button
                  onClick={() => setIsOpen(false)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-right transition-colors ${
                    isActive
                      ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent/10'
                  }`}
                >
                  <Icon className="h-5 w-5 ml-auto" />
                  <span>{item.label}</span>
                </button>
              </Link>
            )
          })}

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-right text-sidebar-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
          >
            <LogOut className="h-5 w-5 ml-auto" />
            <span>{FARSI_CONTENT.admin.nav.logout}</span>
          </button>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}
