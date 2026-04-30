'use client'

import { FARSI_CONTENT } from '@/lib/constants/farsi-content'


import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
// import { useAuth } from '@/context/auth-context'
import { MOCK_CLASSES, MOCK_CLASS_STUDENTS } from '@/lib/mock-data'
import {
  Users,
  BookOpen,
  BarChart3,
  TrendingUp,
  AlertCircle,
  CheckCircle,
} from 'lucide-react'

export default function AdminDashboard() {
  // const { user } = useAuth()
  const totalTeachers = 25
  const totalStudents = MOCK_CLASS_STUDENTS.length
  const totalClasses = MOCK_CLASSES.length
  const enrollmentRate = 92
  const completionRate = 87

  const stats = [
    {
      label: FARSI_CONTENT.admin.dashboard.stats.totalTeachers,
      value: totalTeachers,
      icon: Users,
      color: 'text-blue-500',
    },
    {
      label: FARSI_CONTENT.admin.dashboard.stats.totalStudents,
      value: totalStudents,
      icon: Users,
      color: 'text-green-500',
    },
    {
      label: FARSI_CONTENT.admin.dashboard.stats.activeClasses,
      value: totalClasses,
      icon: BookOpen,
      color: 'text-purple-500',
    },
    {
      label: FARSI_CONTENT.admin.dashboard.stats.enrollmentRate,
      value: `${enrollmentRate}%`,
      icon: TrendingUp,
      color: 'text-orange-500',
    },
  ]

  return (
      <div className="space-y-8">
        {/* Welcome Section */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            {FARSI_CONTENT.admin.dashboard.welcome.replace('{name}', 'مدیر')}
          </h1>
          <p className="text-muted-foreground mt-2">
            یکشنبه، ۱۲ اسفند ۱۴۰۳
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.label} className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">{stat.label}</p>
                    <p className="text-3xl font-bold text-foreground mt-2">{stat.value}</p>
                  </div>
                  <Icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </Card>
            )
          })}
        </div>

        {/* System Health */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* System Status */}
          <Card className="p-6">
            <h2 className="text-xl font-bold text-foreground mb-4">
              {FARSI_CONTENT.admin.dashboard.systemHealth}
            </h2>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-100 dark:bg-green-900 rounded-lg">
                <div>
                  <p className="font-semibold text-green-900 dark:text-green-100">
                    سرور - عملکرد خوب
                  </p>
                  <p className="text-sm text-green-800 dark:text-green-200 mt-1">
                    استفاده CPU: ۲۳%
                  </p>
                </div>
                <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>

              <div className="flex items-center justify-between p-3 bg-green-100 dark:bg-green-900 rounded-lg">
                <div>
                  <p className="font-semibold text-green-900 dark:text-green-100">
                    پایگاه داده - عملکرد خوب
                  </p>
                  <p className="text-sm text-green-800 dark:text-green-200 mt-1">
                    استفاده: ۶۵%
                  </p>
                </div>
                <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>

              <div className="flex items-center justify-between p-3 bg-amber-100 dark:bg-amber-900 rounded-lg">
                <div>
                  <p className="font-semibold text-amber-900 dark:text-amber-100">
                    نسخه‌ی پشتیبان - توجه مورد نیاز
                  </p>
                  <p className="text-sm text-amber-800 dark:text-amber-200 mt-1">
                    آخرین نسخه‌ی پشتیبان: ۲ روز پیش
                  </p>
                </div>
                <AlertCircle className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              </div>
            </div>
          </Card>

          {/* Key Metrics */}
          <Card className="p-6">
            <h2 className="text-xl font-bold text-foreground mb-4">
              شاخص‌های کلیدی
            </h2>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">نرخ ثبت‌نام</span>
                  <span className="font-semibold">{enrollmentRate}%</span>
                </div>
                <div className="w-full bg-muted h-2 rounded-full">
                  <div
                    className="bg-primary h-2 rounded-full"
                    style={{ width: `${enrollmentRate}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">نرخ تکمیل</span>
                  <span className="font-semibold">{completionRate}%</span>
                </div>
                <div className="w-full bg-muted h-2 rounded-full">
                  <div
                    className="bg-accent h-2 rounded-full"
                    style={{ width: `${completionRate}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">نرخ فعالیت</span>
                  <span className="font-semibold">78%</span>
                </div>
                <div className="w-full bg-muted h-2 rounded-full">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: '78%' }}
                  />
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="p-6">
          <h2 className="text-xl font-bold text-foreground mb-4">
            {FARSI_CONTENT.admin.dashboard.recentActivity}
          </h2>

          <div className="space-y-3">
            <div className="flex items-start justify-between py-3 border-b border-border">
              <div>
                <p className="font-semibold text-foreground">معلم جدید ثبت‌نام کرد</p>
                <p className="text-sm text-muted-foreground mt-1">
                  محمد حسنی - ریاضی
                </p>
              </div>
              <span className="text-xs text-muted-foreground">۱ ساعت پیش</span>
            </div>

            <div className="flex items-start justify-between py-3 border-b border-border">
              <div>
                <p className="font-semibold text-foreground">کلاس جدید ایجاد شد</p>
                <p className="text-sm text-muted-foreground mt-1">
                  ریاضی پایه دهم - ب
                </p>
              </div>
              <span className="text-xs text-muted-foreground">۴ ساعت پیش</span>
            </div>

            <div className="flex items-start justify-between py-3">
              <div>
                <p className="font-semibold text-foreground">گزارش ماهانه ایجاد شد</p>
                <p className="text-sm text-muted-foreground mt-1">
                  گزارش عملکرد مدرسه
                </p>
              </div>
              <span className="text-xs text-muted-foreground">۱ روز پیش</span>
            </div>
          </div>
        </Card>
      </div>
  )
}
