'use client'

import { FARSI_CONTENT } from '@/lib/constants/farsi-content'
import { PageLayout } from '@/components/layout/page-layout'
import { Card } from '@/components/ui/card'
import { BookOpen, Users, TrendingUp, Award, MessageSquare, Headphones } from 'lucide-react'

export default function FeaturesPage() {
  const featuresList = [
    {
      icon: BookOpen,
      title: FARSI_CONTENT.features.courses.title,
      description: FARSI_CONTENT.features.courses.description,
    },
    {
      icon: Users,
      title: FARSI_CONTENT.features.interactive.title,
      description: FARSI_CONTENT.features.interactive.description,
    },
    {
      icon: TrendingUp,
      title: FARSI_CONTENT.features.progress.title,
      description: FARSI_CONTENT.features.progress.description,
    },
    {
      icon: Award,
      title: FARSI_CONTENT.features.certification.title,
      description: FARSI_CONTENT.features.certification.description,
    },
    {
      icon: MessageSquare,
      title: FARSI_CONTENT.features.community.title,
      description: FARSI_CONTENT.features.community.description,
    },
    {
      icon: Headphones,
      title: FARSI_CONTENT.features.support.title,
      description: FARSI_CONTENT.features.support.description,
    },
  ]

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            {FARSI_CONTENT.features.title}
          </h1>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuresList.map((feature) => {
              const Icon = feature.icon
              return (
                <Card key={feature.title} className="p-8 hover:shadow-lg transition-shadow">
                  <Icon className="w-12 h-12 text-primary mb-6" />
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-4xl mx-auto px-4">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">
                بهترین کیفیت آموزشی
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                تمام دوره‌های کوشا توسط معلمین متخصص و باتجربه ساخته شده‌اند. ما تنها بهترین‌ها را می‌پذیریم.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">
                یادگیری در سرعت خود
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                می‌توانید هر زمان، هر جا، و با سرعتی که برای شما مناسب است، یاد بگیرید. دوره‌ها برای‌همیشه در اختیار شما باقی می‌ماند.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">
                حمایت شخصی
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                تیم پشتیبانی ما همیشه آماده کمک است. سوالی دارید؟ ما اینجا هستیم تا پاسخ بدهیم.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
