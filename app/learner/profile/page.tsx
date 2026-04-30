'use client'

import { LearnerLayout } from '@/components/layout/learner-layout'
import { useAuth } from '@/context/auth-context'
import { FARSI_CONTENT } from '@/lib/constants/farsi-content'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState } from 'react'
import { User, Mail, Phone, Edit2, Save } from 'lucide-react'

export default function ProfilePage() {
  // const { user } = useAuth()
  let user = {name: '', email: ''}
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    firstName: user?.name.split(' ')[0] || '',
    lastName: user?.name.split(' ')[1] || '',
    email: user?.email || '',
    phone: '',
    bio: 'دانش‌آموز و یادگیرنده‌ی تمام‌وقت',
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSave = () => {
    // Mock save
    console.log('[v0] Profile updated:', formData)
    setIsEditing(false)
  }

  return (
    <LearnerLayout>
      <div className="space-y-6">
        <h1 className="text-4xl font-bold text-foreground">
          {FARSI_CONTENT.learner.profile.title}
        </h1>

        {/* Profile Avatar Section */}
        <Card className="p-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Avatar */}
            <div className="w-32 h-32 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white text-5xl font-bold flex-shrink-0">
              {/* {user?.name.charAt(0) || 'ک'} */}
              اسم
            </div>

            <div className="flex-1 text-center md:text-right">
              <h2 className="text-3xl font-bold text-foreground mb-2">
                {/* {user?.name} */}
                فامیلی دانش آموز
              </h2>
              <p className="text-muted-foreground mb-4">
                {/* نوع کاربر: {user?.role === 'learner' && 'یادگیرنده'} */}
                 نوع کاربر: {'learner'  === 'learner' && 'یادگیرنده'}
              </p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>عضو شده از: ۱۴۰۳/۰۸/۰۱</p>
                <p>دوره‌های مکمل شده: ۰</p>
              </div>
            </div>

            <Button
              onClick={() => setIsEditing(!isEditing)}
              variant="outline"
              className="gap-2"
            >
              <Edit2 className="w-4 h-4" />
              {isEditing ? FARSI_CONTENT.common.cancel : FARSI_CONTENT.learner.profile.saveChanges}
            </Button>
          </div>
        </Card>

        {/* Personal Information */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">
              {FARSI_CONTENT.learner.profile.personalInfo}
            </h2>
          </div>

          <div className="space-y-6">
            {/* Name Fields */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  {FARSI_CONTENT.learner.profile.firstName}
                </label>
                <Input
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  className="text-right"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  {FARSI_CONTENT.learner.profile.lastName}
                </label>
                <Input
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  className="text-right"
                />
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2 flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  {FARSI_CONTENT.learner.profile.email}
                </label>
                <Input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  className="text-right"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2 flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  {FARSI_CONTENT.learner.profile.phone}
                </label>
                <Input
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  className="text-right"
                  placeholder="09123456789"
                />
              </div>
            </div>

            {/* Bio */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                {FARSI_CONTENT.learner.profile.bio}
              </label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                disabled={!isEditing}
                className="w-full p-3 bg-muted border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
                rows={4}
              />
            </div>

            {/* Save Button */}
            {isEditing && (
              <Button onClick={handleSave} className="gap-2 w-full">
                <Save className="w-4 h-4" />
                {FARSI_CONTENT.learner.profile.saveChanges}
              </Button>
            )}
          </div>
        </Card>

        {/* Security */}
        <Card className="p-6">
          <h2 className="text-2xl font-bold text-foreground mb-6">
            امنیت حساب
          </h2>

          <div className="space-y-4">
            <p className="text-muted-foreground">
              برای تغییر رمز عبور خود، از لینک زیر استفاده کنید:
            </p>
            <Button variant="outline">
              {FARSI_CONTENT.learner.profile.changePassword}
            </Button>
          </div>
        </Card>
      </div>
    </LearnerLayout>
  )
}
