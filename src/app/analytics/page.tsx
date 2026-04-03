'use client'

import { mockTrafficData, mockTopEndpoints } from '@/lib/mock/data/analytics.mock'
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LineChart, Line } from 'recharts'
import { Card } from '@/components/ui/Card'
import { Table } from '@/components/ui/Table'
import { MethodPill } from '@/components/shared/MethodPill'
import { StatCard } from '@/components/shared/StatCard'
import { Activity, AlertTriangle, Clock, TrendingUp } from 'lucide-react'

const chartStyle = { background: '#151922', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 13 }

export default function AnalyticsPage() {
  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="text-xl font-extrabold tracking-tight">Analytics</h1>
        <p className="text-sm text-db-text3 mt-0.5">Deep-dive into gateway performance metrics</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Total Requests (7d)" value="14.6M" change="↑ 12%" changeType="up-good" accentColor="red" icon={<Activity size={18} className="text-db-red2" />} />
        <StatCard label="Avg Error Rate" value="0.42%" change="↓ 0.08%" changeType="down-good" accentColor="green" icon={<AlertTriangle size={18} className="text-db-green" />} />
        <StatCard label="P95 Latency" value="138ms" change="↑ 12ms" changeType="up-bad" accentColor="amber" icon={<Clock size={18} className="text-db-amber" />} />
        <StatCard label="Throughput" value="2.1M/day" change="↑ 8%" changeType="up-good" accentColor="blue" icon={<TrendingUp size={18} className="text-db-blue" />} />
      </div>

      {/* Traffic Chart */}
      <Card>
        <h3 className="text-sm font-bold text-db-text mb-4">Hourly Traffic (Last 24h)</h3>
        <div className="h-65">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mockTrafficData.hourly}>
              <defs>
                <linearGradient id="anGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF3621" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#FF3621" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="hour" tick={{ fill: '#5C6B85', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}:00`} />
              <YAxis tick={{ fill: '#5C6B85', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={chartStyle} />
              <Area type="monotone" dataKey="requests" stroke="#FF3621" fill="url(#anGrad)" strokeWidth={2} name="Requests" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-4">
        {/* Latency Percentiles */}
        <Card>
          <h3 className="text-sm font-bold text-db-text mb-4">Latency Percentiles</h3>
          <div className="h-55">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockTrafficData.weekly.map((d, i) => ({
                day: d.day,
                p50: mockTrafficData.latencyPercentiles.p50[i],
                p95: mockTrafficData.latencyPercentiles.p95[i],
                p99: mockTrafficData.latencyPercentiles.p99[i],
              }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="day" tick={{ fill: '#5C6B85', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#5C6B85', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={chartStyle} />
                <Line type="monotone" dataKey="p50" stroke="#26D07C" strokeWidth={2} dot={false} name="P50" />
                <Line type="monotone" dataKey="p95" stroke="#F5A623" strokeWidth={2} dot={false} name="P95" />
                <Line type="monotone" dataKey="p99" stroke="#FF3621" strokeWidth={2} dot={false} name="P99" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Status Code Distribution */}
        <Card>
          <h3 className="text-sm font-bold text-db-text mb-4">Status Code Distribution</h3>
          <div className="h-55">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockTrafficData.statusBreakdown}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="status" tick={{ fill: '#5C6B85', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#5C6B85', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => v >= 1000000 ? `${(v / 1000000).toFixed(0)}M` : `${(v / 1000).toFixed(0)}K`} />
                <Tooltip contentStyle={chartStyle} formatter={(value) => [Number(value).toLocaleString(), 'Count']} />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {mockTrafficData.statusBreakdown.map((entry) => (
                    <rect key={entry.status} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Top Endpoints */}
      <Card>
        <h3 className="text-sm font-bold text-db-text mb-4">Top Endpoints</h3>
        <Table
          columns={[
            { key: 'method', header: 'Method', render: (r: typeof mockTopEndpoints[0]) => <MethodPill method={r.method} /> },
            { key: 'path', header: 'Path', render: (r) => <span className="font-mono text-sm">{r.path}</span> },
            { key: 'requests', header: 'Requests', render: (r) => <span className="font-mono">{r.requests}</span> },
            { key: 'latency', header: 'Avg Latency', render: (r) => <span className="font-mono">{r.avgLatency}ms</span> },
            { key: 'error', header: 'Error Rate', render: (r) => <span className={`font-mono ${r.errorRate > 1 ? 'text-db-red2' : 'text-db-green'}`}>{r.errorRate}%</span> },
            { key: 'p99', header: 'P99', render: (r) => <span className="font-mono">{r.p99}ms</span> },
          ]}
          data={mockTopEndpoints}
          keyFn={(r) => r.path + r.method}
        />
      </Card>
    </div>
  )
}
