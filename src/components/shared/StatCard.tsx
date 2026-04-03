import { cn } from '@/lib/utils/cn'

interface StatCardProps {
  label: string
  value: string | number
  change?: string
  changeType?: 'up-good' | 'up-bad' | 'down-good' | 'down-bad'
  accentColor: string
  icon: React.ReactNode
}

export function StatCard({ label, value, change, changeType, accentColor, icon }: StatCardProps) {
  const colorMap: Record<string, string> = {
    red: 'after:bg-db-red',
    green: 'after:bg-db-green',
    amber: 'after:bg-db-amber',
    purple: 'after:bg-db-purple',
    blue: 'after:bg-db-blue',
  }
  const valueColorMap: Record<string, string> = {
    red: 'text-db-red2',
    green: 'text-db-green',
    amber: 'text-db-amber',
    purple: 'text-db-purple',
    blue: 'text-db-blue',
  }
  const iconBgMap: Record<string, string> = {
    red: 'bg-db-red-dim',
    green: 'bg-db-green-dim',
    amber: 'bg-db-amber-dim',
    purple: 'bg-db-purple-dim',
    blue: 'bg-db-blue-dim',
  }

  return (
    <div className={cn(
      'bg-db-bg2 border border-db-border rounded-xl p-5 relative overflow-hidden transition-all hover:border-db-border2 hover:-translate-y-px',
      'after:content-[""] after:absolute after:top-0 after:left-0 after:right-0 after:h-0.5',
      colorMap[accentColor]
    )}>
      <div className="text-xs font-semibold tracking-wider uppercase text-db-text3">{label}</div>
      <div className={cn('text-[30px] font-extrabold tracking-tighter mt-2 mb-0.5', valueColorMap[accentColor] || 'text-db-text')}>
        {value}
      </div>
      {change && (
        <div className={cn('text-xs font-semibold mt-1', {
          'text-db-green': changeType === 'up-good' || changeType === 'down-good',
          'text-db-red2': changeType === 'up-bad' || changeType === 'down-bad',
          'text-db-amber': !changeType,
        })}>
          {change}
        </div>
      )}
      <div className={cn('absolute top-4.5 right-4.5 w-9 h-9 rounded-lg flex items-center justify-center', iconBgMap[accentColor])}>
        {icon}
      </div>
    </div>
  )
}
