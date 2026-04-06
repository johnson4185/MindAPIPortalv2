import { cn } from '@/lib/utils/cn'

interface HealthBarProps {
  score: number
  className?: string
}

export function HealthBar({ score, className }: HealthBarProps) {
  const color = score >= 90 ? 'bg-db-green' : score >= 70 ? 'bg-db-amber' : 'bg-db-red'
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <div className="w-20 h-2 bg-db-bg4 rounded-full overflow-hidden">
        <div className={cn('h-full rounded-full transition-all', color)} style={{ width: `${score}%` }} />
      </div>
      <span className="text-sm font-bold text-db-text2">{score}%</span>
    </div>
  )
}
