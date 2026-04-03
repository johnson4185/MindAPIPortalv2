'use client'

import { useState } from 'react'
import { mockPlugins } from '@/lib/mock/data/plugins.mock'
import { PluginCard } from '@/components/shared/PluginCard'
import type { PluginCategory } from '@/types/plugin.types'

const categories: PluginCategory[] = ['auth', 'traffic', 'transform', 'security', 'observability']

export default function PluginsPage() {
  const [filter, setFilter] = useState<string>('all')
  const [enabledIds, setEnabledIds] = useState<Set<string>>(
    new Set(mockPlugins.filter((p) => p.enabled).map((p) => p.id))
  )

  const toggle = (id: string) => {
    setEnabledIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const filtered = filter === 'all' ? mockPlugins : mockPlugins.filter((p) => p.category === filter)

  return (
    <div className="space-y-5 animate-fade-up">
      <div>
        <h1 className="text-xl font-extrabold tracking-tight">Plugins</h1>
        <p className="text-sm text-db-text3 mt-0.5">{enabledIds.size} of {mockPlugins.length} plugins enabled</p>
      </div>

      {/* Category filter */}
      <div className="flex gap-2">
        {['all', ...categories].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold capitalize transition-all ${
              filter === cat ? 'bg-db-red text-white' : 'bg-db-bg2 border border-db-border text-db-text3 hover:text-db-text hover:border-db-border2'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3">
        {filtered.map((plugin) => (
          <PluginCard
            key={plugin.id}
            name={plugin.name}
            icon={plugin.icon}
            description={plugin.description}
            category={plugin.category}
            enabled={enabledIds.has(plugin.id)}
            onToggle={() => toggle(plugin.id)}
          />
        ))}
      </div>
    </div>
  )
}
