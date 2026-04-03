import { cn } from '@/lib/utils/cn'

interface ProgressBarProps {
  value: number
  color?: string
  className?: string
}

export function ProgressBar({ value, color = 'bg-db-red', className }: ProgressBarProps) {
  return (
    <div className={cn('h-[5px] bg-db-bg4 rounded-full overflow-hidden', className)}>
      <div
        className={cn('h-full rounded-full transition-all duration-600', color)}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  )
}
