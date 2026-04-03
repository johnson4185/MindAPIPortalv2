'use client'

import { useState } from 'react'
import { mockConsumers } from '@/lib/mock/data/consumers.mock'
import { Table } from '@/components/ui/Table'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { formatNumber, timeAgo } from '@/lib/utils/formatters'
import { Plus, Search } from 'lucide-react'
import type { Consumer, ConsumerStatus } from '@/types/consumer.types'

const statusBadge: Record<ConsumerStatus, 'green' | 'amber' | 'red'> = {
  active: 'green',
  throttled: 'amber',
  suspended: 'red',
}

export default function ConsumersPage() {
  const [search, setSearch] = useState('')
  const [showCreate, setShowCreate] = useState(false)

  const filtered = mockConsumers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.owner.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-5 animate-fade-up">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight">Consumers</h1>
          <p className="text-sm text-db-text3 mt-0.5">{mockConsumers.length} registered API consumers</p>
        </div>
        <Button size="sm" onClick={() => setShowCreate(true)}><Plus size={14} /> Add Consumer</Button>
      </div>

      <div className="flex items-center gap-2 bg-db-bg2 border border-db-border rounded-md px-3 h-9 max-w-75">
        <Search size={14} className="text-db-text3" />
        <input
          type="text"
          placeholder="Search consumers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-transparent text-sm text-db-text placeholder:text-db-text3 w-full outline-none"
        />
      </div>

      <Table
        columns={[
          { key: 'name', header: 'Consumer', render: (r: Consumer) => (
            <div>
              <div className="font-semibold text-db-text">{r.name}</div>
              <div className="text-xs text-db-text3">{r.owner}</div>
            </div>
          )},
          { key: 'status', header: 'Status', render: (r: Consumer) => <Badge variant={statusBadge[r.status]}>{r.status}</Badge> },
          { key: 'apis', header: 'Subscribed APIs', render: (r: Consumer) => <span className="font-mono">{r.subscribedApis.length}</span> },
          { key: 'keys', header: 'Active Keys', render: (r: Consumer) => <span className="font-mono">{r.activeKeys}</span> },
          { key: 'requests', header: '24h Requests', render: (r: Consumer) => <span className="font-mono">{formatNumber(r.requestsLast24h)}</span> },
          { key: 'active', header: 'Last Active', render: (r: Consumer) => <span className="text-db-text2">{timeAgo(r.lastActiveAt)}</span> },
        ]}
        data={filtered}
        keyFn={(r) => r.id}
      />

      <Modal open={showCreate} onClose={() => setShowCreate(false)} title="Add Consumer"
        footer={<><Button variant="outline" onClick={() => setShowCreate(false)}>Cancel</Button><Button>Create</Button></>}
      >
        <div className="space-y-4">
          <Input label="Consumer Name" placeholder="e.g. MobileApp-iOS" />
          <Input label="Owner / Team" placeholder="e.g. Mobile Team" />
        </div>
      </Modal>
    </div>
  )
}
