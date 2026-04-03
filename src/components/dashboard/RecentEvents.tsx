'use client'

import { mockApis } from '@/lib/mock/data/apis.mock'
import { Badge } from '@/components/ui/Badge'
import { timeAgo } from '@/lib/utils/formatters'

const events = mockApis.slice(0, 5).map((api) => ({
  id: api.id,
  action: api.status === 'deprecated' ? 'deprecated' : api.status === 'draft' ? 'created as draft' : 'published',
  api: api.name,
  version: api.version,
  actor: api.owner,
  timestamp: api.updatedAt,
}))

export function RecentEvents() {
  return (
    <div className="bg-db-bg2 border border-db-border rounded-xl p-5">
      <h3 className="text-sm font-bold text-db-text mb-4">Recent Events</h3>
      <div className="space-y-3">
        {events.map((evt) => (
          <div key={evt.id} className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-white/2">
            <div className="w-1.5 h-1.5 rounded-full bg-db-red mt-2 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm text-db-text">
                <span className="font-semibold">{evt.actor}</span>{' '}
                <span className="text-db-text2">{evt.action}</span>{' '}
                <span className="font-semibold">{evt.api}</span>{' '}
                <Badge variant="gray" dot={false}>{evt.version}</Badge>
              </p>
              <span className="text-xs text-db-text3">{timeAgo(evt.timestamp)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
