'use client'

import { FARSI_CONTENT } from '@/lib/constants/farsi-content'


import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MOCK_CLASSES } from '@/lib/mock-data'
import { Plus, BarChart3, Users } from 'lucide-react'

export default function ClassesPage() {
  return (
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground">
            {FARSI_CONTENT.admin.nav.classes}
          </h1>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            ایجاد کلاس جدید
          </Button>
        </div>

        {/* Classes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_CLASSES.map((cls) => (
            <Card key={cls.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-foreground">{cls.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {cls.subject} - پایه {cls.grade}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-muted p-3 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">دانش‌آموزان</span>
                    </div>
                    <p className="text-2xl font-bold text-primary mt-1">
                      {cls.enrolledStudents}
                    </p>
                  </div>
                  <div className="bg-muted p-3 rounded-lg">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="h-4 w-4 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">میانگین</span>
                    </div>
                    <p className="text-2xl font-bold text-accent mt-1">
                      {cls.averageScore}%
                    </p>
                  </div>
                </div>

                <div className="flex gap-2 pt-4 border-t border-border">
                  <Button size="sm" variant="outline" className="flex-1">
                    مشاهده
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    ویرایش
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
  )
}
