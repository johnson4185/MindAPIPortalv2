'use client'
import { cn } from '@/lib/utils/cn'

interface ToggleProps {
  enabled: boolean
  onChange: (val: boolean) => void
  label?: string
  className?: string
}

export function Toggle({ enabled, onChange, label, className }: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={() => onChange(!enabled)}
      className={cn('flex items-center gap-2.5 cursor-pointer select-none', className)}
    >
      <div className={cn(
        'w-[38px] h-[21px] rounded-full relative transition-colors border shrink-0',
        enabled ? 'bg-db-red border-db-red' : 'bg-db-bg5 border-db-border2'
      )}>
        <div className={cn(
          'absolute top-[2px] w-[15px] h-[15px] rounded-full transition-all',
          enabled ? 'left-[19px] bg-white' : 'left-[2px] bg-db-text3'
        )} />
      </div>
      {label && <span className="text-sm font-medium text-db-text2">{label}</span>}
    </button>
  )
}
