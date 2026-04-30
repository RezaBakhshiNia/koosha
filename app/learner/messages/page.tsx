'use client'

import { LearnerLayout } from '@/components/layout/learner-layout'
import { FARSI_CONTENT } from '@/lib/constants/farsi-content'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState } from 'react'
import { Send, Search, Trash2 } from 'lucide-react'

interface Message {
  id: string
  sender: string
  senderAvatar: string
  content: string
  timestamp: string
  isRead: boolean
}

const mockMessages: Message[] = [
  {
    id: '1',
    sender: 'علی محمدی',
    senderAvatar: 'ع',
    content: 'سلام! چگونه می‌توانم در دوره Python شرکت کنم؟',
    timestamp: '۲ ساعت پیش',
    isRead: true,
  },
  {
    id: '2',
    sender: 'فاطمه احمدی',
    senderAvatar: 'ف',
    content: 'درس جدید UX Design منتشر شد. آن را مشاهده کنید!',
    timestamp: '۴ ساعت پیش',
    isRead: false,
  },
  {
    id: '3',
    sender: 'محمد رضایی',
    senderAvatar: 'م',
    content: 'پاسخ به سوال شما درباره Agile methodology...',
    timestamp: '۱ روز پیش',
    isRead: true,
  },
]

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>(mockMessages)
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(messages[0])
  const [searchQuery, setSearchQuery] = useState('')
  const [replyText, setReplyText] = useState('')

  const filteredMessages = messages.filter(m =>
    m.sender.includes(searchQuery) || m.content.includes(searchQuery)
  )

  const handleDeleteMessage = (id: string) => {
    setMessages(messages.filter(m => m.id !== id))
    if (selectedMessage?.id === id) {
      setSelectedMessage(messages.find(m => m.id !== id) || null)
    }
  }

  const handleSendReply = () => {
    if (replyText.trim() && selectedMessage) {
      // Mock sending reply
      console.log(`[v0] Sent reply to ${selectedMessage.sender}: ${replyText}`)
      setReplyText('')
    }
  }

  return (
    <LearnerLayout>
      <div className="space-y-6">
        <h1 className="text-4xl font-bold text-foreground">
          {FARSI_CONTENT.learner.messages.title}
        </h1>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Messages List */}
          <div className="lg:col-span-1 space-y-4">
            <Input
              placeholder={FARSI_CONTENT.common.search}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            <div className="space-y-2 max-h-[70vh] overflow-y-auto">
              {filteredMessages.length > 0 ? (
                filteredMessages.map((message) => (
                  <button
                    key={message.id}
                    onClick={() => setSelectedMessage(message)}
                    className={`w-full text-right p-4 rounded-lg transition-colors ${
                      selectedMessage?.id === message.id
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted hover:bg-muted/80 text-foreground'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold truncate">
                          {message.sender}
                        </p>
                        <p className="text-xs opacity-75 truncate">
                          {message.content}
                        </p>
                      </div>
                      <div className="w-8 h-8 bg-primary/80 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                        {message.senderAvatar}
                      </div>
                    </div>
                  </button>
                ))
              ) : (
                <p className="text-center text-muted-foreground p-4">
                  {FARSI_CONTENT.learner.messages.noMessages}
                </p>
              )}
            </div>
          </div>

          {/* Message Detail */}
          <div className="lg:col-span-2">
            {selectedMessage ? (
              <Card className="p-6 h-full flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between mb-6 pb-6 border-b border-border">
                  <div>
                    <p className="text-lg font-semibold text-foreground">
                      {selectedMessage.sender}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {selectedMessage.timestamp}
                    </p>
                  </div>
                  <Button
                    onClick={() => handleDeleteMessage(selectedMessage.id)}
                    variant="ghost"
                    size="sm"
                  >
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </div>

                {/* Message Content */}
                <div className="flex-1 mb-6">
                  <div className="bg-muted p-6 rounded-lg mb-4">
                    <p className="text-foreground leading-relaxed">
                      {selectedMessage.content}
                    </p>
                  </div>

                  {/* Sample replies */}
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground font-semibold">
                      پاسخ‌ها (۲)
                    </p>
                    <div className="bg-muted p-4 rounded-lg">
                      <p className="font-semibold text-foreground text-sm mb-1">
                        شما
                      </p>
                      <p className="text-sm text-muted-foreground mb-2">
                        ۱ ساعت پیش
                      </p>
                      <p className="text-foreground">
                        تشکر از پیام شما. بیشتر درباره این موضوع بدانید.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Reply Input */}
                <div className="border-t border-border pt-6 space-y-4">
                  <textarea
                    placeholder={FARSI_CONTENT.learner.messages.messagePlaceholder}
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    className="w-full p-4 bg-muted border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    rows={4}
                  />
                  <Button
                    onClick={handleSendReply}
                    disabled={!replyText.trim()}
                    className="gap-2"
                  >
                    <Send className="w-4 h-4" />
                    {FARSI_CONTENT.learner.messages.send}
                  </Button>
                </div>
              </Card>
            ) : (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground">
                  {FARSI_CONTENT.learner.messages.noMessages}
                </p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </LearnerLayout>
  )
}
