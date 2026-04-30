'use client'

import { Lesson } from '@/lib/mock-data'
import { FARSI_CONTENT } from '@/lib/constants/farsi-content'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useState } from 'react'
import { Check, ChevronLeft, ChevronRight, Download, MessageCircle } from 'lucide-react'

interface LessonPlayerProps {
  lesson: Lesson
  onMarkComplete: () => void
  onPrevious?: () => void
  onNext?: () => void
  hasPrevious: boolean
  hasNext: boolean
}

type TabType = 'transcript' | 'resources' | 'notes' | 'discussion'

export function LessonPlayer({
  lesson,
  onMarkComplete,
  onPrevious,
  onNext,
  hasPrevious,
  hasNext,
}: LessonPlayerProps) {
  const [activeTab, setActiveTab] = useState<TabType>('transcript')
  const [isCompleted, setIsCompleted] = useState(lesson.completed)
  const [notes, setNotes] = useState('')

  const handleMarkComplete = () => {
    setIsCompleted(!isCompleted)
    onMarkComplete()
  }

  return (
    <div className="space-y-6">
      {/* Video Player */}
      <div className="space-y-4">
        <div className="aspect-video bg-black rounded-lg overflow-hidden">
          <iframe
            width="100%"
            height="100%"
            src={lesson.videoUrl}
            title={lesson.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Video Info */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {lesson.title}
            </h1>
            <p className="text-muted-foreground">
              {lesson.duration} دقیقه
            </p>
          </div>

          <Button
            onClick={handleMarkComplete}
            className={isCompleted ? 'bg-green-600 hover:bg-green-700' : ''}
          >
            {isCompleted ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                {FARSI_CONTENT.learner.lessonsPlayer.completed}
              </>
            ) : (
              FARSI_CONTENT.learner.lessonsPlayer.markComplete
            )}
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Card className="p-6">
        <div className="border-b border-border mb-6">
          <div className="flex gap-8 overflow-x-auto">
            {(['transcript', 'resources', 'notes', 'discussion'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab
                    ? 'border-primary text-foreground font-semibold'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab === 'transcript' && FARSI_CONTENT.learner.lessonsPlayer.transcript}
                {tab === 'resources' && FARSI_CONTENT.learner.lessonsPlayer.resources}
                {tab === 'notes' && FARSI_CONTENT.learner.lessonsPlayer.notes}
                {tab === 'discussion' && FARSI_CONTENT.learner.lessonsPlayer.discussion}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-4">
          {activeTab === 'transcript' && (
            <div className="prose prose-invert max-w-none">
              <p className="text-foreground leading-relaxed">
                {lesson.transcript}
              </p>
            </div>
          )}

          {activeTab === 'resources' && (
            <div className="space-y-3">
              {lesson.resources.length > 0 ? (
                lesson.resources.map((resource, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors"
                  >
                    <span className="text-foreground font-medium">{resource}</span>
                    <Button size="sm" variant="ghost">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                ))
              ) : (
                <p className="text-muted-foreground">
                  منابع برای این درس موجود نیست
                </p>
              )}
            </div>
          )}

          {activeTab === 'notes' && (
            <div className="space-y-4">
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="یادداشت‌های خود را اینجا بنویسید..."
                className="w-full p-4 bg-muted border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                rows={8}
              />
              <Button>{FARSI_CONTENT.common.save}</Button>
            </div>
          )}

          {activeTab === 'discussion' && (
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-1">
                  <textarea
                    placeholder="سوال یا نظری دارید؟ اینجا بنویسید..."
                    className="w-full p-4 bg-muted border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    rows={4}
                  />
                </div>
              </div>
              <Button className="gap-2">
                <MessageCircle className="w-4 h-4" />
                ارسال پیام
              </Button>

              {/* Sample Discussion */}
              <div className="mt-6 space-y-4">
                <div className="p-4 bg-muted rounded-lg">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-semibold">
                      ع
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground">علی احمدی</p>
                      <p className="text-sm text-muted-foreground mb-2">۲ روز پیش</p>
                      <p className="text-foreground">
                        این درس واقعاً مفید بود! می‌توانید در مورد کاربردهای عملی بیشتر توضیح دهید؟
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Navigation Buttons */}
      <div className="flex gap-4">
        <Button
          onClick={onPrevious}
          disabled={!hasPrevious}
          variant="outline"
          className="gap-2"
        >
          <ChevronRight className="w-4 h-4" />
          {FARSI_CONTENT.learner.lessonsPlayer.previousLesson}
        </Button>
        <Button
          onClick={onNext}
          disabled={!hasNext}
          className="gap-2"
        >
          {FARSI_CONTENT.learner.lessonsPlayer.nextLesson}
          <ChevronLeft className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
