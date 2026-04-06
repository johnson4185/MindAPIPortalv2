'use client'

import { cn } from '@/lib/utils/cn'
import { Toggle } from '@/components/ui/Toggle'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

interface ControlPanelProps {
  icon: LucideIcon
  iconCls?: string
  title: string
  description: string
  enabled: boolean
  onToggle: (v: boolean) => void
  children?: ReactNode
}

export function ControlPanel({
  icon: Icon,
  iconCls = 'bg-db-red-dim text-db-red',
  title,
  description,
  enabled,
  onToggle,
  children,
}: ControlPanelProps) {
  return (
    <div className={cn(
      'rounded-xl border overflow-hidden transition-all duration-200',
      enabled
        ? 'bg-white border-[rgba(37,99,235,0.22)] shadow-[0_1px_6px_rgba(37,99,235,0.07)]'
        : 'bg-db-bg3 border-db-border'
    )}>
      <div className="flex items-center gap-4 px-5 py-4">
        <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center shrink-0', iconCls)}>
          <Icon size={17} strokeWidth={2} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-bold text-db-text leading-tight">{title}</div>
          <div className="text-xs text-db-text3 mt-0.5">{description}</div>
        </div>
        <Toggle enabled={enabled} onChange={onToggle} />
      </div>
      {enabled && children && (
        <div className="border-t border-db-border px-5 py-4 space-y-4">
          {children}
        </div>
      )}
    </div>
  )
}
