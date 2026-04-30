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
import { FileText, Download, Share2 } from 'lucide-react'

const REPORTS = [
  {
    title: 'عملکرد تحصیلی',
    description: 'گزارش عملکرد دانش‌آموزان و معدل مدرسه',
    date: '۱۴۰۳/۱۰/۲۵',
  },
  {
    title: 'روند ثبت‌نام',
    description: 'آمار ثبت‌نام دانش‌آموزان طی سال تحصیلی',
    date: '۱۴۰۳/۱۰/۲۰',
  },
  {
    title: 'عملکرد معلمان',
    description: 'ارزیابی عملکرد معلمان و فعالیت آن‌ها',
    date: '۱۴۰۳/۱۰/۱۵',
  },
]

export default function ReportingPage() {
  return (
      <div className="space-y-8">
        <h1 className="text-3xl font-bold text-foreground">
          {FARSI_CONTENT.admin.reporting.title}
        </h1>

        {/* Report Generator */}
        <Card className="p-6">
          <h2 className="text-xl font-bold text-foreground mb-6">
            {FARSI_CONTENT.admin.reporting.generateReport}
          </h2>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-foreground block mb-2">
                {FARSI_CONTENT.admin.reporting.reportType}
              </label>
              <Select defaultValue="academic">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="academic">
                    {FARSI_CONTENT.admin.reporting.academicPerformance}
                  </SelectItem>
                  <SelectItem value="enrollment">
                    {FARSI_CONTENT.admin.reporting.enrollmentTrends}
                  </SelectItem>
                  <SelectItem value="teacher">
                    {FARSI_CONTENT.admin.reporting.teacherPerformance}
                  </SelectItem>
                  <SelectItem value="completion">
                    {FARSI_CONTENT.admin.reporting.courseCompletion}
                  </SelectItem>
                  <SelectItem value="engagement">
                    {FARSI_CONTENT.admin.reporting.studentEngagement}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground block mb-2">
                {FARSI_CONTENT.admin.reporting.dateRange}
              </label>
              <Select defaultValue="month">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="week">این هفته</SelectItem>
                  <SelectItem value="month">این ماه</SelectItem>
                  <SelectItem value="quarter">این سه‌ماهه</SelectItem>
                  <SelectItem value="year">این سال</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-2 pt-4">
              <Button className="gap-2">
                <FileText className="h-4 w-4" />
                {FARSI_CONTENT.admin.reporting.generateReport}
              </Button>
            </div>
          </div>
        </Card>

        {/* Recent Reports */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-4">
            گزارش‌های اخیر
          </h2>

          <div className="space-y-3">
            {REPORTS.map((report, idx) => (
              <Card key={idx} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-foreground">{report.title}</h3>
                    <p className="text-muted-foreground mt-1">{report.description}</p>
                    <p className="text-xs text-muted-foreground mt-2">{report.date}</p>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <Button size="sm" variant="outline" className="gap-2">
                      <Download className="h-4 w-4" />
                      دانلود
                    </Button>
                    <Button size="sm" variant="outline" className="gap-2">
                      <Share2 className="h-4 w-4" />
                      اشتراک
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
  )
}
