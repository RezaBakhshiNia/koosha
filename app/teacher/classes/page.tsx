'use client'

import { FARSI_CONTENT } from '@/lib/constants/farsi-content'


import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { getTeacherClasses } from '@/lib/mock-data'
import { Users, Edit, Trash2, Plus, BarChart3 } from 'lucide-react'
import { useState } from 'react'

export default function ClassesPage() {
  const classes = getTeacherClasses('teacher-1')
  const [selectedClass, setSelectedClass] = useState<string | null>(null)

  return (
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              {FARSI_CONTENT.teacher.classes.title}
            </h1>
            <p className="text-muted-foreground mt-2">
              مدیریت کلاس‌های خود و دانش‌آموزان
            </p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            {FARSI_CONTENT.teacher.classes.createClass}
          </Button>
        </div>

        {/* Classes Grid */}
        {classes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {classes.map((cls) => (
              <Card
                key={cls.id}
                className={`p-6 cursor-pointer transition-all ${
                  selectedClass === cls.id
                    ? 'ring-2 ring-primary'
                    : 'hover:shadow-lg'
                }`}
                onClick={() => setSelectedClass(cls.id)}
              >
                <div className="space-y-4">
                  {/* Class Header */}
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{cls.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {cls.subject} - پایه {cls.grade}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {FARSI_CONTENT.teacher.classes.classCode}: {cls.code}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground">{cls.description}</p>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-muted p-3 rounded-lg">
                      <p className="text-xs text-muted-foreground">
                        {FARSI_CONTENT.teacher.classes.enrolledStudents}
                      </p>
                      <p className="text-2xl font-bold text-primary mt-1">
                        {cls.enrolledStudents}/{cls.capacity}
                      </p>
                    </div>
                    <div className="bg-muted p-3 rounded-lg">
                      <p className="text-xs text-muted-foreground">میانگین نمرات</p>
                      <p className="text-2xl font-bold text-accent mt-1">
                        {cls.averageScore}%
                      </p>
                    </div>
                  </div>

                  {/* Schedule */}
                  <div className="bg-muted p-3 rounded-lg">
                    <p className="text-xs text-muted-foreground">برنامه</p>
                    <p className="text-sm text-foreground mt-1">{cls.schedule}</p>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-3 gap-2 pt-4 border-t border-border">
                    <Link href={`/teacher/classes/${cls.id}`} className="col-span-1">
                      <Button size="sm" variant="outline" className="w-full gap-2">
                        <BarChart3 className="h-4 w-4" />
                        <span className="hidden sm:inline">جزئیات</span>
                      </Button>
                    </Link>
                    <Button size="sm" variant="outline" className="gap-2">
                      <Edit className="h-4 w-4" />
                      <span className="hidden sm:inline">ویرایش</span>
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-destructive hover:text-destructive gap-2"
                    >
                      <Trash2 className="h-4 w-4" />
                      <span className="hidden sm:inline">حذف</span>
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground text-lg">
              {FARSI_CONTENT.teacher.classes.noClasses}
            </p>
            <Button className="mt-4 gap-2">
              <Plus className="h-4 w-4" />
              {FARSI_CONTENT.teacher.classes.createClass}
            </Button>
          </Card>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">کل کلاس‌ها</p>
            <p className="text-3xl font-bold text-foreground mt-2">{classes.length}</p>
          </Card>
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">کل دانش‌آموزان</p>
            <p className="text-3xl font-bold text-foreground mt-2">
              {classes.reduce((sum, c) => sum + c.enrolledStudents, 0)}
            </p>
          </Card>
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">میانگین کلاس‌ها</p>
            <p className="text-3xl font-bold text-foreground mt-2">
              {(classes.reduce((sum, c) => sum + c.averageScore, 0) / classes.length).toFixed(1)}%
            </p>
          </Card>
        </div>
      </div>
  )
}
