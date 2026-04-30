'use client'

import { FARSI_CONTENT } from '@/lib/constants/farsi-content'


import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { getClassById, getClassStudents, getClassAssignments } from '@/lib/mock-data'
import { ArrowRight, Users, BookOpen, BarChart3 } from 'lucide-react'

export default function ClassDetailPage() {
  const params = useParams()
  const classId = params.classId as string
  const classData = getClassById(classId)
  const students = getClassStudents(classId)
  const assignments = getClassAssignments(classId)

  if (!classData) {
    return (
        <div className="text-center py-12">
          <p className="text-muted-foreground">کلاس پیدا نشد</p>
        </div>
    )
  }

  return (
      <div className="space-y-8">
        {/* Breadcrumb & Header */}
        <div>
          <div className="flex items-center gap-2 text-muted-foreground mb-4">
            <Link href="/teacher/classes" className="hover:text-foreground">
              کلاس‌ها
            </Link>
            <ArrowRight className="h-4 w-4" />
            <span className="text-foreground">{classData.name}</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground">{classData.name}</h1>
          <p className="text-muted-foreground mt-2">{classData.description}</p>
        </div>

        {/* Class Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">{FARSI_CONTENT.teacher.classes.grade}</p>
            <p className="text-2xl font-bold text-foreground mt-2">{classData.grade}</p>
          </Card>
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">{FARSI_CONTENT.teacher.classes.subject}</p>
            <p className="text-2xl font-bold text-foreground mt-2">{classData.subject}</p>
          </Card>
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">
              {FARSI_CONTENT.teacher.classes.enrolledStudents}
            </p>
            <p className="text-2xl font-bold text-primary mt-2">
              {classData.enrolledStudents}/{classData.capacity}
            </p>
          </Card>
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">میانگین نمرات</p>
            <p className="text-2xl font-bold text-accent mt-2">{classData.averageScore}%</p>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="students" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="students" className="gap-2">
              <Users className="h-4 w-4" />
              <span>دانش‌آموزان</span>
            </TabsTrigger>
            <TabsTrigger value="assignments" className="gap-2">
              <BookOpen className="h-4 w-4" />
              <span>تکالیف</span>
            </TabsTrigger>
            <TabsTrigger value="analytics" className="gap-2">
              <BarChart3 className="h-4 w-4" />
              <span>آمار</span>
            </TabsTrigger>
          </TabsList>

          {/* Students Tab */}
          <TabsContent value="students" className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-foreground">
                دانش‌آموزان ثبت‌نام‌شده ({students.length})
              </h2>
              <Button>افزودن دانش‌آموز</Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-right py-3 px-4 font-semibold">نام</th>
                    <th className="text-right py-3 px-4 font-semibold">ایمیل</th>
                    <th className="text-right py-3 px-4 font-semibold">تاریخ ثبت‌نام</th>
                    <th className="text-right py-3 px-4 font-semibold">میانگین</th>
                    <th className="text-right py-3 px-4 font-semibold">وضعیت</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student) => (
                    <tr key={student.id} className="border-b border-border hover:bg-muted">
                      <td className="py-3 px-4">
                        <p className="font-semibold">{student.firstName} {student.lastName}</p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-sm text-muted-foreground">{student.email}</p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-sm">{student.enrollmentDate}</p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-semibold text-primary">{student.averageScore}%</p>
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-block px-3 py-1 bg-green-100 text-green-800 text-xs rounded-full dark:bg-green-900 dark:text-green-200">
                          {student.status === 'active' ? 'فعال' : 'غیرفعال'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>

          {/* Assignments Tab */}
          <TabsContent value="assignments" className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-foreground">
                تکالیف ({assignments.length})
              </h2>
              <Link href="/teacher/assignments">
                <Button>ایجاد تکلیف جدید</Button>
              </Link>
            </div>

            <div className="space-y-3">
              {assignments.map((assignment) => (
                <Card key={assignment.id} className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{assignment.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {assignment.description}
                      </p>
                      <div className="flex gap-4 mt-3">
                        <span className="text-xs text-muted-foreground">
                          موعد: {assignment.dueDate}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          کل امتیازات: {assignment.totalPoints}
                        </span>
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <div className="text-2xl font-bold text-primary">
                        {assignment.submitted}/{assignment.submissions}
                      </div>
                      <p className="text-xs text-muted-foreground">تحویل داده شده</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">تحلیل‌های کلاس</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="font-semibold text-foreground mb-4">توزیع نمرات</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">عالی (۹۰+)</p>
                    <div className="w-full bg-muted h-2 rounded">
                      <div className="bg-green-500 h-2 rounded" style={{ width: '35%' }} />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">۱۱ دانش‌آموز</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">خوب (۷۰-۸۹)</p>
                    <div className="w-full bg-muted h-2 rounded">
                      <div className="bg-blue-500 h-2 rounded" style={{ width: '50%' }} />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">۱۶ دانش‌آموز</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">متوسط (۵۰-۶۹)</p>
                    <div className="w-full bg-muted h-2 rounded">
                      <div className="bg-yellow-500 h-2 rounded" style={{ width: '12%' }} />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">۴ دانش‌آموز</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">نیاز به کمک (&lt;50)</p>
                    <div className="w-full bg-muted h-2 rounded">
                      <div className="bg-red-500 h-2 rounded" style={{ width: '3%' }} />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">۱ دانش‌آموز</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="font-semibold text-foreground mb-4">شاخص‌های کلیدی</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">میانگین کلاس</p>
                    <p className="text-3xl font-bold text-primary mt-1">
                      {classData.averageScore}%
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">نرخ تحویل</p>
                    <p className="text-3xl font-bold text-accent mt-1">
                      {Math.round(
                        (assignments.reduce((sum, a) => sum + a.submitted, 0) /
                          (assignments.reduce((sum, a) => sum + a.submissions, 0) || 1)) *
                          100
                      )}
                      %
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
  )
}
