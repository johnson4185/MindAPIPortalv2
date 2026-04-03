'use client'
import { useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils/cn'

interface Tab {
  id: string
  label: string
  content: ReactNode
}

interface TabsProps {
  tabs: Tab[]
  defaultTab?: string
  className?: string
}

export function Tabs({ tabs, defaultTab, className }: TabsProps) {
  const [active, setActive] = useState(defaultTab || tabs[0]?.id)

  return (
    <div className={className}>
      <div className="flex border-b border-db-border mb-5 gap-0.5">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={cn(
              'px-4 py-2.5 text-sm font-medium text-db-text2 -mb-px whitespace-nowrap transition-all border-b-2 border-transparent',
              active === tab.id && 'text-db-red2 border-db-red font-semibold'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.find(t => t.id === active)?.content}
    </div>
  )
}
