'use client'

import { useState } from 'react'
import Link from 'next/link'
import { mockApis } from '@/lib/mock/data/apis.mock'
import { Table } from '@/components/ui/Table'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { HealthBar } from '@/components/shared/HealthBar'
import { formatNumber } from '@/lib/utils/formatters'
import { Card } from '@/components/ui/Card'
import { PlusCircle, Search, Settings, MoreHorizontal } from 'lucide-react'
import { useEnvStore } from '@/store/useEnvStore'
import { useRouter } from 'next/navigation'
import type { Api, ApiStatus } from '@/types/api.types'

function ApiRowMenu({ api }: { api: Api }) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  return (
    <div className="relative" onClick={e => e.stopPropagation()}>
      <button
        onClick={() => setOpen(v => !v)}
        className="p-1.5 rounded-lg text-db-text3 hover:text-db-text hover:bg-db-bg4 transition-colors"
      >
        <MoreHorizontal size={15} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-1 w-40 bg-white border border-db-border2 rounded-xl shadow-lg shadow-black/10 z-50 overflow-hidden py-1">
            <button
              onClick={() => { router.push(`/apis/${api.id}?tab=settings`); setOpen(false) }}
              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm font-bold text-db-text hover:bg-db-bg3 transition-colors"
            >
              <Settings size={13} className="text-db-text3" /> Configure
            </button>
          </div>
        </>
      )}
    </div>
  )
}

const statusBadge: Record<ApiStatus, 'green' | 'red' | 'amber' | 'gray'> = {
  active: 'green',
  deprecated: 'amber',
  draft: 'gray',
  retired: 'red',
}

export default function ApisPage() {
  const { environment } = useEnvStore()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  const envApis = mockApis.filter(api => api.environment === environment)

  const filtered = envApis.filter((api) => {
    const matchSearch = api.name.toLowerCase().includes(search.toLowerCase()) ||
      api.description.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'all' || api.status === statusFilter
    return matchSearch && matchStatus
  })

  const columns = [
    {
      key: 'name',
      header: 'API Name',
      render: (row: Api) => (
        <Link href={`/apis/${row.id}`} className="group">
          <div className="font-bold text-db-text group-hover:text-db-red2 transition-colors">{row.name}</div>
          <div className="text-xs text-db-text3">{row.version} · {row.serviceId || '—'}</div>
        </Link>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row: Api) => <Badge variant={statusBadge[row.status]}>{row.status}</Badge>,
    },
    {
      key: 'health',
      header: 'Health',
      render: (row: Api) => <HealthBar score={row.healthScore} />,
    },
    {
      key: 'traffic',
      header: 'Traffic',
      render: (row: Api) => (
        <span className="font-mono text-sm">{formatNumber(row.requestsPerMin)} <span className="text-db-text3 text-xs">rpm</span></span>
      ),
    },
    {
      key: 'error',
      header: 'Error Rate',
      render: (row: Api) => (
        <span className={`font-mono text-sm ${row.errorRate > 2 ? 'text-db-red2' : row.errorRate > 1 ? 'text-db-amber' : 'text-db-green'}`}>
          {row.errorRate}%
        </span>
      ),
    },
    {
      key: 'latency',
      header: 'P95 Latency',
      render: (row: Api) => <span className="font-mono text-sm">{row.p95Latency}ms</span>,
    },
    {
      key: 'consumers',
      header: 'Consumers',
      render: (row: Api) => <span className="font-mono text-sm">{row.consumerCount}</span>,
    },
    {
      key: 'actions',
      header: '',
      render: (row: Api) => <ApiRowMenu api={row} />,
    },
  ]

  return (
    <div className="space-y-5 animate-fade-up">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">APIs</h1>
          <p className="text-sm text-db-text3 mt-1">{envApis.length} APIs in {environment}</p>
        </div>
        <Link href="/publish">
          <Button size="sm"><PlusCircle size={14} /> Publish New API</Button>
        </Link>
      </div>

      {/* Status summary */}
      <div className="flex items-center gap-2 flex-wrap">
        {(['all', 'active', 'deprecated', 'draft'] as const).map((s) => {
          const count = s === 'all' ? envApis.length : envApis.filter((a) => a.status === s).length
          return (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all border ${
                statusFilter === s
                  ? 'bg-db-red text-white border-db-red'
                  : 'bg-db-bg2 border-db-border text-db-text2 hover:border-db-border2'
              }`}
            >
              {s === 'all' ? 'All' : s}
              <span className={`px-1.5 py-0.5 rounded text-[10px] font-black ${statusFilter===s ? 'bg-white/20 text-white' : 'bg-db-bg3 text-db-text3'}`}>{count}</span>
            </button>
          )
        })}
        <div className="ml-auto flex items-center gap-2 bg-db-bg2 border border-db-border rounded-lg px-3 h-9">
          <Search size={14} className="text-db-text3" />
          <input
            type="text"
            placeholder="Search APIs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent text-sm font-bold text-db-text placeholder:text-db-text3 w-48 outline-none"
          />
        </div>
      </div>

      <Card className="p-0! overflow-hidden">
        <Table columns={columns} data={filtered} keyFn={(row) => row.id} />
      </Card>
    </div>
  )
}
