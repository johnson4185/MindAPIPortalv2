'use client'

import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { mockTrafficData } from '@/lib/mock/data/analytics.mock'

export function TrafficChart() {
  return (
    <div className="bg-db-bg2 border border-db-border rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-db-text">Weekly Traffic</h3>
        <span className="text-xs text-db-text3">Last 7 days</span>
      </div>
      <div className="h-55">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={mockTrafficData.weekly}>
            <defs>
              <linearGradient id="reqGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FF3621" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#FF3621" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="errGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F5A623" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#F5A623" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="day" tick={{ fill: '#5C6B85', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#5C6B85', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => v >= 1000000 ? `${(v / 1000000).toFixed(1)}M` : `${(v / 1000).toFixed(0)}K`} />
            <Tooltip
              contentStyle={{ background: '#151922', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 13 }}
              labelStyle={{ color: '#9FAFC4' }}
              formatter={(value) => [Number(value).toLocaleString(), '']}
            />
            <Area type="monotone" dataKey="requests" stroke="#FF3621" fill="url(#reqGrad)" strokeWidth={2} name="Requests" />
            <Area type="monotone" dataKey="errors" stroke="#F5A623" fill="url(#errGrad)" strokeWidth={2} name="Errors" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
