'use client'

import { mockApis } from '@/lib/mock/data/apis.mock'
import { timeAgo } from '@/lib/utils/formatters'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

const actionStyle: Record<string, { label: string; cls: string }> = {
  published:          { label: 'Published',  cls: 'bg-db-green-dim text-db-green' },
  deprecated:         { label: 'Deprecated', cls: 'bg-db-amber-dim text-db-amber' },
  'created as draft': { label: 'Draft',      cls: 'bg-db-blue-dim  text-db-blue'  },
}

const events = mockApis.slice(0, 6).map((api) => {
  const action =
    api.status === 'deprecated' ? 'deprecated' :
    api.status === 'draft'      ? 'created as draft' :
    'published'
  return { id: api.id, action, name: api.name, version: api.version, actor: api.owner, at: api.updatedAt }
})

export function RecentEvents() {
  return (
    <div className="bg-db-bg2 border border-db-border rounded-2xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-base font-bold text-db-text">Recent Activity</h3>
        <Link href="/apis" className="text-sm font-bold text-db-red hover:text-db-red2 transition-colors">
          View all <ArrowRight size={14} />
        </Link>
      </div>

      {/* Rows */}
      <div className="divide-y divide-db-border">
        {events.map((evt) => {
          const s = actionStyle[evt.action] ?? actionStyle.published
          return (
            <div key={evt.id} className="flex items-center gap-4 py-3.5 hover:bg-db-bg3 -mx-2 px-2 rounded-xl transition-colors">
              {/* API name + version */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-db-text truncate">{evt.name}</p>
                <p className="text-sm text-db-text3 font-mono">{evt.version}</p>
              </div>
              {/* Action pill */}
              <span className={cn('text-xs font-bold px-2.5 py-1 rounded-full shrink-0', s.cls)}>
                {s.label}
              </span>
              {/* Time */}
              <span className="text-sm text-db-text3 shrink-0 w-16 text-right">{timeAgo(evt.at)}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
