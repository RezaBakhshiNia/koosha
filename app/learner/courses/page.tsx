'use client'

import { LearnerLayout } from '@/components/layout/learner-layout'
import { useAuth } from '@/context/auth-context'
import { getCoursesWithProgress, getAllCourses } from '@/lib/mock-data'
import { FARSI_CONTENT } from '@/lib/constants/farsi-content'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Link from 'next/link'
import { BookOpen, Star, Users } from 'lucide-react'
import { useState, useMemo } from 'react'

type FilterStatus = 'all' | 'active' | 'completed'

export default function CoursesPage() {
  // const { user } = useAuth()
  let user = {id: "1", name: ''}
  const enrolledCourses = user ? getCoursesWithProgress(user.id) : []
  const allCourses = getAllCourses()
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all')

  // Filter courses based on search and status
  const filteredCourses = useMemo(() => {
    let filtered = enrolledCourses

    // Apply status filter
    if (filterStatus === 'active') {
      filtered = filtered.filter(c => c.progress < 100)
    } else if (filterStatus === 'completed') {
      filtered = filtered.filter(c => c.progress === 100)
    }

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(c =>
        c.title.includes(searchQuery) ||
        c.instructor.includes(searchQuery) ||
        c.category.includes(searchQuery)
      )
    }

    return filtered
  }, [enrolledCourses, searchQuery, filterStatus])

  return (
    <LearnerLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            {FARSI_CONTENT.learner.courses.title}
          </h1>
          <p className="text-muted-foreground">
            تعداد دوره‌های ثبت‌نام شده: {enrolledCourses.length}
          </p>
        </div>

        {/* Search and Filters */}
        <div className="space-y-4">
          <Input
            placeholder={FARSI_CONTENT.learner.courses.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="max-w-md"
          />

          <div className="flex gap-2 flex-wrap">
            {(['all', 'active', 'completed'] as const).map((status) => (
              <Button
                key={status}
                variant={filterStatus === status ? 'default' : 'outline'}
                onClick={() => setFilterStatus(status)}
              >
                {status === 'all' && 'همه'}
                {status === 'active' && FARSI_CONTENT.learner.courses.active}
                {status === 'completed' && FARSI_CONTENT.learner.courses.completed}
              </Button>
            ))}
          </div>
        </div>

        {/* Courses Grid */}
        {filteredCourses.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <Card
                key={course.id}
                className="overflow-hidden hover:shadow-lg transition-shadow flex flex-col"
              >
                {/* Course Image */}
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <BookOpen className="w-12 h-12 text-primary/40" />
                </div>

                <div className="p-4 flex flex-col flex-1">
                  {/* Title and Category */}
                  <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
                    {course.title}
                  </h3>
                  <p className="text-xs text-accent mb-3">
                    {course.category}
                  </p>

                  {/* Instructor */}
                  <p className="text-sm text-muted-foreground mb-3">
                    {course.instructor}
                  </p>

                  {/* Rating and Reviews */}
                  <div className="flex items-center gap-2 mb-3 text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold">{course.rating}</span>
                    </div>
                    <span className="text-muted-foreground">
                      ({course.reviews} نظر)
                    </span>
                  </div>

                  {/* Course Stats */}
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{course.enrolledCount}</span>
                    </div>
                    <div>
                      {course.lessonsCount} درس
                    </div>
                  </div>

                  {/* Progress Bar */}
                  {course.progress < 100 && (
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
                  )}

                  {/* Completion Badge */}
                  {course.progress === 100 && (
                    <div className="mb-4 p-2 bg-green-100 text-green-800 rounded text-center text-sm font-semibold">
                      ✓ {FARSI_CONTENT.learner.lessonsPlayer.completed}
                    </div>
                  )}

                  {/* Action Button */}
                  <Link href={`/learner/courses/${course.id}`} className="mt-auto">
                    <Button className="w-full" variant={course.progress === 100 ? 'outline' : 'default'}>
                      {course.progress === 100 
                        ? FARSI_CONTENT.learner.courses.completedCourse
                        : FARSI_CONTENT.learner.courses.continueCourse}
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground text-lg mb-4">
              {FARSI_CONTENT.learner.dashboard.noData}
            </p>
            <p className="text-muted-foreground">
              {FARSI_CONTENT.learner.dashboard.emptyState}
            </p>
          </Card>
        )}
      </div>
    </LearnerLayout>
  )
}
