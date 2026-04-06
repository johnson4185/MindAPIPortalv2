import { cn } from '@/lib/utils/cn'

type BadgeVariant = 'green' | 'red' | 'amber' | 'blue' | 'purple' | 'gray'

interface BadgeProps {
  variant?: BadgeVariant
  children: React.ReactNode
  className?: string
  dot?: boolean
}

const variantStyles: Record<BadgeVariant, string> = {
  green:  'bg-db-green-dim  text-db-green  border-[rgba(21,128,61,0.2)]',
  red:    'bg-db-red-dim    text-db-red    border-[rgba(255,69,0,0.2)]',
  amber:  'bg-db-amber-dim  text-db-amber  border-[rgba(180,83,9,0.2)]',
  blue:   'bg-db-blue-dim   text-db-blue   border-[rgba(29,95,216,0.2)]',
  purple: 'bg-db-purple-dim text-db-purple border-[rgba(109,40,217,0.2)]',
  gray:   'bg-db-bg4        text-db-text2  border-db-border',
}

const dotColors: Record<BadgeVariant, string> = {
  green: 'bg-db-green', red: 'bg-db-red', amber: 'bg-db-amber',
  blue: 'bg-db-blue', purple: 'bg-db-purple', gray: 'bg-db-text3',
}

export function Badge({ variant = 'gray', children, className, dot = false }: BadgeProps) {
  return (
    <span className={cn(
      'inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold whitespace-nowrap border',
      variantStyles[variant],
      className
    )}>
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', dotColors[variant])} />}
      {children}
    </span>
  )
}
