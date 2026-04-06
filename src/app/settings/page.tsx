'use client'

import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Toggle } from '@/components/ui/Toggle'
import { Button } from '@/components/ui/Button'
import { useState } from 'react'
import { Save } from 'lucide-react'
import toast from 'react-hot-toast'

export default function SettingsPage() {
  const [kongUrl, setKongUrl] = useState('http://localhost:8001')
  const [logLevel, setLogLevel] = useState('info')
  const [metricsEnabled, setMetricsEnabled] = useState(true)
  const [tracingEnabled, setTracingEnabled] = useState(false)

  return (
    <div className="space-y-6 animate-fade-up max-w-3xl">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">Settings</h1>
        <p className="text-sm text-db-text3 mt-1">Global gateway and portal configuration</p>
      </div>

      <Card>
        <h3 className="text-lg font-black text-db-text mb-5">Kong Gateway Connection</h3>
        <div className="space-y-4">
          <Input label="Admin API URL" value={kongUrl} onChange={(e) => setKongUrl(e.target.value)} placeholder="http://localhost:8001" />
          <div className="grid grid-cols-2 gap-4">
            <Input label="API Key" type="password" value="sk_live_*****" readOnly />
            <Select
              label="Log Level"
              value={logLevel}
              onChange={(e) => setLogLevel(e.target.value)}
              options={[
                { value: 'debug', label: 'Debug' },
                { value: 'info',  label: 'Info' },
                { value: 'warn',  label: 'Warning' },
                { value: 'error', label: 'Error' },
              ]}
            />
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="text-lg font-black text-db-text mb-5">Observability</h3>
        <div className="space-y-3">
          {[
            { label: 'Prometheus Metrics', desc: 'Export metrics to /metrics endpoint', value: metricsEnabled, set: setMetricsEnabled },
            { label: 'Distributed Tracing', desc: 'Zipkin / Jaeger trace propagation',   value: tracingEnabled, set: setTracingEnabled },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between p-4 bg-db-bg3 rounded-xl border border-db-border">
              <div>
                <div className="text-base font-bold text-db-text">{item.label}</div>
                <div className="text-sm text-db-text3 font-bold mt-0.5">{item.desc}</div>
              </div>
              <Toggle enabled={item.value} onChange={item.set} />
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h3 className="text-lg font-black text-db-text mb-4">Danger Zone</h3>
        <div className="flex items-center justify-between p-4 bg-db-red-dim border border-db-border2 rounded-xl">
          <div>
            <div className="text-base font-bold">Reset All Configuration</div>
            <div className="text-sm text-db-text3 font-bold mt-0.5">This will reset all gateway settings to defaults</div>
          </div>
          <Button variant="danger">Reset</Button>
        </div>
      </Card>

      <Button size="lg" onClick={() => toast.success('Settings saved')}>
        <Save size={18} /> Save Settings
      </Button>
    </div>
  )
}
