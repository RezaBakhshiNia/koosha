'use client'

import { Button } from '@/components/ui/button'
import { FARSI_CONTENT } from '@/lib/constants/farsi-content'
import { PageLayout } from '@/components/layout/page-layout'
import { Card } from '@/components/ui/card'
import Link from 'next/link'
import { Users, BookOpen, Award, Zap } from 'lucide-react'

export default function HomePage() {
  const features = [
    {
      icon: BookOpen,
      title: FARSI_CONTENT.features.courses.title,
      description: FARSI_CONTENT.features.courses.description,
    },
    {
      icon: Users,
      title: FARSI_CONTENT.features.community.title,
      description: FARSI_CONTENT.features.community.description,
    },
    {
      icon: Zap,
      title: FARSI_CONTENT.features.interactive.title,
      description: FARSI_CONTENT.features.interactive.description,
    },
    {
      icon: Award,
      title: FARSI_CONTENT.features.certification.title,
      description: FARSI_CONTENT.features.certification.description,
    },
  ]

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            {FARSI_CONTENT.hero.title}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
            {FARSI_CONTENT.hero.subtitle}
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/auth/signup">
              <Button size="lg" className="gap-2">
                {FARSI_CONTENT.hero.cta}
              </Button>
            </Link>
            <Link href="/features">
              <Button size="lg" variant="outline">
                {FARSI_CONTENT.hero.learnMore}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Preview Section */}
      <section className="py-20 md:py-32 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {FARSI_CONTENT.features.title}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <Card key={feature.title} className="p-6 hover:shadow-lg transition-shadow">
                  <Icon className="w-10 h-10 text-primary mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {feature.description}
                  </p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">۵۰۰+</div>
              <p className="text-primary-foreground/80">دوره آموزشی</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">۱۰۰۰+</div>
              <p className="text-primary-foreground/80">معلم متخصص</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">۵۰۰۰۰+</div>
              <p className="text-primary-foreground/80">دانش‌آموز فعال</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-background">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            آیا برای شروع آماده‌اید؟
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            امروز عضو شوید و مسیر یادگیری خود را شروع کنید
          </p>
          <Link href="/auth/signup">
            <Button size="lg">
              {FARSI_CONTENT.nav.signup}
            </Button>
          </Link>
        </div>
      </section>
    </PageLayout>
  )
}
