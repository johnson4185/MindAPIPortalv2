'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { mockConsumers } from '@/lib/mock/data/consumers.mock'
import { mockConsumerKeys } from '@/lib/mock/data/consumerKeys.mock'
import { mockApis } from '@/lib/mock/data/apis.mock'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Table } from '@/components/ui/Table'
import { Tabs } from '@/components/ui/Tabs'
import { HealthBar } from '@/components/shared/HealthBar'
import { formatNumber, timeAgo, formatDate } from '@/lib/utils/formatters'
import { ArrowLeft, Key, Copy, Check, Trash2, RefreshCw, Edit2 } from 'lucide-react'
import toast from 'react-hot-toast'
import type { ConsumerStatus, ConsumerKey } from '@/types/consumer.types'

const statusBadge: Record<ConsumerStatus, 'green' | 'amber' | 'red'> = {
  active: 'green',
  throttled: 'amber',
  suspended: 'red',
}

export default function ConsumerDetailPage() {
  const params = useParams()
  const consumer = mockConsumers.find(c => c.id === params.id) ?? mockConsumers[0]

  const [showEdit, setShowEdit] = useState(false)
  const [editName, setEditName] = useState(consumer.name)
  const [editOwner, setEditOwner] = useState(consumer.owner)
  const [editStatus, setEditStatus] = useState<ConsumerStatus>(consumer.status)

  const [keys, setKeys] = useState<ConsumerKey[]>(mockConsumerKeys.filter(k => k.consumerId === consumer.id))
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [newKeyLabel, setNewKeyLabel] = useState('')

  const subscribedApis = mockApis.filter(a => consumer.subscribedApis.includes(a.id))

  const generateKey = () => {
    const newKey: ConsumerKey = {
      id: 'key_' + Date.now(),
      consumerId: consumer.id,
      apiId: consumer.subscribedApis[0] ?? 'api_001',
      keyMasked: 'sk_live_****' + Math.random().toString(36).slice(2, 6),
      createdAt: new Date().toISOString(),
      lastUsedAt: new Date().toISOString(),
    }
    setKeys(prev => [...prev, newKey])
    setNewKeyLabel('')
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
    <div className="space-y-5 animate-fade-up">
      {/* Header */}
      <div className="flex items-start gap-4">
        <Link href="/consumers" className="mt-1 p-1.5 rounded-md hover:bg-db-bg4 text-db-text2 hover:text-db-text transition-colors">
          <ArrowLeft size={18} />
        </Link>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold tracking-tight">{consumer.name}</h1>
            <Badge variant={statusBadge[consumer.status]}>{consumer.status}</Badge>
          </div>
          <p className="text-sm text-db-text3 mt-0.5">{consumer.owner} · Member since {formatDate(consumer.createdAt)}</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => setShowEdit(true)}>
          <Edit2 size={13} /> Edit
        </Button>
      </div>

      {/* Mini stats */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: '24h Requests',    value: formatNumber(consumer.requestsLast24h) },
          { label: 'Active Keys',     value: String(keys.length) },
          { label: 'Subscribed APIs', value: String(consumer.subscribedApis.length) },
          { label: 'Last Active',     value: timeAgo(consumer.lastActiveAt) },
        ].map(s => (
          <Card key={s.label} className="p-3.5!">
            <div className="text-[10px] font-bold uppercase tracking-wider text-db-text3 mb-1">{s.label}</div>
            <div className="text-lg font-bold text-db-text">{s.value}</div>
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
              <div className="space-y-5">
                <Card>
                  <h3 className="text-sm font-bold mb-3">Consumer Info</h3>
                  <div className="space-y-2.5 text-sm">
                    {[
                      { label: 'Name',        value: consumer.name },
                      { label: 'Owner',       value: consumer.owner },
                      { label: 'Consumer ID', value: consumer.id },
                      { label: 'Created',     value: formatDate(consumer.createdAt) },
                      { label: 'Last Active', value: timeAgo(consumer.lastActiveAt) },
                    ].map(row => (
                      <div key={row.label} className="flex justify-between">
                        <span className="text-db-text3">{row.label}</span>
                        <span className={`font-bold ${row.label === 'Consumer ID' ? 'font-mono text-xs' : ''}`}>{row.value}</span>
                      </div>
                    ))}
                    <div className="flex justify-between">
                      <span className="text-db-text3">Status</span>
                      <Badge variant={statusBadge[consumer.status]}>{consumer.status}</Badge>
                    </div>
                  </div>
                </Card>

                <div>
                  <h3 className="text-sm font-bold mb-3">Subscribed APIs ({subscribedApis.length})</h3>
                  <Table
                    columns={[
                      {
                        key: 'name', header: 'API Name',
                        render: (r: typeof subscribedApis[0]) => (
                          <Link href={`/apis/${r.id}`} className="font-bold text-db-text hover:text-db-red2 transition-colors" onClick={e => e.stopPropagation()}>
                            {r.name}
                          </Link>
                        ),
                      },
                      { key: 'version', header: 'Version', render: (r) => <span className="font-mono text-xs">{r.version}</span> },
                      {
                        key: 'status', header: 'Status',
                        render: (r) => (
                          <Badge variant={r.status === 'active' ? 'green' : r.status === 'deprecated' ? 'amber' : 'gray'}>
                            {r.status}
                          </Badge>
                        ),
                      },
                      { key: 'health', header: 'Health', render: (r) => <HealthBar score={r.healthScore} /> },
                      {
                        key: 'rpm', header: 'Traffic',
                        render: (r) => <span className="font-mono text-sm">{formatNumber(r.requestsPerMin)} <span className="text-db-text3 text-xs">rpm</span></span>,
                      },
                    ]}
                    data={subscribedApis}
                    keyFn={r => r.id}
                  />
                </div>
              </div>
            ),
          },
          {
            id: 'keys',
            label: 'API Keys',
            content: (
              <div className="space-y-5">
                <div className="flex gap-2 items-end">
                  <div className="flex-1">
                    <Input
                      label="Key label (optional)"
                      placeholder="e.g. Production key"
                      value={newKeyLabel}
                      onChange={e => setNewKeyLabel(e.target.value)}
                    />
                  </div>
                  <Button onClick={generateKey} className="shrink-0">
                    <RefreshCw size={14} /> Generate Key
                  </Button>
                </div>

                {keys.length === 0 ? (
                  <div className="text-center py-10 text-sm text-db-text3">No API keys — generate one above</div>
                ) : (
                  <div className="space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-db-text3 px-1">Active Keys ({keys.length})</div>
                    {keys.map(key => (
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
            ),
          },
        ]}
      />

      {/* Edit Modal */}
      <Modal
        open={showEdit}
        onClose={() => setShowEdit(false)}
        title="Edit Consumer"
        footer={
          <>
            <Button variant="outline" onClick={() => setShowEdit(false)}>Cancel</Button>
            <Button onClick={() => {
              toast.success(`Consumer "${editName}" updated`)
              setShowEdit(false)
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
    </div>
  )
}
