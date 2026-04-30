import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface FormContainerProps {
  children: ReactNode
  onSubmit?: (e: React.FormEvent<HTMLFormElement>) => void
  className?: string
}

export function FormContainer({ children, onSubmit, className }: FormContainerProps) {
  return (
    <form onSubmit={onSubmit} className={cn('space-y-4', className)}>
      {children}
    </form>
  )
}
