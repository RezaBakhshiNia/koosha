'use client'

import { LearnerLayout } from '@/components/layout/learner-layout'
import { useAuth } from '@/context/auth-context'
import { getCoursesWithProgress } from '@/lib/mock-data'
import { FARSI_CONTENT } from '@/lib/constants/farsi-content'
import { Card } from '@/components/ui/card'
import { TrendingUp, Calendar, Target, Zap } from 'lucide-react'

export default function ProgressPage() {
  // const { user } = useAuth()
  let user = {id: "1", name: ''}
  const courses = user ? getCoursesWithProgress(user.id) : []

  // Calculate learning streak (mock)
  const learningStreak = 15

  // Calculate statistics
  const totalHours = courses.reduce((sum, c) => sum + (c.duration * (c.progress / 100)), 0)
  const averageProgress = courses.length > 0 
    ? Math.round(courses.reduce((sum, c) => sum + c.progress, 0) / courses.length)
    : 0
  const completedCourses = courses.filter(c => c.progress === 100).length
  const activeCoursesCount = courses.filter(c => c.progress > 0 && c.progress < 100).length

  // Generate mock weekly data
  const weeklyData = [
    { day: 'شنبه', hours: 2.5 },
    { day: 'یکشنبه', hours: 1.8 },
    { day: 'دوشنبه', hours: 3.2 },
    { day: 'سه‌شنبه', hours: 0.5 },
    { day: 'چهارشنبه', hours: 2.1 },
    { day: 'پنج‌شنبه', hours: 2.8 },
    { day: 'جمعه', hours: 1.5 },
  ]

  const maxHours = Math.max(...weeklyData.map(d => d.hours))

  return (
    <LearnerLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            {FARSI_CONTENT.learner.progress.title}
          </h1>
        </div>

        {/* Key Stats */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  {FARSI_CONTENT.learner.progress.overall}
                </p>
                <p className="text-3xl font-bold text-foreground">
                  {averageProgress}%
                </p>
              </div>
              <TrendingUp className="w-10 h-10 text-primary/40" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  {FARSI_CONTENT.learner.progress.learningStreak}
                </p>
                <p className="text-3xl font-bold text-foreground">
                  {learningStreak}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {FARSI_CONTENT.learner.progress.day}
                </p>
              </div>
              <Zap className="w-10 h-10 text-yellow-500/40" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  {FARSI_CONTENT.learner.progress.totalHours}
                </p>
                <p className="text-3xl font-bold text-foreground">
                  {Math.round(totalHours)}
                </p>
              </div>
              <Calendar className="w-10 h-10 text-blue-500/40" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  دوره‌های تکمیل‌شده
                </p>
                <p className="text-3xl font-bold text-foreground">
                  {completedCourses}
                </p>
              </div>
              <Target className="w-10 h-10 text-green-500/40" />
            </div>
          </Card>
        </div>

        {/* Weekly Activity Chart */}
        <Card className="p-6">
          <h2 className="text-2xl font-bold text-foreground mb-6">
            {FARSI_CONTENT.learner.progress.thisWeek}
          </h2>

          <div className="space-y-4">
            {weeklyData.map((day) => (
              <div key={day.day} className="flex items-center justify-between gap-4">
                <span className="text-sm font-medium text-foreground w-16">
                  {day.day}
                </span>
                <div className="flex-1 h-8 bg-muted rounded overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-accent transition-all"
                    style={{ width: `${(day.hours / maxHours) * 100}%` }}
                  />
                </div>
                <span className="text-sm font-semibold text-foreground w-12 text-right">
                  {day.hours} س
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Course Progress Details */}
        <Card className="p-6">
          <h2 className="text-2xl font-bold text-foreground mb-6">
            {FARSI_CONTENT.learner.progress.bySubject}
          </h2>

          <div className="space-y-6">
            {courses.map((course) => (
              <div key={course.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-foreground">
                    {course.title}
                  </h3>
                  <span className="text-sm font-semibold text-primary">
                    {course.progress}%
                  </span>
                </div>
                <div className="h-3 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>
                    {Math.round((course.lessonsCount * course.progress) / 100)} از {course.lessonsCount} درس
                  </span>
                  <span>
                    {Math.round(course.duration * (course.progress / 100))} ساعت تکمیل‌شده
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Achievements */}
        <Card className="p-6">
          <h2 className="text-2xl font-bold text-foreground mb-6">
            دستاوردها
          </h2>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              { icon: '🏆', title: 'شروع خوب', description: '۳ دوره ثبت‌نام شد' },
              { icon: '🔥', title: 'در حال پیشرفت', description: '۱۵ روز پیاپی یادگیری' },
              { icon: '⭐', title: 'تمام‌کننده', description: '۰ دوره تکمیل‌شد' },
            ].map((achievement, index) => (
              <div
                key={index}
                className="p-4 bg-muted rounded-lg text-center hover:shadow-md transition-shadow"
              >
                <div className="text-4xl mb-2">{achievement.icon}</div>
                <h3 className="font-semibold text-foreground mb-1">
                  {achievement.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {achievement.description}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </LearnerLayout>
  )
}
