'use client'

import { FARSI_CONTENT } from '@/lib/constants/farsi-content'


import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MOCK_CLASS_STUDENTS } from '@/lib/mock-data'
import { Plus, Mail, Edit, Trash2 } from 'lucide-react'

export default function StudentsPage() {
  return (
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground">
            {FARSI_CONTENT.teacher.students.title}
          </h1>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            {FARSI_CONTENT.teacher.students.enrollStudent}
          </Button>
        </div>

        {/* Students Table */}
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted">
                  <th className="text-right py-4 px-6 font-semibold">نام</th>
                  <th className="text-right py-4 px-6 font-semibold">ایمیل</th>
                  <th className="text-right py-4 px-6 font-semibold">کلاس</th>
                  <th className="text-right py-4 px-6 font-semibold">میانگین</th>
                  <th className="text-right py-4 px-6 font-semibold">وضعیت</th>
                  <th className="text-right py-4 px-6 font-semibold">اقدام</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_CLASS_STUDENTS.map((student) => (
                  <tr key={student.id} className="border-b border-border hover:bg-muted">
                    <td className="py-4 px-6">
                      <p className="font-semibold">{student.firstName} {student.lastName}</p>
                    </td>
                    <td className="py-4 px-6">
                      <p className="text-sm text-muted-foreground">{student.email}</p>
                    </td>
                    <td className="py-4 px-6">
                      <p className="text-sm">کلاس {student.classId}</p>
                    </td>
                    <td className="py-4 px-6">
                      <p className="font-semibold text-primary">{student.averageScore}%</p>
                    </td>
                    <td className="py-4 px-6">
                      <span className="inline-block px-3 py-1 bg-green-100 text-green-800 text-xs rounded-full dark:bg-green-900 dark:text-green-200">
                        {student.status === 'active' ? 'فعال' : 'غیرفعال'}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost" className="gap-2">
                          <Mail className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="gap-2">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-destructive gap-2">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
  )
}
