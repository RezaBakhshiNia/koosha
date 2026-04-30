'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { FormField } from '@/components/forms/form-field'
import { FormContainer } from '@/components/forms/form-container'
import { FARSI_CONTENT } from '@/lib/constants/farsi-content'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate sending reset email
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setSubmitted(true)
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
            <div className="text-3xl font-bold text-primary mb-2">
              {FARSI_CONTENT.common.appName}
            </div>
          </Link>
          <h1 className="text-2xl font-bold text-foreground mb-2">
            {FARSI_CONTENT.auth.forgotPassword.title}
          </h1>
          <p className="text-muted-foreground text-sm">
            {FARSI_CONTENT.auth.forgotPassword.subtitle}
          </p>
        </div>

        {!submitted ? (
          <>
            {/* Form */}
            <FormContainer onSubmit={handleSubmit} className="space-y-4 mb-6">
              <FormField
                label={FARSI_CONTENT.auth.forgotPassword.email}
                htmlFor="email"
                required
              >
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </FormField>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? FARSI_CONTENT.common.loading : FARSI_CONTENT.auth.forgotPassword.sendReset}
              </Button>
            </FormContainer>

            {/* Back to Login */}
            <div className="text-center pt-6 border-t border-border">
              <Link href="/auth/login" className="text-primary hover:underline text-sm">
                {FARSI_CONTENT.auth.forgotPassword.backToLogin}
              </Link>
            </div>
          </>
        ) : (
          <>
            {/* Success Message */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <p className="text-green-800">{FARSI_CONTENT.auth.forgotPassword.resetSent}</p>
            </div>

            <p className="text-muted-foreground text-sm mb-6 text-center">
              لطفاً ایمیل خود را بررسی کنید و روی لینک بازیابی رمز عبور کلیک کنید.
            </p>

            {/* Back to Login */}
            <Link href="/auth/login">
              <Button className="w-full" variant="outline">
                {FARSI_CONTENT.auth.forgotPassword.backToLogin}
              </Button>
            </Link>
          </>
        )}
      </Card>
    </div>
  )
}
