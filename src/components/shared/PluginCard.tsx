import { cn } from '@/lib/utils/cn'
import { Toggle } from '@/components/ui/Toggle'
import { Settings } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { PluginCategory } from '@/types/plugin.types'

interface PluginCardProps {
  name: string
  icon: LucideIcon
  description: string
  category: PluginCategory
  enabled: boolean
  onToggle?: (enabled: boolean) => void
  onConfigure?: () => void
}

const catStyle: Record<PluginCategory, { bg: string; text: string; iconBg: string }> = {
  auth:          { bg: 'bg-db-blue-dim',   text: 'text-db-blue',   iconBg: 'bg-db-blue-dim text-db-blue'   },
  traffic:       { bg: 'bg-db-amber-dim',  text: 'text-db-amber',  iconBg: 'bg-db-amber-dim text-db-amber'  },
  transform:     { bg: 'bg-db-purple-dim', text: 'text-db-purple', iconBg: 'bg-db-purple-dim text-db-purple' },
  observability: { bg: 'bg-db-green-dim',  text: 'text-db-green',  iconBg: 'bg-db-green-dim text-db-green'  },
  security:      { bg: 'bg-db-red-dim',    text: 'text-db-red',    iconBg: 'bg-db-red-dim text-db-red'     },
}

export function PluginCard({ name, icon: Icon, description, category, enabled, onToggle, onConfigure }: PluginCardProps) {
  const style = catStyle[category]

  return (
    <div className={cn(
      'bg-db-bg2 border border-db-border rounded-xl p-5 flex flex-col gap-3 transition-all hover:border-db-border2',
      enabled && 'border-[rgba(37,99,235,0.20)] bg-linear-to-br from-db-bg2 to-[rgba(37,99,235,0.03)]'
    )}>
      <div className="flex items-center gap-3">
        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center shrink-0', style.iconBg)}>
          <Icon size={18} strokeWidth={1.8} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-bold text-db-text">{name}</div>
          <span className={cn('text-xs font-bold capitalize px-1.5 py-0.5 rounded-md inline-block mt-0.5', style.bg, style.text)}>
            {category}
          </span>
        </div>
        {onToggle && <Toggle enabled={enabled} onChange={onToggle} />}
      </div>
      <p className="text-sm text-db-text2 leading-relaxed">{description}</p>
      {onConfigure && (
        <button
          onClick={onConfigure}
          className="flex items-center gap-2 text-xs font-bold text-db-text3 hover:text-db-red transition-colors mt-auto pt-2.5 border-t border-db-border"
        >
          <Settings size={13} />
          Configure
        </button>
      )}
    </div>
  )
}
