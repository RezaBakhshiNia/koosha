'use client'

import { FARSI_CONTENT } from '@/lib/constants/farsi-content'


import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
// import { useAuth } from '@/context/auth-context'
import { User } from 'lucide-react'

export default function AdminProfilePage() {
  // const { user } = useAuth()

  return (
      <div className="space-y-8 max-w-2xl">
        <h1 className="text-3xl font-bold text-foreground">
          {FARSI_CONTENT.admin.nav.profile}
        </h1>

        {/* Profile Header */}
        <Card className="p-8">
          <div className="flex items-center gap-6 mb-8">
            <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center">
              <User className="w-10 h-10 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground">
                {/* {user?.firstName} {user?.lastName} */}
                اسم مدیر - فامیلی مدیر
              </h2>
              <p className="text-muted-foreground mt-1">مدیر مدرسه</p>
            </div>
          </div>

          <div className="space-y-6">
            {/* Personal Info */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">
                اطلاعات شخصی
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">
                    نام
                  </label>
                  <Input
                    defaultValue={'اسم مدیر'}
                    readOnly
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">
                    نام خانوادگی
                  </label>
                  <Input
                    defaultValue={'فایمیلی مدیر'}
                    readOnly
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="text-sm font-semibold text-foreground block mb-2">
                    ایمیل
                  </label>
                  <Input
                    defaultValue={'example@email.com'}
                    readOnly
                  />
                </div>
              </div>
            </div>

            {/* Admin Info */}
            <div className="pt-4 border-t border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                اطلاعات مدیریت
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">
                    سطح دسترسی
                  </label>
                  <Input defaultValue="مدیر کل" readOnly />
                </div>
                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">
                    تاریخ پیوستن
                  </label>
                  <Input defaultValue="۱۴۰۲/۰۱/۰۱" readOnly />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-4 border-t border-border">
              <Button>ویرایش پروفایل</Button>
              <Button variant="outline">
                تغییر رمز عبور
              </Button>
            </div>
          </div>
        </Card>
      </div>
  )
}
