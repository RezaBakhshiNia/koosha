'use client'

import { FARSI_CONTENT } from '@/lib/constants/farsi-content'
import { PageLayout } from '@/components/layout/page-layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { FormField } from '@/components/forms/form-field'
import { FormContainer } from '@/components/forms/form-container'
import { useState } from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Mock submission
    setSubmitted(true)
    setFormData({ name: '', email: '', phone: '', message: '' })
    setTimeout(() => setSubmitted(false), 3000)
  }

  const contactInfo = [
    {
      icon: Mail,
      title: 'ایمیل',
      value: 'support@koosha.com',
    },
    {
      icon: Phone,
      title: 'تلفن',
      value: '۰۲۱-۱۲۳۴-۵۶۷۸',
    },
    {
      icon: MapPin,
      title: 'آدرس',
      value: 'تهران، ایران',
    },
  ]

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {FARSI_CONTENT.contact.title}
          </h1>
          <p className="text-lg text-muted-foreground">
            {FARSI_CONTENT.contact.subtitle}
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6">فرم تماس</h2>

              {submitted && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-800">{FARSI_CONTENT.contact.successMessage}</p>
                </div>
              )}

              <FormContainer onSubmit={handleSubmit} className="space-y-4">
                <FormField
                  label={FARSI_CONTENT.contact.name}
                  htmlFor="name"
                  required
                >
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="نام کامل خود را وارد کنید"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </FormField>

                <FormField
                  label={FARSI_CONTENT.contact.email}
                  htmlFor="email"
                  required
                >
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="ایمیل خود را وارد کنید"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </FormField>

                <FormField
                  label={FARSI_CONTENT.contact.phone}
                  htmlFor="phone"
                >
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="شماره تلفن خود را وارد کنید"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </FormField>

                <FormField
                  label={FARSI_CONTENT.contact.message}
                  htmlFor="message"
                  required
                >
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="پیام خود را بنویسید..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-input rounded-md bg-transparent text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </FormField>

                <Button type="submit" className="w-full">
                  {FARSI_CONTENT.contact.send}
                </Button>
              </FormContainer>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6">اطلاعات تماس</h2>

              <div className="space-y-6">
                {contactInfo.map((info) => {
                  const Icon = info.icon
                  return (
                    <Card key={info.title} className="p-6">
                      <div className="flex gap-4">
                        <Icon className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h3 className="font-semibold text-foreground mb-1">{info.title}</h3>
                          <p className="text-muted-foreground">{info.value}</p>
                        </div>
                      </div>
                    </Card>
                  )
                })}
              </div>

              <div className="mt-8 p-6 bg-primary/5 rounded-lg">
                <p className="text-muted-foreground">
                  زمان پاسخ‌دهی ما: شنبه تا پنج‌شنبه، ۹ صبح تا ۵ عصر (وقت تهران)
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
