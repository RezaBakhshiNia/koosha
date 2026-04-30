'use client'

import { FARSI_CONTENT } from '@/lib/constants/farsi-content'


import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { MOCK_ASSIGNMENTS, getTeacherClasses } from '@/lib/mock-data'
import { Plus, Search, Edit, Trash2 } from 'lucide-react'
import { useState } from 'react'

export default function AssignmentsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const classes = getTeacherClasses('teacher-1')

  const filteredAssignments = MOCK_ASSIGNMENTS.filter(
    (a) =>
      a.title.includes(searchTerm) ||
      classes.find((c) => c.id === a.classId)?.name.includes(searchTerm)
  )

  return (
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground">
            {FARSI_CONTENT.teacher.assignments.title}
          </h1>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            {FARSI_CONTENT.teacher.assignments.createAssignment}
          </Button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute right-3 top-3 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="جستجو تکالیف..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pr-10"
          />
        </div>

        {/* Assignments List */}
        <div className="space-y-3">
          {filteredAssignments.length > 0 ? (
            filteredAssignments.map((assignment) => {
              const cls = classes.find((c) => c.id === assignment.classId)
              const completionRate = Math.round(
                (assignment.submitted / assignment.submissions) * 100
              )

              return (
                <Card key={assignment.id} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-foreground">
                        {assignment.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-2">
                        {cls?.name} • موعد: {assignment.dueDate}
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {assignment.description}
                      </p>

                      {/* Progress Bar */}
                      <div className="mt-4 space-y-2">
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">نرخ تحویل</span>
                          <span className="font-semibold">{completionRate}%</span>
                        </div>
                        <div className="w-full bg-muted h-2 rounded-full">
                          <div
                            className="bg-primary h-2 rounded-full"
                            style={{ width: `${completionRate}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Stats & Actions */}
                    <div className="ml-6 text-right">
                      <div className="text-2xl font-bold text-primary mb-4">
                        {assignment.submitted}/{assignment.submissions}
                      </div>
                      <div className="flex gap-2 flex-col">
                        <Button size="sm" variant="outline" className="gap-2">
                          <Edit className="h-4 w-4" />
                          <span className="hidden sm:inline">ویرایش</span>
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-destructive hover:text-destructive gap-2"
                        >
                          <Trash2 className="h-4 w-4" />
                          <span className="hidden sm:inline">حذف</span>
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              )
            })
          ) : (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground">
                {FARSI_CONTENT.teacher.assignments.noAssignments}
              </p>
            </Card>
          )}
        </div>
      </div>
  )
}
