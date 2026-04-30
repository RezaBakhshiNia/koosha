'use client'

import { FARSI_CONTENT } from '@/lib/constants/farsi-content'


import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Plus, Search, Edit, Trash2, RotateCcw } from 'lucide-react'
import { useState } from 'react'

const MOCK_USERS = [
  {
    id: 1,
    name: 'علی محمدی',
    email: 'ali@school.edu',
    role: 'معلم',
    joinDate: '۱۴۰۳/۰۹/۰۱',
    status: 'فعال',
  },
  {
    id: 2,
    name: 'فاطمه حسینی',
    email: 'fateme@school.edu',
    role: 'معلم',
    joinDate: '۱۴۰۳/۰۸/۱۵',
    status: 'فعال',
  },
  {
    id: 3,
    name: 'محمد رضایی',
    email: 'mohammad@school.edu',
    role: 'دانش‌آموز',
    joinDate: '۱۴۰۳/۰۹/۱۰',
    status: 'فعال',
  },
]

export default function UsersPage() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredUsers = MOCK_USERS.filter(
    (user) =>
      user.name.includes(searchTerm) ||
      user.email.includes(searchTerm)
  )

  return (
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground">
            {FARSI_CONTENT.admin.users.title}
          </h1>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            {FARSI_CONTENT.admin.users.addUser}
          </Button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute right-3 top-3 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder={FARSI_CONTENT.admin.users.searchUsers}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pr-10"
          />
        </div>

        {/* Users Table */}
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted">
                  <th className="text-right py-4 px-6 font-semibold">نام</th>
                  <th className="text-right py-4 px-6 font-semibold">ایمیل</th>
                  <th className="text-right py-4 px-6 font-semibold">نقش</th>
                  <th className="text-right py-4 px-6 font-semibold">تاریخ پیوستن</th>
                  <th className="text-right py-4 px-6 font-semibold">وضعیت</th>
                  <th className="text-right py-4 px-6 font-semibold">اقدام</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b border-border hover:bg-muted">
                    <td className="py-4 px-6">
                      <p className="font-semibold">{user.name}</p>
                    </td>
                    <td className="py-4 px-6">
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-sm">{user.role}</span>
                    </td>
                    <td className="py-4 px-6">
                      <p className="text-sm">{user.joinDate}</p>
                    </td>
                    <td className="py-4 px-6">
                      <span className="inline-block px-3 py-1 bg-green-100 text-green-800 text-xs rounded-full dark:bg-green-900 dark:text-green-200">
                        {user.status}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost" className="gap-2">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="gap-2">
                          <RotateCcw className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-destructive gap-2">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
  )
}
