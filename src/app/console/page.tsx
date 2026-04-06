'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { CodeBlock } from '@/components/ui/CodeBlock'
import { Textarea } from '@/components/ui/Textarea'
import { Play, Clock } from 'lucide-react'
import type { HttpMethod } from '@/types/api.types'

interface ResponseData {
  status: number
  statusText: string
  time: number
  size: string
  headers: Record<string, string>
  body: string
}

export default function ConsolePage() {
  const [method, setMethod] = useState<HttpMethod>('GET')
  const [url, setUrl] = useState('https://api.example.com/api/v3/users')
  const [body, setBody] = useState('{\n  "name": "John Doe",\n  "email": "john@example.com"\n}')
  const [headers, setHeaders] = useState('Authorization: Bearer eyJhbGc...\nContent-Type: application/json')
  const [response, setResponse] = useState<ResponseData | null>(null)
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState<'body' | 'headers'>('body')
  const [respTab, setRespTab] = useState<'body' | 'headers' | 'timing'>('body')

  const handleSend = async () => {
    setLoading(true)
    // MOCK — swap with real proxy call
    await new Promise((r) => setTimeout(r, 800 + Math.random() * 400))
    setResponse({
      status: 200,
      statusText: 'OK',
      time: Math.floor(42 + Math.random() * 100),
      size: '1.2 KB',
      headers: {
        'content-type': 'application/json',
        'x-request-id': 'req_' + Math.random().toString(36).slice(2, 10),
        'x-kong-proxy-latency': String(Math.floor(5 + Math.random() * 15)),
        'x-kong-upstream-latency': String(Math.floor(30 + Math.random() * 80)),
        'x-ratelimit-remaining': '4985',
      },
      body: JSON.stringify({
        data: [
          { id: 'usr_001', name: 'Alice Johnson', email: 'alice@example.com', role: 'admin' },
          { id: 'usr_002', name: 'Bob Smith', email: 'bob@example.com', role: 'developer' },
          { id: 'usr_003', name: 'Carol Williams', email: 'carol@example.com', role: 'viewer' },
        ],
        meta: { total: 142, page: 1, perPage: 20, totalPages: 8 },
      }, null, 2),
    })
    setLoading(false)
  }

  const statusColor = response ? (response.status < 300 ? 'green' : response.status < 400 ? 'blue' : response.status < 500 ? 'amber' : 'red') : 'gray'

  return (
    <div className="space-y-5 animate-fade-up">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">Try-It Console</h1>
        <p className="text-sm text-db-text3 mt-0.5">Send requests through the gateway and inspect responses</p>
      </div>

      {/* Request Builder */}
      <Card>
        <div className="flex items-center gap-0 mb-5 bg-db-bg3 border border-db-border2 rounded-xl overflow-hidden focus-within:border-db-red focus-within:shadow-[0_0_0_3px_rgba(37,99,235,0.10)] transition-all">
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value as HttpMethod)}
            className={`shrink-0 bg-transparent border-r border-db-border2 px-4 py-2.5 text-sm font-black outline-none cursor-pointer appearance-none ${
              method === 'GET' ? 'text-db-green' :
              method === 'POST' ? 'text-db-blue' :
              method === 'PUT' ? 'text-db-amber' :
              method === 'DELETE' ? 'text-[#DC2626]' :
              'text-db-purple'
            }`}
          >
            {['GET','POST','PUT','DELETE','PATCH'].map(m => <option key={m} value={m}>{m}</option>)}
          </select>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="flex-1 bg-transparent px-4 py-2.5 text-sm font-mono text-db-text placeholder:text-db-text3 outline-none"
            placeholder="https://api.example.com/..."
          />
          <button
            onClick={handleSend}
            disabled={loading}
            className="shrink-0 flex items-center gap-2 px-5 py-2.5 bg-db-red text-white text-sm font-bold hover:bg-db-red2 transition-colors disabled:opacity-60"
          >
            {loading ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Play size={14} />}
            Send
          </button>
        </div>

        {/* Request Tabs */}
        <div className="flex border-b border-db-border mb-3 gap-0.5">
          {(['body', 'headers'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`px-3 py-2 text-xs font-bold capitalize -mb-px border-b-2 transition-all ${
                activeTab === t ? 'text-db-red2 border-db-red' : 'text-db-text3 border-transparent'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {activeTab === 'body' && (
          <Textarea value={body} onChange={(e) => setBody(e.target.value)} rows={5} className="font-mono text-[13px]!" />
        )}
        {activeTab === 'headers' && (
          <Textarea value={headers} onChange={(e) => setHeaders(e.target.value)} rows={4} className="font-mono text-[13px]!" placeholder="Header-Name: value" />
        )}
      </Card>

      {/* Response */}
      {response && (
        <Card className="animate-fade-up">
          {/* Response header bar */}
          <div className="flex items-center gap-3 mb-4">
            <Badge variant={statusColor as 'green' | 'red' | 'amber' | 'blue'}>
              {response.status} {response.statusText}
            </Badge>
            <div className="flex items-center gap-1 text-xs text-db-text3">
              <Clock size={12} />
              <span className="font-mono">{response.time}ms</span>
            </div>
            <span className="text-xs text-db-text3 font-mono">{response.size}</span>
          </div>

          {/* Response Tabs */}
          <div className="flex border-b border-db-border mb-3 gap-0.5">
            {(['body', 'headers', 'timing'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setRespTab(t)}
                className={`px-3 py-2 text-xs font-bold capitalize -mb-px border-b-2 transition-all ${
                  respTab === t ? 'text-db-red2 border-db-red' : 'text-db-text3 border-transparent'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {respTab === 'body' && (
            <CodeBlock code={response.body} />
          )}
          {respTab === 'headers' && (
            <div className="space-y-1.5 font-mono text-sm">
              {Object.entries(response.headers).map(([key, val]) => (
                <div key={key} className="flex gap-2">
                  <span className="text-db-blue font-bold">{key}:</span>
                  <span className="text-db-text2">{val}</span>
                </div>
              ))}
            </div>
          )}
          {respTab === 'timing' && (
            <div className="space-y-3">
              {[
                { label: 'DNS Lookup', time: 2, color: 'bg-db-cyan' },
                { label: 'TCP Connect', time: 5, color: 'bg-db-blue' },
                { label: 'TLS Handshake', time: 8, color: 'bg-db-purple' },
                { label: 'Kong Proxy', time: Number(response.headers['x-kong-proxy-latency'] || 5), color: 'bg-db-amber' },
                { label: 'Upstream', time: Number(response.headers['x-kong-upstream-latency'] || 30), color: 'bg-db-green' },
                { label: 'Total', time: response.time, color: 'bg-db-red' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <span className="text-xs text-db-text3 w-25 shrink-0">{item.label}</span>
                  <div className="flex-1 h-1.5 bg-db-bg4 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${item.color}`} style={{ width: `${Math.min(100, (item.time / response.time) * 100)}%` }} />
                  </div>
                  <span className="text-xs font-mono text-db-text2 w-12.5 text-right">{item.time}ms</span>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}
    </div>
  )
}
