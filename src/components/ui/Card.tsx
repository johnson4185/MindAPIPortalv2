import { cn } from '@/lib/utils/cn'

interface CardProps {
  children: React.ReactNode
  className?: string
  inset?: boolean
}

export function Card({ children, className, inset }: CardProps) {
  return (
    <div className={cn(
      'rounded-xl transition-colors',
      inset
        ? 'bg-db-bg3 border border-db-border p-3.5'
        : 'bg-db-bg2 border border-db-border p-5 hover:border-db-border2',
      className
    )}>
      {children}
    </div>
  )
}
