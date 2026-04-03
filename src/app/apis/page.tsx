'use client'

import { useState } from 'react'
import Link from 'next/link'
import { mockApis } from '@/lib/mock/data/apis.mock'
import { Table } from '@/components/ui/Table'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { HealthBar } from '@/components/shared/HealthBar'
import { formatNumber } from '@/lib/utils/formatters'
import { PlusCircle, Search } from 'lucide-react'
import type { Api, ApiStatus } from '@/types/api.types'

const statusBadge: Record<ApiStatus, 'green' | 'red' | 'amber' | 'gray'> = {
  active: 'green',
  deprecated: 'amber',
  draft: 'gray',
  retired: 'red',
}

export default function ApisPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  const filtered = mockApis.filter((api) => {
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
          <div className="font-semibold text-db-text group-hover:text-db-red2 transition-colors">{row.name}</div>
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
  ]

  return (
    <div className="space-y-5 animate-fade-up">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight">APIs</h1>
          <p className="text-sm text-db-text3 mt-0.5">{mockApis.length} registered APIs across all environments</p>
        </div>
        <Link href="/publish">
          <Button size="sm"><PlusCircle size={14} /> Publish New API</Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 bg-db-bg2 border border-db-border rounded-md px-3 h-9 flex-1 max-w-75">
          <Search size={14} className="text-db-text3" />
          <input
            type="text"
            placeholder="Search APIs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent text-sm text-db-text placeholder:text-db-text3 w-full outline-none"
          />
        </div>
        <div className="flex bg-db-bg2 border border-db-border rounded-md overflow-hidden">
          {['all', 'active', 'deprecated', 'draft'].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 text-xs font-semibold capitalize transition-all ${
                statusFilter === s ? 'bg-db-red text-white' : 'text-db-text3 hover:text-db-text'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <Table columns={columns} data={filtered} keyFn={(row) => row.id} />
    </div>
  )
}
