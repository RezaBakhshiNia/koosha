'use client'

import { useState, useMemo } from 'react'
import { LearnerLayout } from '@/components/layout/learner-layout'
import { LessonPlayer } from '@/components/learner/lesson-player'
import { getCourseById } from '@/lib/mock-data'
import { FARSI_CONTENT } from '@/lib/constants/farsi-content'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ChevronDown, ChevronUp, BookOpen, Clock, User } from 'lucide-react'
import { useParams } from 'next/navigation'

export default function CourseDetailPage() {
  const params = useParams()
  const courseId = params.courseId as string
  const course = getCourseById(courseId)
  const [selectedLessonIndex, setSelectedLessonIndex] = useState(0)
  const [expandedLessons, setExpandedLessons] = useState(true)

  if (!course) {
    return (
      <LearnerLayout>
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">
            {FARSI_CONTENT.learner.dashboard.noData}
          </p>
          <Link href="/learner/courses">
            <Button>{FARSI_CONTENT.common.back}</Button>
          </Link>
        </div>
      </LearnerLayout>
    )
  }

  const selectedLesson = course.lessons[selectedLessonIndex]

  const completedLessons = useMemo(
    () => course.lessons.filter(l => l.completed).length,
    [course.lessons]
  )

  const handleMarkComplete = () => {
    // Mock: Update lesson completion status
    console.log(`[v0] Marked lesson ${selectedLesson.id} as complete`)
  }

  const handlePrevious = () => {
    if (selectedLessonIndex > 0) {
      setSelectedLessonIndex(selectedLessonIndex - 1)
    }
  }

  const handleNext = () => {
    if (selectedLessonIndex < course.lessons.length - 1) {
      setSelectedLessonIndex(selectedLessonIndex + 1)
    }
  }

  return (
    <LearnerLayout>
      <div className="space-y-6">
        {/* Course Header */}
        <div className="flex items-start justify-between gap-6">
          <div className="flex-1">
            <Link href="/learner/courses" className="text-primary hover:underline text-sm mb-2 inline-block">
              ← بازگشت به دوره‌ها
            </Link>
            <h1 className="text-4xl font-bold text-foreground mb-2">
              {course.title}
            </h1>
            <div className="flex gap-6 text-muted-foreground text-sm">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                {course.instructor}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {course.duration} ساعت
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                {course.lessonsCount} درس
              </div>
            </div>
          </div>

          {/* Progress Summary */}
          <Card className="p-6 w-full md:w-64">
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">پیشرفت کلی</p>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl font-bold text-foreground">
                    {completedLessons}/{course.lessonsCount}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {Math.round((completedLessons / course.lessonsCount) * 100)}%
                  </span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all"
                    style={{ width: `${(completedLessons / course.lessonsCount) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Lesson Player */}
          <div className="lg:col-span-2">
            {selectedLesson && (
              <LessonPlayer
                lesson={selectedLesson}
                onMarkComplete={handleMarkComplete}
                onPrevious={handlePrevious}
                onNext={handleNext}
                hasPrevious={selectedLessonIndex > 0}
                hasNext={selectedLessonIndex < course.lessons.length - 1}
              />
            )}
          </div>

          {/* Lessons Sidebar */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-foreground">
                {FARSI_CONTENT.learner.courses.lessons}
              </h3>
              <button
                onClick={() => setExpandedLessons(!expandedLessons)}
                className="p-1 hover:bg-muted rounded"
              >
                {expandedLessons ? (
                  <ChevronUp className="w-5 h-5" />
                ) : (
                  <ChevronDown className="w-5 h-5" />
                )}
              </button>
            </div>

            {expandedLessons && (
              <div className="space-y-2 max-h-[70vh] overflow-y-auto">
                {course.lessons.map((lesson, index) => (
                  <button
                    key={lesson.id}
                    onClick={() => setSelectedLessonIndex(index)}
                    className={`w-full text-right p-3 rounded-lg transition-colors ${
                      selectedLessonIndex === index
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted hover:bg-muted/80 text-foreground'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <p className="text-sm font-medium truncate">
                          {lesson.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {lesson.duration} دقیقه
                        </p>
                      </div>
                      {lesson.completed && (
                        <div className="text-lg">✓</div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </LearnerLayout>
  )
}
