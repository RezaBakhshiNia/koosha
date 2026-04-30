'use client'

import { FARSI_CONTENT } from '@/lib/constants/farsi-content'


import { Card } from '@/components/ui/card'
import { BarChart3, TrendingUp, Users } from 'lucide-react'

export default function AnalyticsPage() {
  return (
      <div className="space-y-8">
        <h1 className="text-3xl font-bold text-foreground">
          {FARSI_CONTENT.admin.analytics.title}
        </h1>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm">
                  {FARSI_CONTENT.admin.analytics.averageScore}
                </p>
                <p className="text-3xl font-bold text-foreground mt-2">۸۱.۵%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-primary" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm">
                  {FARSI_CONTENT.admin.analytics.passRate}
                </p>
                <p className="text-3xl font-bold text-foreground mt-2">۹۲%</p>
              </div>
              <BarChart3 className="h-8 w-8 text-accent" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm">
                  {FARSI_CONTENT.admin.analytics.dropoutRate}
                </p>
                <p className="text-3xl font-bold text-foreground mt-2">۳.۵%</p>
              </div>
              <Users className="h-8 w-8 text-red-500" />
            </div>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <h2 className="text-xl font-bold text-foreground mb-6">
              {FARSI_CONTENT.admin.analytics.overallEngagement}
            </h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>این ماه</span>
                  <span className="font-semibold">۷۸%</span>
                </div>
                <div className="w-full bg-muted h-2 rounded-full">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '78%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>ماه گذشته</span>
                  <span className="font-semibold">۷۲%</span>
                </div>
                <div className="w-full bg-muted h-2 rounded-full">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '72%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>۲ ماه پیش</span>
                  <span className="font-semibold">۶۸%</span>
                </div>
                <div className="w-full bg-muted h-2 rounded-full">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '68%' }} />
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-bold text-foreground mb-6">
              {FARSI_CONTENT.admin.analytics.courseProgress}
            </h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>ریاضی</span>
                  <span className="font-semibold">۸۵%</span>
                </div>
                <div className="w-full bg-muted h-2 rounded-full">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>علوم</span>
                  <span className="font-semibold">۷۸%</span>
                </div>
                <div className="w-full bg-muted h-2 rounded-full">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '78%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>فارسی</span>
                  <span className="font-semibold">۸۲%</span>
                </div>
                <div className="w-full bg-muted h-2 rounded-full">
                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: '82%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>انگلیسی</span>
                  <span className="font-semibold">۷۵%</span>
                </div>
                <div className="w-full bg-muted h-2 rounded-full">
                  <div className="bg-orange-500 h-2 rounded-full" style={{ width: '75%' }} />
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* User Activity */}
        <Card className="p-6">
          <h2 className="text-xl font-bold text-foreground mb-6">
            {FARSI_CONTENT.admin.analytics.userActivity}
          </h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <span className="text-sm">دانش‌آموزان فعال امروز</span>
              <span className="font-bold text-primary">۱۲۳</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <span className="text-sm">معلمان فعال امروز</span>
              <span className="font-bold text-accent">۲۱</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <span className="text-sm">دستورالعمل‌های جدید امروز</span>
              <span className="font-bold text-green-500">۸</span>
            </div>
          </div>
        </Card>
      </div>
  )
}
