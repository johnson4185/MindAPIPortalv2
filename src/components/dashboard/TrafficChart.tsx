'use client'

import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { mockTrafficData } from '@/lib/mock/data/analytics.mock'

const tooltipStyle = { background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.1)', borderRadius: 8, fontSize: 13, color: '#0F172A' }
const tickStyle = { fill: '#94A3B8', fontSize: 12 }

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
                <stop offset="5%" stopColor="#2563EB" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="errGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#D97706" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#D97706" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
            <XAxis dataKey="day" tick={tickStyle} axisLine={false} tickLine={false} />
            <YAxis tick={tickStyle} axisLine={false} tickLine={false} tickFormatter={(v) => v >= 1000000 ? `${(v / 1000000).toFixed(1)}M` : `${(v / 1000).toFixed(0)}K`} />
            <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: '#475569' }} formatter={(value) => [Number(value).toLocaleString(), '']} />
            <Area type="monotone" dataKey="requests" stroke="#2563EB" fill="url(#reqGrad)" strokeWidth={2} name="Requests" />
            <Area type="monotone" dataKey="errors" stroke="#D97706" fill="url(#errGrad)" strokeWidth={2} name="Errors" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
