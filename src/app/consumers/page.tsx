'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { mockConsumers } from '@/lib/mock/data/consumers.mock'
import { mockConsumerKeys } from '@/lib/mock/data/consumerKeys.mock'
import { mockApis } from '@/lib/mock/data/apis.mock'
import { Table } from '@/components/ui/Table'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { formatNumber, timeAgo, formatDate } from '@/lib/utils/formatters'
import { Plus, Search, Key, Trash2, RefreshCw, Copy, Check, Edit2, MoreHorizontal } from 'lucide-react'
import toast from 'react-hot-toast'
import type { Consumer, ConsumerStatus, ConsumerKey } from '@/types/consumer.types'

const statusBadge: Record<ConsumerStatus, 'green' | 'amber' | 'red'> = {
  active: 'green',
  throttled: 'amber',
  suspended: 'red',
}

function RowMenu({ onEdit, onKeys }: { onEdit: () => void; onKeys: () => void }) {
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
              onClick={() => { onEdit(); setOpen(false) }}
              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm font-bold text-db-text hover:bg-db-bg3 transition-colors"
            >
              <Edit2 size={13} className="text-db-text3" /> Edit
            </button>
            <button
              onClick={() => { onKeys(); setOpen(false) }}
              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm font-bold text-db-text hover:bg-db-bg3 transition-colors"
            >
              <Key size={13} className="text-db-text3" /> Manage Keys
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default function ConsumersPage() {
  const router = useRouter()
  const [search, setSearch] = useState('')
  const [showCreate, setShowCreate] = useState(false)

  // Edit state
  const [editConsumer, setEditConsumer] = useState<Consumer | null>(null)
  const [editName, setEditName] = useState('')
  const [editOwner, setEditOwner] = useState('')
  const [editStatus, setEditStatus] = useState<ConsumerStatus>('active')

  // Keys state
  const [keysConsumer, setKeysConsumer] = useState<Consumer | null>(null)
  const [keys, setKeys] = useState<ConsumerKey[]>(mockConsumerKeys)
  const [newKeyName, setNewKeyName] = useState('')
  const [copiedId, setCopiedId] = useState<string | null>(null)

  // Create state
  const [newName, setNewName] = useState('')
  const [newOwner, setNewOwner] = useState('')

  const consumerKeys = keysConsumer ? keys.filter(k => k.consumerId === keysConsumer.id) : []

  const filtered = mockConsumers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.owner.toLowerCase().includes(search.toLowerCase())
  )

  const openEdit = (c: Consumer) => {
    setEditConsumer(c)
    setEditName(c.name)
    setEditOwner(c.owner)
    setEditStatus(c.status)
  }

  const generateKey = () => {
    if (!keysConsumer) return
    const newKey: ConsumerKey = {
      id: 'key_' + Date.now(),
      consumerId: keysConsumer.id,
      apiId: keysConsumer.subscribedApis[0] ?? 'api_001',
      keyMasked: 'sk_live_****' + Math.random().toString(36).slice(2, 6),
      createdAt: new Date().toISOString(),
      lastUsedAt: new Date().toISOString(),
    }
    setKeys(prev => [...prev, newKey])
    setNewKeyName('')
    toast.success('API key generated')
  }

  const revokeKey = (keyId: string) => {
    setKeys(prev => prev.filter(k => k.id !== keyId))
    toast.success('Key revoked')
  }

  const copyKey = (keyId: string, masked: string) => {
    navigator.clipboard.writeText(masked).catch(() => {})
    setCopiedId(keyId)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const getApiName = (apiId: string) => mockApis.find(a => a.id === apiId)?.name ?? apiId

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Consumers</h1>
          <p className="text-sm text-db-text3 mt-1">{mockConsumers.length} registered API consumers</p>
        </div>
        <Button onClick={() => setShowCreate(true)}>
          <Plus size={18} /> Add Consumer
        </Button>
      </div>

      {/* Search */}
      <div className="flex items-center gap-2.5 bg-db-bg2 border border-db-border rounded-xl px-3.5 h-10 max-w-sm">
        <Search size={15} className="text-db-text3 shrink-0" strokeWidth={2} />
        <input
          type="text"
          placeholder="Search consumers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-transparent text-sm font-bold text-db-text placeholder:text-db-text3 w-full outline-none"
        />
      </div>

      <Card className="p-0! overflow-hidden">
        <Table
          columns={[
            {
              key: 'name', header: 'Consumer',
              render: (r: Consumer) => (
                <div>
                  <div className="font-bold text-db-text">{r.name}</div>
                  <div className="text-xs text-db-text3 font-bold mt-0.5">{r.owner}</div>
                </div>
              ),
            },
            {
              key: 'status', header: 'Status',
              render: (r: Consumer) => <Badge variant={statusBadge[r.status]}>{r.status}</Badge>,
            },
            {
              key: 'apis', header: 'Subscribed APIs',
              render: (r: Consumer) => <span className="font-bold font-mono">{r.subscribedApis.length}</span>,
            },
            {
              key: 'keys', header: 'API Keys',
              render: (r: Consumer) => (
                <span className="font-bold font-mono">{keys.filter(k => k.consumerId === r.id).length}</span>
              ),
            },
            {
              key: 'requests', header: '24h Requests',
              render: (r: Consumer) => <span className="font-bold font-mono">{formatNumber(r.requestsLast24h)}</span>,
            },
            {
              key: 'active', header: 'Last Active',
              render: (r: Consumer) => <span className="text-db-text2 font-bold">{timeAgo(r.lastActiveAt)}</span>,
            },
            {
              key: 'actions', header: '',
              render: (r: Consumer) => (
                <RowMenu
                  onEdit={() => openEdit(r)}
                  onKeys={() => setKeysConsumer(r)}
                />
              ),
            },
          ]}
          data={filtered}
          keyFn={(r) => r.id}
          onRowClick={(r) => router.push(`/consumers/${r.id}`)}
        />
      </Card>

      {/* Add Consumer Modal */}
      <Modal
        open={showCreate}
        onClose={() => setShowCreate(false)}
        title="Add Consumer"
        footer={
          <>
            <Button variant="outline" onClick={() => setShowCreate(false)}>Cancel</Button>
            <Button onClick={() => {
              toast.success(`Consumer "${newName}" created`)
              setShowCreate(false)
              setNewName('')
              setNewOwner('')
            }}>
              Create Consumer
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input label="Consumer Name" placeholder="e.g. MobileApp-iOS" value={newName} onChange={e => setNewName(e.target.value)} />
          <Input label="Owner / Team" placeholder="e.g. Mobile Team" value={newOwner} onChange={e => setNewOwner(e.target.value)} />
        </div>
      </Modal>

      {/* Edit Consumer Modal */}
      <Modal
        open={!!editConsumer}
        onClose={() => setEditConsumer(null)}
        title={editConsumer ? `Edit — ${editConsumer.name}` : ''}
        footer={
          <>
            <Button variant="outline" onClick={() => setEditConsumer(null)}>Cancel</Button>
            <Button onClick={() => {
              toast.success(`Consumer "${editName}" updated`)
              setEditConsumer(null)
            }}>
              Save Changes
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input label="Consumer Name" value={editName} onChange={e => setEditName(e.target.value)} />
          <Input label="Owner / Team" value={editOwner} onChange={e => setEditOwner(e.target.value)} />
          <Select
            label="Status"
            value={editStatus}
            onChange={e => setEditStatus(e.target.value as ConsumerStatus)}
            options={[
              { value: 'active', label: 'Active' },
              { value: 'throttled', label: 'Throttled' },
              { value: 'suspended', label: 'Suspended' },
            ]}
          />
        </div>
      </Modal>

      {/* API Keys Modal */}
      <Modal
        open={!!keysConsumer}
        onClose={() => setKeysConsumer(null)}
        title={keysConsumer ? `API Keys — ${keysConsumer.name}` : ''}
        className="w-160!"
      >
        <div className="space-y-5">
          <div className="flex gap-2 items-end">
            <div className="flex-1">
              <Input
                label="Key label (optional)"
                placeholder="e.g. Production key"
                value={newKeyName}
                onChange={e => setNewKeyName(e.target.value)}
              />
            </div>
            <Button onClick={generateKey} className="shrink-0">
              <RefreshCw size={14} /> Generate Key
            </Button>
          </div>

          {consumerKeys.length === 0 ? (
            <div className="text-center py-8 text-sm text-db-text3">No API keys for this consumer</div>
          ) : (
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-db-text3 px-1">Active Keys ({consumerKeys.length})</div>
              {consumerKeys.map((key) => (
                <div key={key.id} className="flex items-center gap-3 bg-db-bg3 border border-db-border rounded-xl px-4 py-3">
                  <Key size={14} className="text-db-text3 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-bold text-db-text">{key.keyMasked}</span>
                      {key.expiresAt && (
                        <span className="text-[10px] font-bold text-db-amber bg-db-amber-dim px-1.5 py-0.5 rounded">
                          expires {formatDate(key.expiresAt)}
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-db-text3 mt-0.5">
                      {getApiName(key.apiId)} · Created {formatDate(key.createdAt)} · Last used {timeAgo(key.lastUsedAt)}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => copyKey(key.id, key.keyMasked)}
                      className="p-1.5 rounded-lg hover:bg-db-bg4 text-db-text3 hover:text-db-text transition-colors"
                      title="Copy key"
                    >
                      {copiedId === key.id ? <Check size={13} className="text-db-green" /> : <Copy size={13} />}
                    </button>
                    <button
                      onClick={() => revokeKey(key.id)}
                      className="p-1.5 rounded-lg hover:bg-db-red-dim text-db-text3 hover:text-[#DC2626] transition-colors"
                      title="Revoke key"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Modal>
    </div>
  )
}
