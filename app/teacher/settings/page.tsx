'use client'

import { FARSI_CONTENT } from '@/lib/constants/farsi-content'


import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'

export default function SettingsPage() {
  return (
      <div className="space-y-8 max-w-2xl">
        <h1 className="text-3xl font-bold text-foreground">
          {FARSI_CONTENT.teacher.profile.settings}
        </h1>

        {/* Notification Settings */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-foreground mb-6">
            تنظیمات اطلاع‌رسانی
          </h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 border border-border rounded-lg">
              <div>
                <p className="font-semibold text-foreground">ایمیل اطلاع‌رسانی</p>
                <p className="text-sm text-muted-foreground mt-1">
                  دریافت ایمیل برای رویدادهای مهم
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between p-3 border border-border rounded-lg">
              <div>
                <p className="font-semibold text-foreground">اطلاع‌رسانی پوش</p>
                <p className="text-sm text-muted-foreground mt-1">
                  دریافت اطلاع‌رسانی پوش در دستگاه
                </p>
              </div>
              <Switch />
            </div>

            <div className="flex items-center justify-between p-3 border border-border rounded-lg">
              <div>
                <p className="font-semibold text-foreground">نمایش جزئیات</p>
                <p className="text-sm text-muted-foreground mt-1">
                  نمایش جزئیات کامل در اطلاع‌رسانی‌ها
                </p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </Card>

        {/* Language & Preferences */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-foreground mb-6">
            ترجیحات
          </h2>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-foreground block mb-2">
                زبان
              </label>
              <Select defaultValue="fa">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fa">فارسی</SelectItem>
                  <SelectItem value="en">English</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground block mb-2">
                تم رنگی
              </label>
              <Select defaultValue="auto">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">روشن</SelectItem>
                  <SelectItem value="dark">تاریک</SelectItem>
                  <SelectItem value="auto">خودکار</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Privacy Settings */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-foreground mb-6">
            تنظیمات حریم‌خصوصی
          </h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 border border-border rounded-lg">
              <div>
                <p className="font-semibold text-foreground">پروفایل خصوصی</p>
                <p className="text-sm text-muted-foreground mt-1">
                  فقط معلمان دیگر می‌توانند پروفایل شما را ببینند
                </p>
              </div>
              <Switch />
            </div>

            <div className="flex items-center justify-between p-3 border border-border rounded-lg">
              <div>
                <p className="font-semibold text-foreground">نمایش وضعیت آنلاین</p>
                <p className="text-sm text-muted-foreground mt-1">
                  دیگران بتوانند ببینند آنلاین هستید یا خیر
                </p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </Card>

        {/* Save Button */}
        <Button className="w-full">
          ذخیره تنظیمات
        </Button>
      </div>
  )
}
