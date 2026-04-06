'use client'

import { useState } from 'react'
import { mockTrafficData, mockTopEndpoints } from '@/lib/mock/data/analytics.mock'
import { mockApis } from '@/lib/mock/data/apis.mock'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, LineChart, Line, ComposedChart, Legend,
} from 'recharts'
import { Card } from '@/components/ui/Card'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { Table } from '@/components/ui/Table'
import { MethodPill } from '@/components/shared/MethodPill'
import { StatCard } from '@/components/shared/StatCard'
import { Activity, AlertTriangle, Clock, TrendingUp, Zap, ArrowUpRight } from 'lucide-react'
import { formatNumber } from '@/lib/utils/formatters'

const chartStyle = {
  background: '#FFFFFF',
  border: '1px solid rgba(0,0,0,0.1)',
  borderRadius: 8,
  fontSize: 13,
  color: '#0F172A',
}

const tickStyle = { fill: '#94A3B8', fontSize: 12 }

const tabs = ['Overview', 'Traffic', 'Latency', 'Errors', 'APIs']

// Build weekly error rate data
const weeklyWithErrorRate = mockTrafficData.weekly.map((d) => ({
  ...d,
  errorRate: +((d.errors / d.requests) * 100).toFixed(2),
}))

// Top APIs formatted for bar chart
const topApisChart = mockTrafficData.topApis.map((a) => ({ ...a, displayRpm: a.rpm }))

// Per-API health for comparison table
const apiComparison = mockApis.slice(0, 10).map((api) => ({
  id: api.id,
  name: api.name,
  version: api.version,
  rpm: api.requestsPerMin,
  errorRate: api.errorRate,
  p95: api.p95Latency,
  health: api.healthScore,
  status: api.status,
}))

export default function AnalyticsPage() {
  const [activeTab, setActiveTab] = useState('Overview')

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Analytics</h1>
          <p className="text-sm text-db-text3 mt-1">Gateway performance metrics — last 7 days</p>
        </div>
        <div className="flex items-center gap-1.5 bg-db-bg2 border border-db-border rounded-lg p-1">
          {['7d', '30d', '90d'].map((r) => (
            <button
              key={r}
              className={`px-3 py-1.5 rounded-md text-sm font-bold transition-all ${
                r === '7d' ? 'bg-db-red text-white' : 'text-db-text3 hover:text-db-text'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Total Requests (7d)" value="14.6M" change="12% vs prior week" changeType="up-good" accentColor="red" icon={<Activity size={18} className="text-db-red2" />} />
        <StatCard label="Avg Error Rate" value="0.42%" change="0.08% improved" changeType="down-good" accentColor="green" icon={<AlertTriangle size={18} className="text-db-green" />} />
        <StatCard label="P95 Latency" value="138ms" change="12ms from baseline" changeType="up-bad" accentColor="amber" icon={<Clock size={18} className="text-db-amber" />} />
        <StatCard label="Throughput" value="2.1M/day" change="8% this week" changeType="up-good" accentColor="blue" icon={<TrendingUp size={18} className="text-db-blue" />} />
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-1 border-b border-db-border">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 text-sm font-bold transition-all border-b-2 -mb-px ${
              activeTab === tab
                ? 'border-db-red text-db-red2'
                : 'border-transparent text-db-text3 hover:text-db-text'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'Overview' && (
        <div className="space-y-5">
          {/* Weekly requests + errors */}
          <Card>
            <h3 className="text-base font-bold text-db-text mb-4">Weekly Traffic & Error Rate</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={weeklyWithErrorRate}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
                  <XAxis dataKey="day" tick={tickStyle} axisLine={false} tickLine={false} />
                  <YAxis yAxisId="left" tick={tickStyle} axisLine={false} tickLine={false}
                    tickFormatter={(v) => v >= 1000000 ? `${(v / 1000000).toFixed(0)}M` : `${(v / 1000).toFixed(0)}K`} />
                  <YAxis yAxisId="right" orientation="right" tick={tickStyle} axisLine={false} tickLine={false}
                    tickFormatter={(v) => `${v}%`} />
                  <Tooltip contentStyle={chartStyle} />
                  <Bar yAxisId="left" dataKey="requests" fill="#2563EB" fillOpacity={0.7} radius={[3, 3, 0, 0]} name="Requests" />
                  <Line yAxisId="right" type="monotone" dataKey="errorRate" stroke="#D97706" strokeWidth={2} dot={{ fill: '#D97706', r: 3 }} name="Error Rate %" />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Top APIs + Status Breakdown */}
          <div className="grid grid-cols-2 gap-5">
            <Card>
              <h3 className="text-base font-bold text-db-text mb-4">Top APIs by Traffic</h3>
              <div className="space-y-3">
                {topApisChart.map((api, i) => (
                  <div key={api.name} className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className={`w-5 h-5 rounded flex items-center justify-center text-[11px] font-black shrink-0 ${i===0?'bg-db-red text-white':i===1?'bg-db-red-dim text-db-red':'bg-db-bg3 text-db-text3'}`}>{i+1}</span>
                        <span className="text-sm font-bold text-db-text">{api.name}</span>
                      </div>
                      <span className="text-xs font-mono font-bold text-db-text2">{formatNumber(api.rpm)} rpm</span>
                    </div>
                    <ProgressBar value={api.pct} color="bg-db-red" />
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <h3 className="text-base font-bold text-db-text mb-5">Response Status</h3>
              <div className="space-y-4">
                {mockTrafficData.statusBreakdown.map((s) => {
                  const total = mockTrafficData.statusBreakdown.reduce((a, b) => a + b.count, 0)
                  const pct = ((s.count / total) * 100).toFixed(1)
                  const label = s.status === '2xx' ? 'Success' : s.status === '4xx' ? 'Client Error' : 'Server Error'
                  return (
                    <div key={s.status} className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: s.fill }} />
                          <span className="text-sm font-bold text-db-text">{label}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-mono font-bold text-db-text2">{pct}%</span>
                          <span className="text-xs font-mono text-db-text3 w-14 text-right">{s.count >= 1000000 ? `${(s.count/1000000).toFixed(1)}M` : `${(s.count/1000).toFixed(0)}K`}</span>
                        </div>
                      </div>
                      <div className="h-2 bg-db-bg4 rounded-full overflow-hidden">
                        <div className="h-2 rounded-full transition-all" style={{ width: `${pct}%`, background: s.fill }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            </Card>
          </div>

          {/* Top Endpoints */}
          <Card>
            <h3 className="text-base font-bold text-db-text mb-4">Top Endpoints</h3>
            <Table
              columns={[
                { key: 'method', header: 'Method', render: (r: typeof mockTopEndpoints[0]) => <MethodPill method={r.method} /> },
                { key: 'path', header: 'Path', render: (r) => <span className="font-mono text-sm">{r.path}</span> },
                { key: 'requests', header: 'Requests', render: (r) => <span className="font-mono font-bold">{r.requests}</span> },
                { key: 'latency', header: 'Avg Latency', render: (r) => <span className="font-mono">{r.avgLatency}ms</span> },
                { key: 'error', header: 'Error Rate', render: (r) => <span className={`font-mono font-bold ${r.errorRate > 1 ? 'text-db-red2' : 'text-db-green'}`}>{r.errorRate}%</span> },
                { key: 'p99', header: 'P99', render: (r) => <span className="font-mono text-db-amber">{r.p99}ms</span> },
              ]}
              data={mockTopEndpoints}
              keyFn={(r) => r.path + r.method}
            />
          </Card>
        </div>
      )}

      {/* Traffic Tab */}
      {activeTab === 'Traffic' && (
        <div className="space-y-5">
          <Card>
            <h3 className="text-base font-bold text-db-text mb-4">Hourly Request Volume (Last 24h)</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockTrafficData.hourly}>
                  <defs>
                    <linearGradient id="trafficGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
                  <XAxis dataKey="hour" tick={tickStyle} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}:00`} />
                  <YAxis tick={tickStyle} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} />
                  <Tooltip contentStyle={chartStyle} formatter={(v) => [Number(v ?? 0).toLocaleString(), 'Requests']} />
                  <Area type="monotone" dataKey="requests" stroke="#2563EB" fill="url(#trafficGrad)" strokeWidth={2.5} name="Requests" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Peak Hour', value: '14:00', sub: '198,421 requests' },
              { label: 'Lowest Hour', value: '03:00', sub: '51,203 requests' },
              { label: 'Avg per Hour', value: '102K', sub: 'requests / hour' },
            ].map((s) => (
              <Card key={s.label} className="text-center py-5!">
                <div className="text-xs font-bold uppercase tracking-wider text-db-text3 mb-2">{s.label}</div>
                <div className="text-3xl font-extrabold text-db-text font-mono">{s.value}</div>
                <div className="text-sm text-db-text3 mt-1">{s.sub}</div>
              </Card>
            ))}
          </div>

          <Card>
            <h3 className="text-base font-bold text-db-text mb-4">Daily Request Totals (7d)</h3>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mockTrafficData.weekly}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
                  <XAxis dataKey="day" tick={tickStyle} axisLine={false} tickLine={false} />
                  <YAxis tick={tickStyle} axisLine={false} tickLine={false}
                    tickFormatter={(v) => `${(v / 1000000).toFixed(1)}M`} />
                  <Tooltip contentStyle={chartStyle} formatter={(v) => [Number(v ?? 0).toLocaleString(), 'Requests']} />
                  <Bar dataKey="requests" fill="#2563EB" fillOpacity={0.8} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      )}

      {/* Latency Tab */}
      {activeTab === 'Latency' && (
        <div className="space-y-5">
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'P50 Latency', value: '52ms', change: '3ms', color: 'text-db-green' },
              { label: 'P95 Latency', value: '138ms', change: '12ms', color: 'text-db-amber' },
              { label: 'P99 Latency', value: '248ms', change: '18ms', color: 'text-db-red2' },
            ].map((s) => (
              <Card key={s.label} className="py-5!">
                <div className="text-xs font-bold uppercase tracking-wider text-db-text3 mb-3">{s.label}</div>
                <div className={`text-3xl font-extrabold font-mono ${s.color}`}>{s.value}</div>
                <div className="text-sm text-db-text3 mt-1">{s.change} vs last week</div>
              </Card>
            ))}
          </div>

          <Card>
            <h3 className="text-base font-bold text-db-text mb-4">Latency Percentiles Over Time</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mockTrafficData.weekly.map((d, i) => ({
                  day: d.day,
                  p50: mockTrafficData.latencyPercentiles.p50[i],
                  p95: mockTrafficData.latencyPercentiles.p95[i],
                  p99: mockTrafficData.latencyPercentiles.p99[i],
                }))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
                  <XAxis dataKey="day" tick={tickStyle} axisLine={false} tickLine={false} />
                  <YAxis tick={tickStyle} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}ms`} />
                  <Tooltip contentStyle={chartStyle} formatter={(v) => [`${v ?? 0}ms`]} />
                  <Legend wrapperStyle={{ fontSize: 13, color: '#475569' }} />
                  <Line type="monotone" dataKey="p50" stroke="#16A34A" strokeWidth={2} dot={{ fill: '#16A34A', r: 3 }} name="P50" />
                  <Line type="monotone" dataKey="p95" stroke="#D97706" strokeWidth={2} dot={{ fill: '#D97706', r: 3 }} name="P95" />
                  <Line type="monotone" dataKey="p99" stroke="#2563EB" strokeWidth={2} dot={{ fill: '#2563EB', r: 3 }} name="P99" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card>
            <h3 className="text-base font-bold text-db-text mb-4">Slowest Endpoints</h3>
            <Table
              columns={[
                { key: 'method', header: 'Method', render: (r: typeof mockTopEndpoints[0]) => <MethodPill method={r.method} /> },
                { key: 'path', header: 'Path', render: (r) => <span className="font-mono text-sm">{r.path}</span> },
                { key: 'latency', header: 'Avg Latency', render: (r) => <span className={`font-mono font-bold ${r.avgLatency > 100 ? 'text-db-red2' : r.avgLatency > 50 ? 'text-db-amber' : 'text-db-green'}`}>{r.avgLatency}ms</span> },
                { key: 'p99', header: 'P99', render: (r) => <span className="font-mono text-db-amber">{r.p99}ms</span> },
                { key: 'requests', header: 'Requests', render: (r) => <span className="font-mono">{r.requests}</span> },
              ]}
              data={[...mockTopEndpoints].sort((a, b) => b.avgLatency - a.avgLatency)}
              keyFn={(r) => r.path + r.method}
            />
          </Card>
        </div>
      )}

      {/* Errors Tab */}
      {activeTab === 'Errors' && (
        <div className="space-y-5">
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Total Errors (7d)', value: '126.8K', change: '8.2% improved', color: 'text-db-red2' },
              { label: '4xx Client Errors', value: '112.8K', change: '89% of all errors', color: 'text-db-amber' },
              { label: '5xx Server Errors', value: '14.0K', change: '11% of all errors', color: 'text-db-red2' },
            ].map((s) => (
              <Card key={s.label} className="py-5!">
                <div className="text-xs font-bold uppercase tracking-wider text-db-text3 mb-3">{s.label}</div>
                <div className={`text-3xl font-extrabold font-mono ${s.color}`}>{s.value}</div>
                <div className="text-sm text-db-text3 mt-1">{s.change}</div>
              </Card>
            ))}
          </div>

          <Card>
            <h3 className="text-base font-bold text-db-text mb-4">Daily Error Volume</h3>
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockTrafficData.weekly}>
                  <defs>
                    <linearGradient id="errorGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
                  <XAxis dataKey="day" tick={tickStyle} axisLine={false} tickLine={false} />
                  <YAxis tick={tickStyle} axisLine={false} tickLine={false}
                    tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} />
                  <Tooltip contentStyle={chartStyle} formatter={(v) => [Number(v ?? 0).toLocaleString(), 'Errors']} />
                  <Area type="monotone" dataKey="errors" stroke="#2563EB" fill="url(#errorGrad)" strokeWidth={2} name="Errors" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card>
            <h3 className="text-base font-bold text-db-text mb-4">Highest Error Rate Endpoints</h3>
            <Table
              columns={[
                { key: 'method', header: 'Method', render: (r: typeof mockTopEndpoints[0]) => <MethodPill method={r.method} /> },
                { key: 'path', header: 'Path', render: (r) => <span className="font-mono text-sm">{r.path}</span> },
                { key: 'error', header: 'Error Rate', render: (r) => (
                  <div className="flex items-center gap-2">
                    <span className={`font-mono font-bold ${r.errorRate > 1 ? 'text-db-red2' : r.errorRate > 0.5 ? 'text-db-amber' : 'text-db-green'}`}>{r.errorRate}%</span>
                    <div className="flex-1 bg-db-bg4 rounded-full h-1.5 w-20">
                      <div
                        className={`h-1.5 rounded-full ${r.errorRate > 1 ? 'bg-db-red' : r.errorRate > 0.5 ? 'bg-db-amber' : 'bg-db-green'}`}
                        style={{ width: `${Math.min(r.errorRate * 25, 100)}%` }}
                      />
                    </div>
                  </div>
                )},
                { key: 'requests', header: 'Requests', render: (r) => <span className="font-mono">{r.requests}</span> },
                { key: 'latency', header: 'Avg Latency', render: (r) => <span className="font-mono">{r.avgLatency}ms</span> },
              ]}
              data={[...mockTopEndpoints].sort((a, b) => b.errorRate - a.errorRate)}
              keyFn={(r) => r.path + r.method}
            />
          </Card>
        </div>
      )}

      {/* APIs Tab */}
      {activeTab === 'APIs' && (
        <div className="space-y-5">
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: 'Total APIs', value: '24', icon: <Zap size={18} className="text-db-red2" /> },
              { label: 'Active', value: '18', icon: <Activity size={18} className="text-db-green" /> },
              { label: 'Deprecated', value: '4', icon: <AlertTriangle size={18} className="text-db-amber" /> },
              { label: 'Avg Health Score', value: '92%', icon: <TrendingUp size={18} className="text-db-blue" /> },
            ].map((s) => (
              <Card key={s.label} className="flex items-center gap-3 py-4!">
                <div className="p-2 bg-db-bg4 rounded-lg">{s.icon}</div>
                <div>
                  <div className="text-xs text-db-text3 font-bold">{s.label}</div>
                  <div className="text-xl font-extrabold text-db-text font-mono">{s.value}</div>
                </div>
              </Card>
            ))}
          </div>

          <Card>
            <h3 className="text-base font-bold text-db-text mb-4">API Performance Comparison</h3>
            <Table
              columns={[
                { key: 'name', header: 'API', render: (r: typeof apiComparison[0]) => (
                  <div>
                    <div className="font-bold text-db-text">{r.name}</div>
                    <div className="text-xs text-db-text3 font-mono">{r.version}</div>
                  </div>
                )},
                { key: 'rpm', header: 'Traffic (rpm)', render: (r) => <span className="font-mono font-bold">{formatNumber(r.rpm)}</span> },
                { key: 'errorRate', header: 'Error Rate', render: (r) => (
                  <span className={`font-mono font-bold ${r.errorRate > 2 ? 'text-db-red2' : r.errorRate > 1 ? 'text-db-amber' : 'text-db-green'}`}>
                    {r.errorRate}%
                  </span>
                )},
                { key: 'p95', header: 'P95 Latency', render: (r) => <span className="font-mono">{r.p95}ms</span> },
                { key: 'health', header: 'Health', render: (r) => (
                  <div className="flex items-center gap-2">
                    <div className="w-16 bg-db-bg4 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all ${r.health >= 90 ? 'bg-db-green' : r.health >= 70 ? 'bg-db-amber' : 'bg-db-red'}`}
                        style={{ width: `${r.health}%` }}
                      />
                    </div>
                    <span className="font-mono text-xs text-db-text2">{r.health}%</span>
                  </div>
                )},
                { key: 'link', header: '', render: (r) => (
                  <a href={`/apis/${r.id}`} className="text-db-text3 hover:text-db-red2 transition-colors">
                    <ArrowUpRight size={15} />
                  </a>
                )},
              ]}
              data={apiComparison}
              keyFn={(r) => r.id}
            />
          </Card>
        </div>
      )}
    </div>
  )
}
