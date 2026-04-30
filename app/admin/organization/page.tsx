'use client'

import { FARSI_CONTENT } from '@/lib/constants/farsi-content'


import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function OrganizationPage() {
  return (
      <div className="space-y-8 max-w-3xl">
        <h1 className="text-3xl font-bold text-foreground">
          {FARSI_CONTENT.admin.organization.title}
        </h1>

        <Card className="p-8">
          <h2 className="text-xl font-bold text-foreground mb-6">
            {FARSI_CONTENT.admin.organization.schoolInfo}
          </h2>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold text-foreground block mb-2">
                  {FARSI_CONTENT.admin.organization.schoolName}
                </label>
                <Input defaultValue="مدرسه متوسطه‌ی ایران" />
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground block mb-2">
                  {FARSI_CONTENT.admin.organization.schoolCode}
                </label>
                <Input defaultValue="SCHOOL-001" />
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground block mb-2">
                  {FARSI_CONTENT.admin.organization.principalName}
                </label>
                <Input defaultValue="دکتر علی احمدی" />
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground block mb-2">
                  {FARSI_CONTENT.admin.organization.establishedYear}
                </label>
                <Input defaultValue="۱۳۶۰" />
              </div>
              <div className="md:col-span-2">
                <label className="text-sm font-semibold text-foreground block mb-2">
                  {FARSI_CONTENT.admin.organization.address}
                </label>
                <Input defaultValue="خیابان جمهوری اسلامی، تهران" />
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground block mb-2">
                  {FARSI_CONTENT.admin.organization.city}
                </label>
                <Input defaultValue="تهران" />
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground block mb-2">
                  {FARSI_CONTENT.admin.organization.province}
                </label>
                <Input defaultValue="تهران" />
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground block mb-2">
                  {FARSI_CONTENT.admin.organization.phoneNumber}
                </label>
                <Input defaultValue="۰۲۱-۱۲۳۴۵۶۷۸" />
              </div>
              <div className="md:col-span-2">
                <label className="text-sm font-semibold text-foreground block mb-2">
                  {FARSI_CONTENT.admin.organization.email}
                </label>
                <Input defaultValue="admin@school.edu" />
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <Button>
                {FARSI_CONTENT.admin.organization.saveChanges}
              </Button>
            </div>
          </div>
        </Card>
      </div>
  )
}
