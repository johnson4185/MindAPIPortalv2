'use client'

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { mockTrafficData } from '@/lib/mock/data/analytics.mock'

export function ErrorBreakdown() {
  const total = mockTrafficData.statusBreakdown.reduce((s, d) => s + d.count, 0)

  return (
    <div className="bg-db-bg2 border border-db-border rounded-xl p-5">
      <h3 className="text-sm font-bold text-db-text mb-4">Status Breakdown</h3>
      <div className="flex items-center gap-6">
        <div className="w-35 h-35">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={mockTrafficData.statusBreakdown}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={65}
                dataKey="count"
                strokeWidth={0}
              >
                {mockTrafficData.statusBreakdown.map((entry) => (
                  <Cell key={entry.status} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#151922', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 13 }}
                formatter={(value) => [Number(value).toLocaleString(), '']}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-2.5 flex-1">
          {mockTrafficData.statusBreakdown.map((item) => (
            <div key={item.status} className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: item.color }} />
              <span className="text-sm text-db-text2 flex-1">{item.status}</span>
              <span className="text-sm font-bold font-mono text-db-text">{((item.count / total) * 100).toFixed(1)}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
