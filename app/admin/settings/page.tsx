'use client'

import { FARSI_CONTENT } from '@/lib/constants/farsi-content'


import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export default function SettingsPage() {
  return (
      <div className="space-y-8 max-w-2xl">
        <h1 className="text-3xl font-bold text-foreground">
          {FARSI_CONTENT.admin.settings.title}
        </h1>

        {/* General Settings */}
        <Card className="p-6">
          <h2 className="text-xl font-bold text-foreground mb-6">
            {FARSI_CONTENT.admin.settings.generalSettings}
          </h2>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-foreground block mb-2">
                سال تحصیلی
              </label>
              <Select defaultValue="1403">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1403">۱۴۰۳</SelectItem>
                  <SelectItem value="1402">۱۴۰۲</SelectItem>
                  <SelectItem value="1401">۱۴۰۱</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground block mb-2">
                نام سیستم
              </label>
              <Input defaultValue="سامانه‌ی کوشا" />
            </div>
          </div>
        </Card>

        {/* Security Settings */}
        <Card className="p-6">
          <h2 className="text-xl font-bold text-foreground mb-6">
            {FARSI_CONTENT.admin.settings.securitySettings}
          </h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 border border-border rounded-lg">
              <div>
                <p className="font-semibold text-foreground">
                  {FARSI_CONTENT.admin.settings.enableTwoFactor}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  احراز هویت دو مرحله‌ای برای مدیران
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground block mb-2">
                {FARSI_CONTENT.admin.settings.minPasswordLength}
              </label>
              <Input type="number" defaultValue="8" min="6" />
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground block mb-2">
                {FARSI_CONTENT.admin.settings.sessionTimeout}
              </label>
              <Input type="number" defaultValue="30" placeholder="دقیقه" />
            </div>
          </div>
        </Card>

        {/* Email Settings */}
        <Card className="p-6">
          <h2 className="text-xl font-bold text-foreground mb-6">
            {FARSI_CONTENT.admin.settings.emailSettings}
          </h2>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-foreground block mb-2">
                سرور SMTP
              </label>
              <Input placeholder="smtp.example.com" />
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground block mb-2">
                پورت
              </label>
              <Input type="number" placeholder="587" />
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground block mb-2">
                نام کاربری
              </label>
              <Input placeholder="ایمیل" />
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground block mb-2">
                رمز عبور
              </label>
              <Input type="password" placeholder="رمز عبور" />
            </div>

            <div className="flex items-center justify-between p-3 border border-border rounded-lg">
              <p className="font-semibold text-foreground">استفاده از SSL</p>
              <Switch defaultChecked />
            </div>
          </div>
        </Card>

        {/* Data Backup */}
        <Card className="p-6">
          <h2 className="text-xl font-bold text-foreground mb-6">
            {FARSI_CONTENT.admin.settings.dataBackup}
          </h2>

          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              آخرین پشتیبان‌گیری: ۱۲ اسفند ۱۴۰۳ - ۱۵:۳۰
            </p>

            <div className="flex gap-2">
              <Button>
                اکنون پشتیبان‌گیری کنید
              </Button>
              <Button variant="outline">
                دانلود آخرین نسخه
              </Button>
            </div>
          </div>
        </Card>

        {/* Save */}
        <Button className="w-full">
          {FARSI_CONTENT.admin.settings.saveSettings}
        </Button>
      </div>
  )
}
