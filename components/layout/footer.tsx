import Link from 'next/link'
import { FARSI_CONTENT } from '@/lib/constants/farsi-content'

export function Footer() {
  const currentYear = new Date().getFullYear()
  
  const footerLinks = [
    {
      title: 'محصول',
      links: [
        { label: FARSI_CONTENT.nav.features, href: '/features' },
        { label: FARSI_CONTENT.nav.pricing, href: '/pricing' },
      ],
    },
    {
      title: 'شرکت',
      links: [
        { label: FARSI_CONTENT.nav.about, href: '/about' },
        { label: FARSI_CONTENT.nav.contact, href: '/contact' },
      ],
    },
    {
      title: 'قانونی',
      links: [
        { label: 'شرایط استفاده', href: '/terms' },
        { label: 'سیاست حفاظت از اطلاعات', href: '/privacy' },
      ],
    },
  ]

  return (
    <footer className="border-t border-border bg-muted">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="text-xl font-bold text-primary mb-2">{FARSI_CONTENT.common.appName}</div>
            <p className="text-sm text-muted-foreground">
              {FARSI_CONTENT.common.appDescription}
            </p>
          </div>

          {/* Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold text-foreground mb-4">{section.title}</h3>
              <nav className="flex flex-col gap-2">
                {section.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {currentYear} {FARSI_CONTENT.common.appName}. تمام حقوق محفوظ است.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-primary transition-colors">فیس‌بوک</Link>
            <Link href="#" className="hover:text-primary transition-colors">توئیتر</Link>
            <Link href="#" className="hover:text-primary transition-colors">لینکدین</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
