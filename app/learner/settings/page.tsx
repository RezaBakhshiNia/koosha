'use client'

import { LearnerLayout } from '@/components/layout/learner-layout'
import { FARSI_CONTENT } from '@/lib/constants/farsi-content'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { Bell, Lock, Eye, Volume2, Palette } from 'lucide-react'

interface Settings {
  emailNotifications: boolean
  pushNotifications: boolean
  twoFactor: boolean
  privateProfile: boolean
  darkMode: boolean
  soundEffects: boolean
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<Settings>({
    emailNotifications: true,
    pushNotifications: false,
    twoFactor: false,
    privateProfile: false,
    darkMode: false,
    soundEffects: true,
  })

  const toggleSetting = (key: keyof Settings) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  const SettingToggle = ({ 
    label, 
    description, 
    value, 
    onChange 
  }: {
    label: string
    description: string
    value: boolean
    onChange: () => void
  }) => (
    <div className="flex items-center justify-between p-4 border-b border-border last:border-0">
      <div>
        <p className="font-medium text-foreground">{label}</p>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <button
        onClick={onChange}
        className={`relative w-12 h-6 rounded-full transition-colors ${
          value ? 'bg-primary' : 'bg-muted'
        }`}
      >
        <div
          className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
            value ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  )

  return (
    <LearnerLayout>
      <div className="space-y-6 max-w-2xl">
        <h1 className="text-4xl font-bold text-foreground">
          {FARSI_CONTENT.learner.nav.settings}
        </h1>

        {/* Notification Settings */}
        <Card className="overflow-hidden">
          <div className="p-6 border-b border-border bg-muted/50">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-bold text-foreground">
                اطلاع‌رسانی‌ها
              </h2>
            </div>
          </div>
          <SettingToggle
            label="اطلاع‌رسانی ایمیل"
            description="دریافت اطلاع‌رسانی مهم از طریق ایمیل"
            value={settings.emailNotifications}
            onChange={() => toggleSetting('emailNotifications')}
          />
          <SettingToggle
            label="اطلاع‌رسانی فشار"
            description="دریافت اطلاع‌رسانی فشار در دستگاه شما"
            value={settings.pushNotifications}
            onChange={() => toggleSetting('pushNotifications')}
          />
          <SettingToggle
            label="انتشار صدا"
            description="فعال کردن افکت صدایی برای اطلاع‌رسانی‌ها"
            value={settings.soundEffects}
            onChange={() => toggleSetting('soundEffects')}
          />
        </Card>

        {/* Privacy & Security */}
        <Card className="overflow-hidden">
          <div className="p-6 border-b border-border bg-muted/50">
            <div className="flex items-center gap-3">
              <Lock className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-bold text-foreground">
                حریم‌خصوصی و امنیت
              </h2>
            </div>
          </div>
          <SettingToggle
            label="پروفایل خصوصی"
            description="پروفایل خود را از دیگران مخفی کنید"
            value={settings.privateProfile}
            onChange={() => toggleSetting('privateProfile')}
          />
          <SettingToggle
            label="تأیید دو مرحله‌ای"
            description="سطح امنیتی بالاتر برای حساب شما"
            value={settings.twoFactor}
            onChange={() => toggleSetting('twoFactor')}
          />
          <div className="p-4 border-b border-border">
            <Button variant="outline" className="w-full gap-2">
              <Eye className="w-4 h-4" />
              مشاهده فعالیت‌های اخیر
            </Button>
          </div>
        </Card>

        {/* Display & Theme */}
        <Card className="overflow-hidden">
          <div className="p-6 border-b border-border bg-muted/50">
            <div className="flex items-center gap-3">
              <Palette className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-bold text-foreground">
                نمایش و تم
              </h2>
            </div>
          </div>
          <SettingToggle
            label="حالت تاریک"
            description="استفاده از تم تاریک برای رابط کاربری"
            value={settings.darkMode}
            onChange={() => toggleSetting('darkMode')}
          />
          <div className="p-4">
            <div className="space-y-3">
              <p className="font-medium text-foreground">زبان</p>
              <select className="w-full p-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
                <option>فارسی</option>
                <option>English</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Danger Zone */}
        <Card className="overflow-hidden border-destructive/50">
          <div className="p-6 border-b border-destructive/50 bg-destructive/5">
            <h2 className="text-xl font-bold text-destructive">
              منطقه خطر
            </h2>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-muted-foreground">
              اگر این گزینه‌ها را انتخاب کنید، نمی‌توانید بازگشت کند.
            </p>
            <div className="space-y-3">
              <Button variant="outline" className="w-full text-destructive hover:bg-destructive/10">
                دانلود داده‌های من
              </Button>
              <Button variant="outline" className="w-full text-destructive hover:bg-destructive/10">
                حذف حساب
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </LearnerLayout>
  )
}
