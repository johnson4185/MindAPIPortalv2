import { cn } from '@/lib/utils/cn'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import type { ReactNode } from 'react'

interface StatCardProps {
  label: string
  value: string | number
  change?: string
  changeType?: 'up-good' | 'up-bad' | 'down-good' | 'down-bad'
  accentColor: string
  icon: ReactNode
}

export function StatCard({ label, value, change, changeType, accentColor, icon }: StatCardProps) {
  const topBar: Record<string, string> = {
    red:    'after:bg-db-red',
    green:  'after:bg-db-green',
    amber:  'after:bg-db-amber',
    purple: 'after:bg-db-purple',
    blue:   'after:bg-db-blue',
  }
  const valueColor: Record<string, string> = {
    red:    'text-db-red',
    green:  'text-db-green',
    amber:  'text-db-amber',
    purple: 'text-db-purple',
    blue:   'text-db-blue',
  }
  const iconBg: Record<string, string> = {
    red:    'bg-db-red-dim',
    green:  'bg-db-green-dim',
    amber:  'bg-db-amber-dim',
    purple: 'bg-db-purple-dim',
    blue:   'bg-db-blue-dim',
  }

  const isGood = changeType === 'up-good' || changeType === 'down-good'
  const isBad  = changeType === 'up-bad'  || changeType === 'down-bad'
  const isUp   = changeType === 'up-good' || changeType === 'up-bad'
  const changeColor = isGood ? 'text-db-green' : isBad ? 'text-db-red2' : 'text-db-text3'
  const TrendIcon = isUp ? TrendingUp : changeType ? TrendingDown : Minus

  return (
    <div className={cn(
      'bg-db-bg2 border border-db-border rounded-2xl p-5 relative overflow-hidden transition-all hover:border-db-border2',
      'after:content-[""] after:absolute after:top-0 after:left-0 after:right-0 after:h-0.75',
      topBar[accentColor]
    )}>
      <div className="text-xs font-bold tracking-widest uppercase text-db-text3 mb-3">{label}</div>
      <div className={cn('text-3xl font-black tracking-tight leading-none mb-2', valueColor[accentColor] ?? 'text-db-text')}>
        {value}
      </div>
      {change && (
        <div className={cn('flex items-center gap-1 text-sm font-bold', changeColor)}>
          <TrendIcon size={13} strokeWidth={2.5} />
          {change}
        </div>
      )}
      <div className={cn('absolute top-5 right-5 w-10 h-10 rounded-xl flex items-center justify-center', iconBg[accentColor])}>
        {icon}
      </div>
    </div>
  )
}
