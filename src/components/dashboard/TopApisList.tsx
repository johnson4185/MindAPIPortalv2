'use client'

import { mockTrafficData } from '@/lib/mock/data/analytics.mock'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { formatNumber } from '@/lib/utils/formatters'

export function TopApisList() {
  return (
    <div className="bg-db-bg2 border border-db-border rounded-xl p-5 flex flex-col">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-sm font-bold text-db-text">Top APIs by Traffic</h3>
        <span className="text-xs font-bold text-db-text3">Last 7 days</span>
      </div>
      <div className="space-y-4 flex-1">
        {mockTrafficData.topApis.map((api, i) => (
          <div key={api.name} className="flex items-center gap-3">
            <span className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-black shrink-0 ${
              i === 0 ? 'bg-db-red text-white' :
              i === 1 ? 'bg-db-red-dim text-db-red' :
              'bg-db-bg3 text-db-text3'
            }`}>
              {i + 1}
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between mb-1.5">
                <span className="text-sm font-bold text-db-text truncate">{api.name}</span>
                <span className="text-xs font-mono font-bold text-db-text2 shrink-0 ml-2">{formatNumber(api.rpm)} <span className="text-db-text3 font-bold">rpm</span></span>
              </div>
              <ProgressBar value={api.pct} color="bg-db-red" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
