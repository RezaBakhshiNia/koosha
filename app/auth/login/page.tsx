'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { FormField } from '@/components/forms/form-field'
import { FormContainer } from '@/components/forms/form-container'
import { FARSI_CONTENT } from '@/lib/constants/farsi-content'
// import { useAuth } from '@/context/auth-context'

export default function LoginPage() {
  const router = useRouter()
  // const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      // await login(email, password)
      router.push('/')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطایی رخ داد')
    } finally {
      setIsLoading(false)
    }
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
            {FARSI_CONTENT.auth.login.title}
          </h1>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-800 text-sm">{error}</p>
          </div>
        )}

        {/* Form */}
        <FormContainer onSubmit={handleSubmit} className="space-y-4 mb-6">
          <FormField
            label={FARSI_CONTENT.auth.login.email}
            htmlFor="email"
            required
          >
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </FormField>

          <FormField
            label={FARSI_CONTENT.auth.login.password}
            htmlFor="password"
            required
          >
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="رمز عبور"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </FormField>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-border"
              />
              {FARSI_CONTENT.auth.login.rememberMe}
            </label>
            <Link href="/auth/forgot-password" className="text-primary hover:underline">
              {FARSI_CONTENT.auth.login.forgotPassword}
            </Link>
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? FARSI_CONTENT.common.loading : FARSI_CONTENT.auth.login.loginButton}
          </Button>
        </FormContainer>

        {/* Sign Up Link */}
        <div className="text-center pt-6 border-t border-border">
          <p className="text-muted-foreground text-sm mb-2">
            {FARSI_CONTENT.auth.login.noAccount}
          </p>
          <Link href="/auth/signup">
            <Button variant="ghost" className="w-full">
              {FARSI_CONTENT.auth.login.signup}
            </Button>
          </Link>
        </div>
      </Card>

      {/* Demo Credentials */}
      <div className="fixed bottom-4 right-4 bg-background/80 backdrop-blur border border-border rounded-lg p-4 text-xs text-muted-foreground max-w-xs">
        <p className="font-semibold mb-2">اطلاعات تجربی:</p>
        <p>ایمیل: demo@example.com</p>
        <p>رمز عبور: password123</p>
      </div>
    </div>
  )
}
