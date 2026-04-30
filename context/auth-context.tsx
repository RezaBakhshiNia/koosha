'use client'

import { createContext, useContext, useState, ReactNode, useEffect } from 'react'

export type UserRole = 'learner' | 'teacher' | 'school-admin'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (name: string, email: string, password: string, role: UserRole) => Promise<void>
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('koosha_user')
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch (error) {
        console.error('Failed to parse saved user', error)
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    // Mock login - validate email format
    if (!email.includes('@')) {
      throw new Error('ایمیل معتبر وارد کنید')
    }
    if (password.length < 6) {
      throw new Error('رمز عبور باید حداقل ۶ کاراکتر باشد')
    }

    // Mock successful login
    const mockUser: User = {
      id: Math.random().toString(),
      name: email.split('@')[0],
      email,
      role: 'learner',
    }

    setUser(mockUser)
    localStorage.setItem('koosha_user', JSON.stringify(mockUser))
  }

  const signup = async (name: string, email: string, password: string, role: UserRole) => {
    // Mock signup validation
    if (!name.trim()) {
      throw new Error('نام الزامی است')
    }
    if (!email.includes('@')) {
      throw new Error('ایمیل معتبر وارد کنید')
    }
    if (password.length < 8) {
      throw new Error('رمز عبور باید حداقل ۸ کاراکتر باشد')
    }

    // Mock successful signup
    const mockUser: User = {
      id: Math.random().toString(),
      name,
      email,
      role,
    }

    setUser(mockUser)
    localStorage.setItem('koosha_user', JSON.stringify(mockUser))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('koosha_user')
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        signup,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
