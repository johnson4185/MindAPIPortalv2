import { cn } from '@/lib/utils/cn'
import { Toggle } from '@/components/ui/Toggle'

interface PluginCardProps {
  name: string
  icon: string
  description: string
  category: string
  enabled: boolean
  onToggle?: (enabled: boolean) => void
}

export function PluginCard({ name, icon, description, category, enabled, onToggle }: PluginCardProps) {
  const catColors: Record<string, string> = {
    auth: 'bg-db-blue-dim',
    traffic: 'bg-db-amber-dim',
    transform: 'bg-db-purple-dim',
    observability: 'bg-db-green-dim',
    security: 'bg-db-red-dim',
  }

  return (
    <div className={cn(
      'bg-db-bg2 border border-db-border rounded-xl p-4.5 flex flex-col gap-2.5 transition-all hover:border-db-border2 hover:-translate-y-px',
      enabled && 'border-[rgba(255,54,33,0.3)] bg-linear-to-br from-db-bg2 to-[rgba(255,54,33,0.04)]'
    )}>
      <div className="flex items-center gap-3">
        <div className={cn('w-9.5 h-9.5 rounded-lg flex items-center justify-center text-[17px] shrink-0', catColors[category] || 'bg-db-bg4')}>
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-bold text-db-text">{name}</div>
          <div className="text-xs text-db-text3 capitalize">{category}</div>
        </div>
        {onToggle && <Toggle enabled={enabled} onChange={onToggle} />}
      </div>
      <p className="text-[13px] text-db-text2 leading-relaxed">{description}</p>
    </div>
  )
}
