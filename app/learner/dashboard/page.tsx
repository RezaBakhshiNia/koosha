'use client'

import { LearnerLayout } from '@/components/layout/learner-layout'
import { useAuth } from '@/context/auth-context'
import { getCoursesWithProgress } from '@/lib/mock-data'
import { FARSI_CONTENT } from '@/lib/constants/farsi-content'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { BookOpen, Clock, Award, Zap } from 'lucide-react'

export default function DashboardPage() {
  // const { user } = useAuth()
  let user = {id: "1", name: ''}
  const courses = user ? getCoursesWithProgress(user.id) : []
  const activeCourses = courses.filter(c => c.progress < 100)
  const completedCourses = courses.filter(c => c.progress === 100)

  // Calculate stats
  const totalHours = courses.reduce((sum, c) => sum + (c.duration * (c.progress / 100)), 0)
  const totalCourses = courses.length
  const totalSkills = courses.length * 3 // Mock calculation

  return (
    <LearnerLayout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            {FARSI_CONTENT.learner.dashboard.title}
          </h1>
          <p className="text-muted-foreground text-lg">
            {FARSI_CONTENT.learner.dashboard.welcome.replace('{name}', user?.name || 'دوست')}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  {FARSI_CONTENT.learner.dashboard.stats.hoursLearned}
                </p>
                <p className="text-3xl font-bold text-foreground">
                  {Math.round(totalHours)}
                </p>
              </div>
              <Clock className="w-10 h-10 text-primary/40" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  {FARSI_CONTENT.learner.dashboard.stats.coursesEnrolled}
                </p>
                <p className="text-3xl font-bold text-foreground">
                  {totalCourses}
                </p>
              </div>
              <BookOpen className="w-10 h-10 text-primary/40" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  {FARSI_CONTENT.learner.dashboard.stats.certificatesEarned}
                </p>
                <p className="text-3xl font-bold text-foreground">
                  {completedCourses.length}
                </p>
              </div>
              <Award className="w-10 h-10 text-primary/40" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  {FARSI_CONTENT.learner.dashboard.stats.skillsLearned}
                </p>
                <p className="text-3xl font-bold text-foreground">
                  {totalSkills}
                </p>
              </div>
              <Zap className="w-10 h-10 text-primary/40" />
            </div>
          </Card>
        </div>

        {/* Continue Learning Section */}
        {activeCourses.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              {FARSI_CONTENT.learner.dashboard.continueLearning}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeCourses.slice(0, 3).map((course) => (
                <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <BookOpen className="w-12 h-12 text-primary/40" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
                      {course.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {course.instructor}
                    </p>
                    
                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs text-muted-foreground">پیشرفت</span>
                        <span className="text-xs font-semibold text-foreground">
                          {course.progress}%
                        </span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary transition-all"
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                    </div>

                    <Link href={`/learner/courses/${course.id}`}>
                      <Button className="w-full" variant="outline" size="sm">
                        {FARSI_CONTENT.learner.courses.continueCourse}
                      </Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Recommended Section */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-4">
            {FARSI_CONTENT.learner.dashboard.recommendedForYou}
          </h2>
          <Link href="/learner/courses">
            <Button>{FARSI_CONTENT.learner.dashboard.viewAll}</Button>
          </Link>
        </div>
      </div>
    </LearnerLayout>
  )
}
