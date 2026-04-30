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
import { useAuth, type UserRole } from '@/context/auth-context'

export default function SignupPage() {
  const router = useRouter()
  // const { signup } = useAuth()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'learner' as UserRole,
    agreeTerms: false,
  })
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked
      setFormData((prev) => ({ ...prev, [name]: checked }))
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }))
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      // Validate
      if (!formData.firstName.trim()) {
        throw new Error(FARSI_CONTENT.validation.required)
      }
      if (formData.password.length < 8) {
        throw new Error(FARSI_CONTENT.auth.signup.passwordMismatch)
      }
      if (formData.password !== formData.confirmPassword) {
        throw new Error(FARSI_CONTENT.auth.signup.passwordMismatch)
      }
      if (!formData.agreeTerms) {
        throw new Error('باید شرایط استفاده را بپذیرید')
      }

      const fullName = `${formData.firstName} ${formData.lastName}`.trim()
      // await signup(fullName, formData.email, formData.password, formData.role)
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
            {FARSI_CONTENT.auth.signup.title}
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
          <div className="grid grid-cols-2 gap-3">
            <FormField
              label={FARSI_CONTENT.auth.signup.firstName}
              htmlFor="firstName"
              required
            >
              <Input
                id="firstName"
                name="firstName"
                type="text"
                placeholder="نام"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </FormField>

            <FormField
              label={FARSI_CONTENT.auth.signup.lastName}
              htmlFor="lastName"
            >
              <Input
                id="lastName"
                name="lastName"
                type="text"
                placeholder="نام خانوادگی"
                value={formData.lastName}
                onChange={handleChange}
              />
            </FormField>
          </div>

          <FormField
            label={FARSI_CONTENT.auth.signup.email}
            htmlFor="email"
            required
          >
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="name@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </FormField>

          <FormField
            label={FARSI_CONTENT.auth.signup.userType}
            htmlFor="role"
          >
            <select
              id="role"
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="learner">{FARSI_CONTENT.auth.signup.learner}</option>
              <option value="teacher">{FARSI_CONTENT.auth.signup.teacher}</option>
              <option value="school-admin">{FARSI_CONTENT.auth.signup.schoolAdmin}</option>
            </select>
          </FormField>

          <FormField
            label={FARSI_CONTENT.auth.signup.password}
            htmlFor="password"
            required
          >
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="رمز عبور (حداقل ۸ کاراکتر)"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </FormField>

          <FormField
            label={FARSI_CONTENT.auth.signup.confirmPassword}
            htmlFor="confirmPassword"
            required
          >
            <Input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder="تأیید رمز عبور"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </FormField>

          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              name="agreeTerms"
              checked={formData.agreeTerms}
              onChange={handleChange}
              className="w-4 h-4 rounded border-border mt-1"
              required
            />
            <span className="text-sm text-muted-foreground">
              {FARSI_CONTENT.auth.signup.agreeTerms}
            </span>
          </label>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? FARSI_CONTENT.common.loading : FARSI_CONTENT.auth.signup.signupButton}
          </Button>
        </FormContainer>

        {/* Login Link */}
        <div className="text-center pt-6 border-t border-border">
          <p className="text-muted-foreground text-sm mb-2">
            {FARSI_CONTENT.auth.signup.haveAccount}
          </p>
          <Link href="/auth/login">
            <Button variant="ghost" className="w-full">
              {FARSI_CONTENT.auth.signup.login}
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  )
}
