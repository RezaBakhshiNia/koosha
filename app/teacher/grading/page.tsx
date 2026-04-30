'use client'

import { FARSI_CONTENT } from '@/lib/constants/farsi-content'


import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { MOCK_ASSIGNMENTS, MOCK_SUBMISSIONS, getTeacherClasses } from '@/lib/mock-data'
import { CheckCircle, Clock } from 'lucide-react'
import { useState } from 'react'

export default function GradingPage() {
  const [selectedAssignment, setSelectedAssignment] = useState(MOCK_ASSIGNMENTS[0]?.id || '')
  const [grades, setGrades] = useState<Record<string, { score: string; feedback: string }>>({})
  const classes = getTeacherClasses('teacher-1')

  const assignment = MOCK_ASSIGNMENTS.find((a) => a.id === selectedAssignment)
  const submissions = selectedAssignment
    ? MOCK_SUBMISSIONS.filter((s) => s.assignmentId === selectedAssignment)
    : []

  const handleGradeChange = (submissionId: string, score: string) => {
    setGrades((prev) => ({
      ...prev,
      [submissionId]: {
        ...prev[submissionId],
        score,
      },
    }))
  }

  const handleFeedbackChange = (submissionId: string, feedback: string) => {
    setGrades((prev) => ({
      ...prev,
      [submissionId]: {
        ...prev[submissionId],
        feedback,
      },
    }))
  }

  const handleSubmit = (submissionId: string) => {
    console.log(`[v0] Graded submission ${submissionId}`)
  }

  const pendingSubmissions = submissions.filter((s) => s.status !== 'graded')

  return (
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            {FARSI_CONTENT.teacher.grading.title}
          </h1>
          <p className="text-muted-foreground mt-2">
            {pendingSubmissions.length} تکلیف در انتظار نمره‌دهی
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Assignment List */}
          <div className="lg:col-span-1">
            <h2 className="text-lg font-semibold text-foreground mb-4">تکالیف</h2>
            <div className="space-y-2">
              {MOCK_ASSIGNMENTS.map((a) => (
                <button
                  key={a.id}
                  onClick={() => setSelectedAssignment(a.id)}
                  className={`w-full text-right p-4 rounded-lg border transition-colors ${
                    selectedAssignment === a.id
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'border-border hover:bg-muted'
                  }`}
                >
                  <p className="font-semibold text-sm">{a.title}</p>
                  <p className="text-xs mt-1">
                    {classes.find((c) => c.id === a.classId)?.name}
                  </p>
                  <p className="text-xs mt-1 opacity-75">
                    {a.submitted}/{a.submissions} تحویل شده
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Grading Form */}
          <div className="lg:col-span-3">
            {assignment && submissions.length > 0 ? (
              <div className="space-y-6">
                {submissions.map((submission) => (
                  <Card key={submission.id} className="p-6">
                    <div className="space-y-4">
                      {/* Student Info */}
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-foreground">
                            {submission.studentName}
                          </h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            تحویل: {submission.submittedAt}
                          </p>
                        </div>
                        <div>
                          {submission.status === 'graded' ? (
                            <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                              <CheckCircle className="h-5 w-5" />
                              <span className="text-sm font-semibold">نمره‌دهی شده</span>
                            </div>
                          ) : (
                            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
                              <Clock className="h-5 w-5" />
                              <span className="text-sm font-semibold">معلق</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Grade Input */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-semibold text-foreground block mb-2">
                            نمره ({FARSI_CONTENT.teacher.grading.maxScore}: {assignment.totalPoints})
                          </label>
                          <Input
                            type="number"
                            min="0"
                            max={assignment.totalPoints}
                            placeholder="نمره را وارد کنید"
                            value={
                              grades[submission.id]?.score ||
                              submission.score ||
                              ''
                            }
                            onChange={(e) =>
                              handleGradeChange(submission.id, e.target.value)
                            }
                          />
                        </div>
                      </div>

                      {/* Feedback Textarea */}
                      <div>
                        <label className="text-sm font-semibold text-foreground block mb-2">
                          {FARSI_CONTENT.teacher.grading.feedback}
                        </label>
                        <textarea
                          placeholder="بازخورد خود را بنویسید..."
                          className="w-full p-3 border border-border rounded-lg bg-background text-foreground"
                          rows={4}
                          value={
                            grades[submission.id]?.feedback ||
                            submission.feedback ||
                            ''
                          }
                          onChange={(e) =>
                            handleFeedbackChange(submission.id, e.target.value)
                          }
                        />
                      </div>

                      {/* Action Buttons */}
                      {submission.status !== 'graded' && (
                        <div className="flex gap-2 justify-end pt-4 border-t border-border">
                          <Button
                            variant="outline"
                            onClick={() => {
                              setGrades((prev) => {
                                const newGrades = { ...prev }
                                delete newGrades[submission.id]
                                return newGrades
                              })
                            }}
                          >
                            لغو
                          </Button>
                          <Button
                            onClick={() => handleSubmit(submission.id)}
                            disabled={!grades[submission.id]?.score}
                          >
                            ثبت نمره
                          </Button>
                        </div>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="p-12 text-center">
                <p className="text-muted-foreground">
                  {selectedAssignment
                    ? 'هیچ تکلیف برای نمره‌دهی وجود ندارد'
                    : 'یک تکلیف انتخاب کنید'}
                </p>
              </Card>
            )}
          </div>
        </div>
      </div>
  )
}
