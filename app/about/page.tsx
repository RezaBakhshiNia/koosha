'use client'

import { FARSI_CONTENT } from '@/lib/constants/farsi-content'
import { PageLayout } from '@/components/layout/page-layout'
import { Card } from '@/components/ui/card'
import { Heart, Lightbulb, Users, Target } from 'lucide-react'

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: FARSI_CONTENT.about.values.accessibility,
      description: 'فراهم‌کردن آموزش برای تمام افراد بدون محدودیت',
    },
    {
      icon: Target,
      title: FARSI_CONTENT.about.values.quality,
      description: 'تامین درس‌های با کیفیت بالا و معتبر',
    },
    {
      icon: Lightbulb,
      title: FARSI_CONTENT.about.values.innovation,
      description: 'استفاده از فناوری‌های نوین در آموزش',
    },
    {
      icon: Users,
      title: FARSI_CONTENT.about.values.community,
      description: 'ایجاد انجمنی پویا برای یادگیری مشترک',
    },
  ]

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            {FARSI_CONTENT.about.title}
          </h1>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            {FARSI_CONTENT.about.mission.title}
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {FARSI_CONTENT.about.mission.description}
          </p>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            {FARSI_CONTENT.about.vision.title}
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {FARSI_CONTENT.about.vision.description}
          </p>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
            {FARSI_CONTENT.about.values.title}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => {
              const Icon = value.icon
              return (
                <Card key={value.title} className="p-6 hover:shadow-lg transition-shadow">
                  <Icon className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {value.description}
                  </p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
