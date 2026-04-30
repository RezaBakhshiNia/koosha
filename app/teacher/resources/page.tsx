'use client'

import { FARSI_CONTENT } from '@/lib/constants/farsi-content'


import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, Download, Share2, Trash2, File } from 'lucide-react'

const MOCK_RESOURCES = [
  { id: 1, name: 'فصل ۳ - ریاضی', type: 'pdf', date: '۱۲۰۳/۱۰/۱۵' },
  { id: 2, name: 'تصاویر فصل ۲', type: 'zip', date: '۱۲۰۳/۱۰/۱۰' },
  { id: 3, name: 'ویدیو: حل مسئله', type: 'video', date: '۱۲۰۳/۰۹/۲۵' },
]

export default function ResourcesPage() {
  return (
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground">
            {FARSI_CONTENT.teacher.resources.title}
          </h1>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            {FARSI_CONTENT.teacher.resources.uploadResource}
          </Button>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_RESOURCES.map((resource) => (
            <Card key={resource.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <File className="h-6 w-6 text-primary" />
                </div>
                <span className="text-xs bg-muted px-2 py-1 rounded text-muted-foreground">
                  {resource.type}
                </span>
              </div>

              <h3 className="font-semibold text-foreground">{resource.name}</h3>
              <p className="text-xs text-muted-foreground mt-2">
                {resource.date}
              </p>

              <div className="flex gap-2 mt-4">
                <Button size="sm" variant="outline" className="flex-1 gap-2">
                  <Download className="h-4 w-4" />
                  دانلود
                </Button>
                <Button size="sm" variant="outline" className="gap-2">
                  <Share2 className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline" className="text-destructive gap-2">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
  )
}
