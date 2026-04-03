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
        <h1 className="text-xl font-extrabold tracking-tight">Settings</h1>
        <p className="text-sm text-db-text3 mt-0.5">Global gateway and portal configuration</p>
      </div>

      <Card>
        <h3 className="text-sm font-bold text-db-text mb-4">Kong Gateway Connection</h3>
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
                { value: 'info', label: 'Info' },
                { value: 'warn', label: 'Warning' },
                { value: 'error', label: 'Error' },
              ]}
            />
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="text-sm font-bold text-db-text mb-4">Observability</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-db-bg3 rounded-lg">
            <div>
              <div className="text-sm font-semibold text-db-text">Prometheus Metrics</div>
              <div className="text-xs text-db-text3">Export metrics to /metrics endpoint</div>
            </div>
            <Toggle enabled={metricsEnabled} onChange={setMetricsEnabled} />
          </div>
          <div className="flex items-center justify-between p-3 bg-db-bg3 rounded-lg">
            <div>
              <div className="text-sm font-semibold text-db-text">Distributed Tracing</div>
              <div className="text-xs text-db-text3">Zipkin / Jaeger trace propagation</div>
            </div>
            <Toggle enabled={tracingEnabled} onChange={setTracingEnabled} />
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="text-sm font-bold text-db-text mb-3">Danger Zone</h3>
        <div className="flex items-center justify-between p-3 bg-db-red-dim/30 border border-[rgba(255,54,33,0.2)] rounded-lg">
          <div>
            <div className="text-sm font-semibold">Reset All Configuration</div>
            <div className="text-xs text-db-text3">This will reset all gateway settings to defaults</div>
          </div>
          <Button variant="danger" size="sm">Reset</Button>
        </div>
      </Card>

      <Button onClick={() => toast.success('Settings saved')} size="lg">
        <Save size={16} /> Save Settings
      </Button>
    </div>
  )
}
