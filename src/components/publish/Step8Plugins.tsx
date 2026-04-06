'use client'

import { mockPlugins } from '@/lib/mock/data/plugins.mock'
import { PluginCard } from '@/components/shared/PluginCard'
import { usePublishStore } from '@/store/usePublishStore'
import { useState } from 'react'
import type { PluginCategory } from '@/types/plugin.types'

const categories: PluginCategory[] = ['auth', 'traffic', 'transform', 'security', 'observability']

export function Step8Plugins() {
  const { selectedPluginIds, togglePlugin } = usePublishStore()
  const [filter, setFilter] = useState<string>('all')

  const filtered = filter === 'all' ? mockPlugins : mockPlugins.filter((p) => p.category === filter)

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-base font-bold text-db-text">Plugins</h2>
        <p className="text-sm text-db-text3 mt-1">{selectedPluginIds.size} plugins will be applied to this API</p>
      </div>

      <div className="flex gap-2 flex-wrap">
        {['all', ...categories].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-3 py-1.5 rounded-md text-xs font-bold capitalize transition-all ${
              filter === cat ? 'bg-db-red text-white' : 'bg-db-bg3 text-db-text3 hover:text-db-text'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {filtered.map((plugin) => (
          <PluginCard
            key={plugin.id}
            name={plugin.name}
            icon={plugin.icon}
            description={plugin.description}
            category={plugin.category}
            enabled={selectedPluginIds.has(plugin.id)}
            onToggle={() => togglePlugin(plugin.id)}
          />
        ))}
      </div>
    </div>
  )
}
