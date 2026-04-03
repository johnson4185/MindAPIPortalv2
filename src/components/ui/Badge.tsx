import { cn } from '@/lib/utils/cn'

type BadgeVariant = 'green' | 'red' | 'amber' | 'blue' | 'purple' | 'gray'

interface BadgeProps {
  variant?: BadgeVariant
  children: React.ReactNode
  className?: string
  dot?: boolean
}

const variantStyles: Record<BadgeVariant, string> = {
  green: 'bg-db-green-dim text-db-green border-[rgba(38,208,124,0.2)]',
  red: 'bg-db-red-dim text-db-red2 border-[rgba(255,54,33,0.2)]',
  amber: 'bg-db-amber-dim text-db-amber border-[rgba(245,166,35,0.2)]',
  blue: 'bg-db-blue-dim text-db-blue border-[rgba(74,158,255,0.2)]',
  purple: 'bg-db-purple-dim text-db-purple border-[rgba(167,139,250,0.2)]',
  gray: 'bg-db-bg4 text-db-text2 border-db-border',
}

const dotColors: Record<BadgeVariant, string> = {
  green: 'bg-db-green',
  red: 'bg-db-red2',
  amber: 'bg-db-amber',
  blue: 'bg-db-blue',
  purple: 'bg-db-purple',
  gray: 'bg-db-text3',
}

export function Badge({ variant = 'gray', children, className, dot = true }: BadgeProps) {
  return (
    <span className={cn('inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap border', variantStyles[variant], className)}>
      {dot && <span className={cn('w-[5px] h-[5px] rounded-full shrink-0', dotColors[variant])} />}
      {children}
    </span>
  )
}
