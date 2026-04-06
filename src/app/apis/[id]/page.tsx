'use client'

import { useState } from 'react'
import { mockApis } from '@/lib/mock/data/apis.mock'
import { mockPlugins } from '@/lib/mock/data/plugins.mock'
import { mockConsumers } from '@/lib/mock/data/consumers.mock'
import { mockTrafficData, mockTopEndpoints } from '@/lib/mock/data/analytics.mock'
import { useParams } from 'next/navigation'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Tabs } from '@/components/ui/Tabs'
import { Card } from '@/components/ui/Card'
import { Table } from '@/components/ui/Table'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { HealthBar } from '@/components/shared/HealthBar'
import { MethodPill } from '@/components/shared/MethodPill'
import { PluginCard } from '@/components/shared/PluginCard'
import { formatNumber, formatDate, timeAgo } from '@/lib/utils/formatters'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { ArrowLeft, Copy, Settings, AlertTriangle } from 'lucide-react'
import Link from 'next/link'
import toast from 'react-hot-toast'
import type { ApiStatus } from '@/types/api.types'

const statusMap: Record<ApiStatus, 'green' | 'red' | 'amber' | 'gray'> = {
  active: 'green', deprecated: 'amber', draft: 'gray', retired: 'red',
}

export default function ApiDetailPage() {
  const params = useParams()
  const api = mockApis.find((a) => a.id === params.id) ?? mockApis[0]
  const apiPlugins = mockPlugins.filter((p) => api.plugins.includes(p.slug))
  const apiConsumers = mockConsumers.filter((c) => c.subscribedApis.includes(api.id))

  // Configure modal state
  const [showConfigure, setShowConfigure] = useState(false)
  const [cfgName, setCfgName] = useState(api.name)
  const [cfgDescription, setCfgDescription] = useState(api.description)
  const [cfgStatus, setCfgStatus] = useState<ApiStatus>(api.status)
  const [cfgOwner, setCfgOwner] = useState(api.owner)
  const [cfgBackendUrl, setCfgBackendUrl] = useState(api.backendUrl)

  // Delete confirmation state
  const [showDelete, setShowDelete] = useState(false)

  const handleSaveConfigure = () => {
    toast.success(`API "${cfgName}" configuration saved`)
    setShowConfigure(false)
  }

  const handleClone = () => {
    toast.success(`API "${api.name}" cloned — new draft created`)
  }

  return (
    <div className="space-y-5 animate-fade-up">
      {/* Header */}
      <div className="flex items-start gap-4">
        <Link href="/apis" className="mt-1 p-1.5 rounded-md hover:bg-db-bg4 text-db-text2 hover:text-db-text transition-colors">
          <ArrowLeft size={18} />
        </Link>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold tracking-tight">{api.name}</h1>
            <Badge variant={statusMap[api.status]}>{api.status}</Badge>
            <Badge variant="gray" dot={false}>{api.version}</Badge>
          </div>
          <p className="text-sm text-db-text3 mt-0.5">{api.description}</p>
        </div>
        <div className="flex gap-2 shrink-0">
          <Button variant="outline" size="sm" onClick={handleClone}><Copy size={13} /> Clone</Button>
          <Button size="sm" onClick={() => setShowConfigure(true)}><Settings size={13} /> Configure</Button>
        </div>
      </div>

      {/* Mini Stats */}
      <div className="grid grid-cols-5 gap-3">
        {[
          { label: 'Health',     value: <HealthBar score={api.healthScore} /> },
          { label: 'Traffic',    value: <span className="text-lg font-bold font-mono text-db-text">{formatNumber(api.requestsPerMin)} <span className="text-xs text-db-text3">rpm</span></span> },
          { label: 'Error Rate', value: <span className={`text-lg font-bold font-mono ${api.errorRate > 2 ? 'text-db-red2' : 'text-db-green'}`}>{api.errorRate}%</span> },
          { label: 'P95 Latency', value: <span className="text-lg font-bold font-mono text-db-amber">{api.p95Latency}ms</span> },
          { label: 'Uptime',     value: <span className="text-lg font-bold font-mono text-db-green">{api.uptime}%</span> },
        ].map((s) => (
          <Card key={s.label} className="p-3.5!">
            <div className="text-[10px] font-bold uppercase tracking-wider text-db-text3 mb-1">{s.label}</div>
            {s.value}
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <Tabs
        tabs={[
          {
            id: 'overview',
            label: 'Overview',
            content: (
              <div className="grid grid-cols-2 gap-5">
                <Card>
                  <h3 className="text-sm font-bold mb-3">Service Info</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-db-text3">Service ID</span><span className="font-mono">{api.serviceId}</span></div>
                    <div className="flex justify-between"><span className="text-db-text3">Backend URL</span><span className="font-mono">{api.backendUrl}</span></div>
                    <div className="flex justify-between"><span className="text-db-text3">Owner</span><span>{api.owner}</span></div>
                    <div className="flex justify-between"><span className="text-db-text3">Created</span><span>{formatDate(api.createdAt)}</span></div>
                    <div className="flex justify-between"><span className="text-db-text3">Updated</span><span>{timeAgo(api.updatedAt)}</span></div>
                  </div>
                </Card>
                <Card>
                  <h3 className="text-sm font-bold mb-3">Authentication</h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {api.auth.map((a) => <Badge key={a} variant="blue">{a}</Badge>)}
                  </div>
                  <h3 className="text-sm font-bold mb-3">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {api.tags.map((t) => <Badge key={t} variant="gray" dot={false}>{t}</Badge>)}
                  </div>
                </Card>
              </div>
            ),
          },
          {
            id: 'traffic',
            label: 'Traffic',
            content: (
              <div className="space-y-4">
                <div className="h-62.5">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={mockTrafficData.hourly}>
                      <defs>
                        <linearGradient id="detailGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2563EB" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
                      <XAxis dataKey="hour" tick={{ fill: '#94A3B8', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}:00`} />
                      <YAxis tick={{ fill: '#94A3B8', fontSize: 12 }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.1)', borderRadius: 8, fontSize: 13, color: '#0F172A' }} />
                      <Area type="monotone" dataKey="requests" stroke="#2563EB" fill="url(#detailGrad)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            ),
          },
          {
            id: 'endpoints',
            label: 'Endpoints',
            content: (
              <Table
                columns={[
                  { key: 'method', header: 'Method', render: (r: typeof mockTopEndpoints[0]) => <MethodPill method={r.method} /> },
                  { key: 'path', header: 'Path', render: (r) => <span className="font-mono text-sm">{r.path}</span> },
                  { key: 'requests', header: 'Requests', render: (r) => <span className="font-mono">{r.requests}</span> },
                  { key: 'latency', header: 'Avg Latency', render: (r) => <span className="font-mono">{r.avgLatency}ms</span> },
                  { key: 'error', header: 'Error Rate', render: (r) => <span className={`font-mono ${r.errorRate > 1 ? 'text-db-red2' : 'text-db-green'}`}>{r.errorRate}%</span> },
                ]}
                data={mockTopEndpoints}
                keyFn={(r) => r.path + r.method}
              />
            ),
          },
          {
            id: 'plugins',
            label: 'Plugins',
            content: (
              <div className="grid grid-cols-2 gap-3">
                {apiPlugins.length > 0 ? apiPlugins.map((p) => (
                  <PluginCard key={p.id} name={p.name} icon={p.icon} description={p.description} category={p.category} enabled={p.enabled} />
                )) : (
                  <div className="col-span-2 text-center py-12 text-sm text-db-text3">No plugins configured</div>
                )}
              </div>
            ),
          },
          {
            id: 'consumers',
            label: 'Consumers',
            content: (
              <Table
                columns={[
                  {
                    key: 'name', header: 'Name',
                    render: (r: typeof apiConsumers[0]) => (
                      <Link href={`/consumers/${r.id}`} className="font-bold text-db-text hover:text-db-red2 transition-colors" onClick={e => e.stopPropagation()}>
                        {r.name}
                      </Link>
                    ),
                  },
                  { key: 'owner', header: 'Owner', render: (r) => <span className="text-db-text2">{r.owner}</span> },
                  { key: 'status', header: 'Status', render: (r) => <Badge variant={r.status === 'active' ? 'green' : r.status === 'throttled' ? 'amber' : 'red'}>{r.status}</Badge> },
                  { key: 'keys', header: 'Keys', render: (r) => <span className="font-mono">{r.activeKeys}</span> },
                  { key: 'reqs', header: '24h Requests', render: (r) => <span className="font-mono">{formatNumber(r.requestsLast24h)}</span> },
                ]}
                data={apiConsumers}
                keyFn={(r) => r.id}
              />
            ),
          },
          {
            id: 'versions',
            label: 'Versions',
            content: (
              <div className="space-y-3">
                {['v2.1.0', 'v2.0.0', 'v1.5.0'].map((v, i) => (
                  <Card key={v} className="flex items-center justify-between py-3!">
                    <div className="flex items-center gap-3">
                      <Badge variant={i === 0 ? 'green' : 'gray'}>{i === 0 ? 'current' : 'previous'}</Badge>
                      <span className="font-mono font-bold text-sm">{v}</span>
                    </div>
                    <span className="text-xs text-db-text3">{i === 0 ? 'Published 2 days ago' : `Published ${i * 3 + 2} months ago`}</span>
                  </Card>
                ))}
              </div>
            ),
          },
          {
            id: 'settings',
            label: 'Settings',
            content: (
              <Card>
                <h3 className="text-sm font-bold mb-3">Danger Zone</h3>
                <div className="flex items-center justify-between p-3 bg-db-red-dim/30 border border-[rgba(255,54,33,0.2)] rounded-lg">
                  <div>
                    <div className="text-sm font-bold">Delete this API</div>
                    <div className="text-xs text-db-text3">This will remove the API from Kong and all consumers will lose access.</div>
                  </div>
                  <Button variant="danger" size="sm" onClick={() => setShowDelete(true)}>Delete API</Button>
                </div>
              </Card>
            ),
          },
        ]}
      />

      {/* Configure Modal */}
      <Modal
        open={showConfigure}
        onClose={() => setShowConfigure(false)}
        title={`Configure — ${api.name}`}
        footer={
          <>
            <Button variant="outline" onClick={() => setShowConfigure(false)}>Cancel</Button>
            <Button onClick={handleSaveConfigure}>Save Configuration</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input label="API Name" value={cfgName} onChange={e => setCfgName(e.target.value)} />
          <Input label="Description" value={cfgDescription} onChange={e => setCfgDescription(e.target.value)} />
          <Input label="Owner" value={cfgOwner} onChange={e => setCfgOwner(e.target.value)} />
          <Input label="Backend URL" value={cfgBackendUrl} onChange={e => setCfgBackendUrl(e.target.value)} placeholder="https://your-service:8080" />
          <Select
            label="Status"
            value={cfgStatus}
            onChange={e => setCfgStatus(e.target.value as ApiStatus)}
            options={[
              { value: 'active',     label: 'Active' },
              { value: 'deprecated', label: 'Deprecated' },
              { value: 'draft',      label: 'Draft' },
              { value: 'retired',    label: 'Retired' },
            ]}
          />
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        open={showDelete}
        onClose={() => setShowDelete(false)}
        title="Delete API"
        footer={
          <>
            <Button variant="outline" onClick={() => setShowDelete(false)}>Cancel</Button>
            <Button
              variant="danger"
              onClick={() => {
                toast.success(`API "${api.name}" deleted`)
                setShowDelete(false)
              }}
            >
              Delete API
            </Button>
          </>
        }
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-[rgba(220,38,38,0.1)] flex items-center justify-center shrink-0">
            <AlertTriangle size={18} className="text-[#DC2626]" />
          </div>
          <div>
            <p className="text-sm font-bold text-db-text">Are you sure you want to delete <span className="text-[#DC2626]">{api.name}</span>?</p>
            <p className="text-sm text-db-text3 mt-1">This action cannot be undone. All consumers subscribed to this API will lose access immediately.</p>
          </div>
        </div>
      </Modal>
    </div>
  )
}
