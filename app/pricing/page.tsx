'use client'

import { FARSI_CONTENT } from '@/lib/constants/farsi-content'
import { PageLayout } from '@/components/layout/page-layout'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Check } from 'lucide-react'
import Link from 'next/link'

export default function PricingPage() {
  const plans = [
    {
      name: FARSI_CONTENT.pricing.free.name,
      price: FARSI_CONTENT.pricing.free.price,
      period: '',
      description: FARSI_CONTENT.pricing.free.description,
      features: FARSI_CONTENT.pricing.free.features,
      cta: FARSI_CONTENT.nav.signup,
      highlighted: false,
    },
    {
      name: FARSI_CONTENT.pricing.pro.name,
      price: FARSI_CONTENT.pricing.pro.price,
      period: FARSI_CONTENT.pricing.pro.period,
      description: FARSI_CONTENT.pricing.pro.description,
      features: FARSI_CONTENT.pricing.pro.features,
      cta: FARSI_CONTENT.nav.signup,
      highlighted: true,
    },
    {
      name: FARSI_CONTENT.pricing.enterprise.name,
      price: FARSI_CONTENT.pricing.enterprise.price,
      period: '',
      description: FARSI_CONTENT.pricing.enterprise.description,
      features: FARSI_CONTENT.pricing.enterprise.features,
      cta: 'درخواست دمو',
      highlighted: false,
    },
  ]

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {FARSI_CONTENT.pricing.title}
          </h1>
          <p className="text-lg text-muted-foreground">
            {FARSI_CONTENT.pricing.subtitle}
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 items-end">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={`p-8 flex flex-col ${
                  plan.highlighted ? 'ring-2 ring-primary shadow-xl relative md:scale-105' : ''
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 right-8 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                    محبوب‌ترین
                  </div>
                )}

                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>

                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                    {plan.period && <span className="text-muted-foreground">/{plan.period}</span>}
                  </div>
                </div>

                <Link href="/auth/signup" className="mb-8 w-full">
                  <Button
                    className="w-full"
                    variant={plan.highlighted ? 'default' : 'outline'}
                  >
                    {plan.cta}
                  </Button>
                </Link>

                <div className="space-y-3 flex-1">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex gap-3 items-start">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
            سوالات متداول
          </h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                آیا می‌توانم در هر زمان لغو کنم؟
              </h3>
              <p className="text-muted-foreground">
                بله، می‌توانید بدون پرسش و بدون هزینه اضافی در هر زمان لغو کنید.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                تفاوت بین طرح رایگان و حرفه‌ای چیست؟
              </h3>
              <p className="text-muted-foreground">
                طرح رایگان دسترسی محدود به دوره‌ها و انجمن را فراهم می‌کند. طرح حرفه‌ای دسترسی نامحدود، مشاوره یک به یک، و گواهی‌نامه معتبر شامل است.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                آیا دوره‌های انجام شده برای‌همیشه در اختیارم باقی می‌مانند؟
              </h3>
              <p className="text-muted-foreground">
                بله، تمام دوره‌های خریداری شده برای‌همیشه در اختیارتان باقی می‌مانند.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
