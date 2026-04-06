'use client'

import { useState } from 'react'
import { mockPlugins } from '@/lib/mock/data/plugins.mock'
import { PluginCard } from '@/components/shared/PluginCard'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { Toggle } from '@/components/ui/Toggle'
import {
  Plus, Trash2,
  KeyRound, Gauge, ArrowRightLeft, ShieldCheck, BarChart2,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import toast from 'react-hot-toast'
import type { Plugin, PluginCategory } from '@/types/plugin.types'

const categoryIcon: Record<PluginCategory, LucideIcon> = {
  auth:          KeyRound,
  traffic:       Gauge,
  transform:     ArrowRightLeft,
  security:      ShieldCheck,
  observability: BarChart2,
}

const categories: PluginCategory[] = ['auth', 'traffic', 'transform', 'security', 'observability']

// Sensible default config fields per plugin slug
const pluginConfigFields: Record<string, { label: string; key: string; type?: string; placeholder?: string; hint?: string }[]> = {
  jwt: [
    { label: 'Secret (HS256)', key: 'secret', placeholder: 'your-jwt-secret', hint: 'Used for HMAC signing' },
    { label: 'Algorithm', key: 'algorithm', placeholder: 'HS256', hint: 'RS256 / HS256 / ES256' },
    { label: 'Token Expiry (seconds)', key: 'expiry', type: 'number', placeholder: '3600' },
  ],
  'key-auth': [
    { label: 'Header Name', key: 'header', placeholder: 'X-API-Key' },
    { label: 'Query Param Name', key: 'query', placeholder: 'api_key' },
    { label: 'Key Prefix', key: 'prefix', placeholder: 'sk_live_' },
  ],
  oauth2: [
    { label: 'Auth Server URL', key: 'auth_url', placeholder: 'https://auth.example.com' },
    { label: 'Client ID', key: 'client_id', placeholder: 'your-client-id' },
    { label: 'Scopes', key: 'scopes', placeholder: 'openid profile email' },
  ],
  mtls: [
    { label: 'CA Certificate Path', key: 'ca_cert', placeholder: '/etc/ssl/ca.pem' },
    { label: 'Skip Verify', key: 'skip_verify', placeholder: 'false' },
  ],
  'ldap-auth': [
    { label: 'LDAP Host', key: 'host', placeholder: 'ldap.example.com' },
    { label: 'Base DN', key: 'base_dn', placeholder: 'dc=example,dc=com' },
    { label: 'Bind DN', key: 'bind_dn', placeholder: 'cn=admin,dc=example,dc=com' },
    { label: 'Port', key: 'port', type: 'number', placeholder: '389' },
  ],
  'rate-limiting': [
    { label: 'Requests per Minute', key: 'minute', type: 'number', placeholder: '1000' },
    { label: 'Requests per Hour', key: 'hour', type: 'number', placeholder: '10000' },
    { label: 'Policy', key: 'policy', placeholder: 'local', hint: 'local / redis / cluster' },
  ],
  throttling: [
    { label: 'Rate (req/s)', key: 'rate', type: 'number', placeholder: '100' },
    { label: 'Burst', key: 'burst', type: 'number', placeholder: '200' },
  ],
  'circuit-breaker': [
    { label: 'Error Threshold (%)', key: 'error_threshold', type: 'number', placeholder: '50' },
    { label: 'Trip After (requests)', key: 'trip_after', type: 'number', placeholder: '10' },
    { label: 'Recovery Timeout (s)', key: 'recovery_timeout', type: 'number', placeholder: '30' },
  ],
  'request-size-limiting': [
    { label: 'Max Body Size (MB)', key: 'max_body_size', type: 'number', placeholder: '10' },
  ],
  'proxy-cache': [
    { label: 'Cache TTL (seconds)', key: 'ttl', type: 'number', placeholder: '300' },
    { label: 'Cache Methods', key: 'methods', placeholder: 'GET,HEAD' },
    { label: 'Vary Headers', key: 'vary_headers', placeholder: 'Accept, Accept-Encoding' },
  ],
  'request-transformer': [
    { label: 'Add Headers', key: 'add_headers', placeholder: 'X-Custom-Header:value', hint: 'Comma-separated key:value pairs' },
    { label: 'Remove Headers', key: 'remove_headers', placeholder: 'X-Internal-Header' },
    { label: 'Rename Headers', key: 'rename_headers', placeholder: 'OldName:NewName' },
  ],
  'response-transformer': [
    { label: 'Add Headers', key: 'res_add_headers', placeholder: 'X-Powered-By:MindAPI' },
    { label: 'Remove Headers', key: 'res_remove_headers', placeholder: 'Server, X-Powered-By' },
    { label: 'Add Body Fields', key: 'add_body', placeholder: 'key:value' },
  ],
  'correlation-id': [
    { label: 'Header Name', key: 'header_name', placeholder: 'X-Correlation-ID' },
    { label: 'Generator', key: 'generator', placeholder: 'uuid', hint: 'uuid / uuid#counter / tracker' },
  ],
  'openapi-validation': [
    { label: 'Spec URL', key: 'spec_url', placeholder: 'https://api.example.com/openapi.json' },
    { label: 'Validate Body', key: 'body', placeholder: 'true' },
    { label: 'Validate Query Params', key: 'query', placeholder: 'true' },
  ],
  'ip-restriction': [
    { label: 'Allow List (CIDR)', key: 'allow', placeholder: '192.168.1.0/24, 10.0.0.1', hint: 'Comma-separated IPs or CIDR ranges' },
    { label: 'Deny List (CIDR)', key: 'deny', placeholder: '203.0.113.0/24' },
  ],
  cors: [
    { label: 'Allowed Origins', key: 'origins', placeholder: 'https://app.example.com, *' },
    { label: 'Allowed Methods', key: 'methods', placeholder: 'GET, POST, PUT, DELETE' },
    { label: 'Allowed Headers', key: 'headers', placeholder: 'Authorization, Content-Type' },
    { label: 'Max Age (seconds)', key: 'max_age', type: 'number', placeholder: '3600' },
  ],
  prometheus: [
    { label: 'Metrics Path', key: 'metrics_path', placeholder: '/metrics' },
    { label: 'Per-Route Metrics', key: 'per_route', placeholder: 'true' },
  ],
  'http-log': [
    { label: 'HTTP Endpoint', key: 'http_endpoint', placeholder: 'https://logs.example.com/ingest' },
    { label: 'Method', key: 'method', placeholder: 'POST' },
    { label: 'Timeout (ms)', key: 'timeout', type: 'number', placeholder: '5000' },
  ],
  zipkin: [
    { label: 'Zipkin URL', key: 'http_endpoint', placeholder: 'http://zipkin:9411/api/v2/spans' },
    { label: 'Sample Ratio', key: 'sample_ratio', type: 'number', placeholder: '0.1', hint: '0.0 – 1.0' },
  ],
  'file-log': [
    { label: 'Log File Path', key: 'path', placeholder: '/var/log/kong/access.log' },
    { label: 'Reopen On Rotation', key: 'reopen', placeholder: 'true' },
  ],
}

interface ConfigState { [key: string]: string }

const blankCustom = {
  name: '',
  slug: '',
  category: 'auth' as PluginCategory,
  description: '',
  configFields: [{ key: '', value: '' }],
}

export default function PluginsPage() {
  const [plugins, setPlugins] = useState<Plugin[]>(mockPlugins)
  const [filter, setFilter] = useState<string>('all')
  const [enabledIds, setEnabledIds] = useState<Set<string>>(
    new Set(mockPlugins.filter((p) => p.enabled).map((p) => p.id))
  )
  const [configPlugin, setConfigPlugin] = useState<Plugin | null>(null)
  const [configValues, setConfigValues] = useState<ConfigState>({})
  const [savedConfigs, setSavedConfigs] = useState<Record<string, ConfigState>>({})

  // Add Custom Plugin modal
  const [addOpen, setAddOpen] = useState(false)
  const [custom, setCustom] = useState(blankCustom)

  const toggle = (id: string) => {
    setEnabledIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const openConfigure = (plugin: Plugin) => {
    setConfigPlugin(plugin)
    setConfigValues(savedConfigs[plugin.id] ?? {})
  }

  const saveConfig = () => {
    if (!configPlugin) return
    setSavedConfigs((prev) => ({ ...prev, [configPlugin.id]: configValues }))
    setConfigPlugin(null)
  }

  const openAdd = () => {
    setCustom(blankCustom)
    setAddOpen(true)
  }

  const addCustomPlugin = () => {
    if (!custom.name.trim()) return
    const slug = custom.slug.trim() || custom.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
    const newPlugin: Plugin = {
      id: `custom_${Date.now()}`,
      name: custom.name.trim(),
      slug,
      category: custom.category,
      icon: categoryIcon[custom.category],
      description: custom.description.trim() || 'Custom plugin',
      enabled: true,
      configSchema: Object.fromEntries(
        custom.configFields.filter((f) => f.key.trim()).map((f) => [f.key.trim(), f.value.trim()])
      ),
    }
    setPlugins((prev) => [...prev, newPlugin])
    setEnabledIds((prev) => new Set([...prev, newPlugin.id]))
    setAddOpen(false)
    toast.success(`Plugin "${newPlugin.name}" added`)
  }

  const updateConfigField = (idx: number, field: 'key' | 'value', val: string) => {
    setCustom((prev) => {
      const updated = prev.configFields.map((f, i) => i === idx ? { ...f, [field]: val } : f)
      return { ...prev, configFields: updated }
    })
  }

  const addConfigField = () => setCustom((prev) => ({ ...prev, configFields: [...prev.configFields, { key: '', value: '' }] }))
  const removeConfigField = (idx: number) => setCustom((prev) => ({ ...prev, configFields: prev.configFields.filter((_, i) => i !== idx) }))

  const filtered = filter === 'all' ? plugins : plugins.filter((p) => p.category === filter)
  const fields = configPlugin ? (pluginConfigFields[configPlugin.slug] ?? []) : []

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Plugins</h1>
          <p className="text-sm text-db-text3 mt-1">{enabledIds.size} of {mockPlugins.length} plugins enabled</p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-db-red text-white text-sm font-bold hover:bg-db-red2 transition-colors"
        >
          <Plus size={15} /> Add Custom Plugin
        </button>
      </div>

      {/* Category filter */}
      <div className="flex gap-2">
        {['all', ...categories].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-lg text-sm font-bold capitalize transition-all ${
              filter === cat ? 'bg-db-red text-white' : 'bg-db-bg2 border border-db-border text-db-text3 hover:text-db-text hover:border-db-border2'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4">
        {filtered.map((plugin) => (
          <PluginCard
            key={plugin.id}
            name={plugin.name}
            icon={plugin.icon}
            description={plugin.description}
            category={plugin.category}
            enabled={enabledIds.has(plugin.id)}
            onToggle={() => toggle(plugin.id)}
            onConfigure={() => openConfigure(plugin)}
          />
        ))}
      </div>

      {/* Add Custom Plugin Modal */}
      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add Custom Plugin"
        footer={
          <>
            <Button variant="outline" onClick={() => setAddOpen(false)}>Cancel</Button>
            <Button onClick={addCustomPlugin} disabled={!custom.name.trim()}>Add Plugin</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input
            label="Plugin Name"
            value={custom.name}
            onChange={(e) => setCustom((p) => ({ ...p, name: e.target.value }))}
            placeholder="My Custom Plugin"
          />

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Slug / Identifier"
              value={custom.slug}
              onChange={(e) => setCustom((p) => ({ ...p, slug: e.target.value }))}
              placeholder="my-custom-plugin"
              hint="Auto-generated from name if left blank"
            />
            <Select
              label="Category"
              value={custom.category}
              onChange={(e) => setCustom((p) => ({ ...p, category: e.target.value as PluginCategory }))}
              options={categories.map((c) => ({ value: c, label: c.charAt(0).toUpperCase() + c.slice(1) }))}
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-bold text-db-text2">Description</label>
            <textarea
              value={custom.description}
              onChange={(e) => setCustom((p) => ({ ...p, description: e.target.value }))}
              placeholder="What does this plugin do?"
              rows={2}
              className="w-full bg-db-bg3 border border-db-border2 rounded-xl px-4 py-2.5 text-base text-db-text placeholder:text-db-text3 resize-none focus:border-db-red focus:shadow-[0_0_0_3px_rgba(255,69,0,0.10)] focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-db-text2">Default Config</span>
              <button onClick={addConfigField} className="flex items-center gap-1 text-xs font-bold text-db-red hover:text-db-red2 transition-colors">
                <Plus size={12} /> Add field
              </button>
            </div>
            {custom.configFields.map((field, idx) => (
              <div key={idx} className="flex gap-2 items-center">
                <Input
                  placeholder="key"
                  value={field.key}
                  onChange={(e) => updateConfigField(idx, 'key', e.target.value)}
                  className="font-mono text-sm"
                />
                <Input
                  placeholder="default value"
                  value={field.value}
                  onChange={(e) => updateConfigField(idx, 'value', e.target.value)}
                />
                <button
                  onClick={() => removeConfigField(idx)}
                  disabled={custom.configFields.length === 1}
                  className="p-2 rounded-lg text-db-text3 hover:text-db-red hover:bg-db-red-dim transition-colors disabled:opacity-30 disabled:pointer-events-none shrink-0"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </Modal>

      {/* Configure Modal */}
      <Modal
        open={!!configPlugin}
        onClose={() => setConfigPlugin(null)}
        title={configPlugin ? `Configure — ${configPlugin.name}` : ''}
        footer={
          <>
            <Button variant="outline" onClick={() => setConfigPlugin(null)}>Cancel</Button>
            <Button onClick={saveConfig}>Save Configuration</Button>
          </>
        }
      >
        {configPlugin && (
          <div className="space-y-5">
            <div className="flex items-center gap-3 p-3 bg-db-bg3 rounded-lg border border-db-border">
              {(() => { const I = configPlugin.icon; return <div className="w-9 h-9 rounded-lg bg-db-red-dim flex items-center justify-center shrink-0"><I size={18} className="text-db-red" /></div> })()}
              <div>
                <div className="text-sm font-bold text-db-text">{configPlugin.name}</div>
                <div className="text-xs text-db-text3">{configPlugin.description}</div>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <span className="text-xs text-db-text3">Enabled</span>
                <Toggle
                  enabled={enabledIds.has(configPlugin.id)}
                  onChange={() => toggle(configPlugin.id)}
                />
              </div>
            </div>

            {fields.length > 0 ? (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-db-text">Configuration</h3>
                {fields.map((field) => (
                  <Input
                    key={field.key}
                    label={field.label}
                    type={field.type ?? 'text'}
                    placeholder={field.placeholder}
                    hint={field.hint}
                    value={configValues[field.key] ?? ''}
                    onChange={(e) => setConfigValues((prev) => ({ ...prev, [field.key]: e.target.value }))}
                  />
                ))}
              </div>
            ) : (
              <div className="text-sm text-db-text3 text-center py-8">
                This plugin uses default configuration. No fields to set.
              </div>
            )}

            {savedConfigs[configPlugin.id] && (
              <div className="text-xs text-db-green bg-db-green-dim border border-db-green/20 rounded-lg px-3 py-2">
                Configuration saved
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  )
}
