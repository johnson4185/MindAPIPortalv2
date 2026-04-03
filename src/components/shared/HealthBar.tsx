import { cn } from '@/lib/utils/cn'

interface HealthBarProps {
  score: number
  className?: string
}

export function HealthBar({ score, className }: HealthBarProps) {
  const color = score >= 90 ? 'bg-db-green' : score >= 70 ? 'bg-db-amber' : 'bg-db-red'
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="w-16 h-1.5 bg-db-bg4 rounded-full overflow-hidden">
        <div className={cn('h-full rounded-full transition-all', color)} style={{ width: `${score}%` }} />
      </div>
      <span className={cn('text-xs font-semibold', {
        'text-db-green': score >= 90,
        'text-db-amber': score >= 70 && score < 90,
        'text-db-red2': score < 70,
      })}>
        {score}
      </span>
    </div>
  )
}
