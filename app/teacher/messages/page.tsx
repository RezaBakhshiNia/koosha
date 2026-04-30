'use client'

import { FARSI_CONTENT } from '@/lib/constants/farsi-content'


import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, Plus, Trash2, Reply } from 'lucide-react'
import { useState } from 'react'

const MOCK_MESSAGES = [
  {
    id: 1,
    sender: 'علی محمدی',
    subject: 'سوال درباره‌ی درس',
    preview: 'نمی‌فهمم این بخش رو...',
    date: '۲ ساعت پیش',
    unread: true,
  },
  {
    id: 2,
    sender: 'مدرسه',
    subject: 'جلسه‌ی کارگروه معلمان',
    preview: 'جلسه‌ی کارگروه برای فردا...',
    date: '۱ روز پیش',
    unread: false,
  },
]

export default function MessagesPage() {
  const [selectedMessage, setSelectedMessage] = useState<number | null>(null)

  return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
        {/* Messages List */}
        <div className="lg:col-span-1">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="جستجو پیام‌ها..."
                  className="pr-10"
                />
              </div>
              <Button size="icon">
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-2">
              {MOCK_MESSAGES.map((message) => (
                <button
                  key={message.id}
                  onClick={() => setSelectedMessage(message.id)}
                  className={`w-full text-right p-4 rounded-lg border transition-colors ${
                    selectedMessage === message.id
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'border-border hover:bg-muted'
                  } ${message.unread ? 'font-semibold' : ''}`}
                >
                  <p className="text-sm">{message.sender}</p>
                  <p className={`text-xs mt-1 ${selectedMessage === message.id ? 'opacity-90' : 'text-muted-foreground'}`}>
                    {message.subject}
                  </p>
                  <p className={`text-xs mt-1 ${selectedMessage === message.id ? 'opacity-75' : 'text-muted-foreground'}`}>
                    {message.date}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Message View */}
        <div className="lg:col-span-2">
          {selectedMessage ? (
            <Card className="p-6 space-y-6 h-full flex flex-col">
              {MOCK_MESSAGES.find((m) => m.id === selectedMessage) && (
                <>
                  <div className="border-b border-border pb-4">
                    <h2 className="text-2xl font-bold text-foreground">
                      {MOCK_MESSAGES.find((m) => m.id === selectedMessage)?.subject}
                    </h2>
                    <p className="text-muted-foreground mt-1">
                      از: {MOCK_MESSAGES.find((m) => m.id === selectedMessage)?.sender}
                    </p>
                  </div>

                  <div className="flex-1">
                    <p className="text-foreground leading-relaxed">
                      {MOCK_MESSAGES.find((m) => m.id === selectedMessage)?.preview}
                    </p>
                  </div>

                  <div className="flex gap-2 pt-4 border-t border-border">
                    <Button className="gap-2">
                      <Reply className="h-4 w-4" />
                      پاسخ
                    </Button>
                    <Button variant="outline" className="text-destructive gap-2">
                      <Trash2 className="h-4 w-4" />
                      حذف
                    </Button>
                  </div>
                </>
              )}
            </Card>
          ) : (
            <Card className="p-12 text-center text-muted-foreground">
              یک پیام انتخاب کنید
            </Card>
          )}
        </div>
      </div>
  )
}
