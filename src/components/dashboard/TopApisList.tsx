'use client'

import { mockTrafficData } from '@/lib/mock/data/analytics.mock'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { formatNumber } from '@/lib/utils/formatters'

export function TopApisList() {
  return (
    <div className="bg-db-bg2 border border-db-border rounded-xl p-5">
      <h3 className="text-sm font-bold text-db-text mb-4">Top APIs by Traffic</h3>
      <div className="space-y-3.5">
        {mockTrafficData.topApis.map((api, i) => (
          <div key={api.name} className="flex items-center gap-3">
            <span className="w-5 text-xs font-mono text-db-text3 text-right">{i + 1}</span>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between mb-1">
                <span className="text-sm font-semibold text-db-text truncate">{api.name}</span>
                <span className="text-xs font-mono text-db-text2 shrink-0">{formatNumber(api.rpm)} rpm</span>
              </div>
              <ProgressBar value={api.pct} color="bg-db-red" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
