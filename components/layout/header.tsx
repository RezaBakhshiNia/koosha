'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { FARSI_CONTENT } from '@/lib/constants/farsi-content'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { label: FARSI_CONTENT.nav.home, href: '/' },
    { label: FARSI_CONTENT.nav.about, href: '/about' },
    { label: FARSI_CONTENT.nav.features, href: '/features' },
    { label: FARSI_CONTENT.nav.pricing, href: '/pricing' },
    { label: FARSI_CONTENT.nav.contact, href: '/contact' },
    { label: FARSI_CONTENT.nav.admin, href: '/admin/dashboard' },
    { label: FARSI_CONTENT.nav.teacher, href: '/teacher/dashboard' },
    { label: FARSI_CONTENT.nav.learner, href: '/learner/dashboard' },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="text-2xl font-bold text-primary">{FARSI_CONTENT.common.appName}</div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-foreground hover:text-primary transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Auth Buttons - Desktop */}
          <div className="hidden md:flex items-center gap-2">
            <Link href="/auth/login">
              <Button variant="ghost">{FARSI_CONTENT.nav.login}</Button>
            </Link>
            <Link href="/auth/signup">
              <Button>{FARSI_CONTENT.nav.signup}</Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? FARSI_CONTENT.common.close : 'منوی باز کردن'}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-2 border-t border-border pt-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-foreground hover:text-primary transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="flex gap-2 mt-4 pt-4 border-t border-border">
              <Link href="/auth/login" className="flex-1">
                <Button variant="ghost" className="w-full">{FARSI_CONTENT.nav.login}</Button>
              </Link>
              <Link href="/auth/signup" className="flex-1">
                <Button className="w-full">{FARSI_CONTENT.nav.signup}</Button>
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
