'use client'

import { usePublishStore } from '@/store/usePublishStore'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/Textarea'
import { Zap, Activity } from 'lucide-react'
import { ControlPanel } from './ControlPanel'

export function Step6Traffic() {
  const { traffic, updateTraffic } = usePublishStore()
  const rl = traffic.rateLimit
  const cb = traffic.circuitBreaker

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-base font-bold text-db-text">Traffic Control</h2>
        <p className="text-sm text-db-text3 mt-1">Rate limiting, circuit breakers, and throttling</p>
      </div>

      <ControlPanel
        icon={Zap}
        iconCls="bg-db-amber-dim text-db-amber"
        title="Rate Limiting"
        description="Control request volume per consumer, IP address, or service"
        enabled={rl.enabled}
        onToggle={(v) => updateTraffic({ rateLimit: { ...rl, enabled: v } })}
      >
        <Select
          label="Strategy"
          value={rl.strategy}
          onChange={(e) => updateTraffic({ rateLimit: { ...rl, strategy: e.target.value as typeof rl.strategy } })}
          options={[
            { value: 'token-bucket',    label: 'Token Bucket' },
            { value: 'sliding-window',  label: 'Sliding Window' },
            { value: 'fixed-window',    label: 'Fixed Window' },
            { value: 'leaky-bucket',    label: 'Leaky Bucket' },
          ]}
        />
        <div className="grid grid-cols-3 gap-3">
          <Input label="Per Minute"  type="number" value={rl.perMinute}  onChange={(e) => updateTraffic({ rateLimit: { ...rl, perMinute:  Number(e.target.value) } })} />
          <Input label="Per Hour"    type="number" value={rl.perHour}    onChange={(e) => updateTraffic({ rateLimit: { ...rl, perHour:    Number(e.target.value) } })} />
          <Input label="Per Day"     type="number" value={rl.perDay}     onChange={(e) => updateTraffic({ rateLimit: { ...rl, perDay:     Number(e.target.value) } })} />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <Input label="Burst Size"      type="number" value={rl.burstSize}     onChange={(e) => updateTraffic({ rateLimit: { ...rl, burstSize:     Number(e.target.value) } })} />
          <Select
            label="Limit By"
            value={rl.limitBy}
            onChange={(e) => updateTraffic({ rateLimit: { ...rl, limitBy: e.target.value as typeof rl.limitBy } })}
            options={[
              { value: 'consumer', label: 'Consumer' },
              { value: 'ip',       label: 'IP Address' },
              { value: 'service',  label: 'Service' },
            ]}
          />
          <Input label="Max Concurrent" type="number" value={rl.maxConcurrent} onChange={(e) => updateTraffic({ rateLimit: { ...rl, maxConcurrent: Number(e.target.value) } })} />
        </div>
      </ControlPanel>

      <ControlPanel
        icon={Activity}
        iconCls="bg-db-red-dim text-db-red"
        title="Circuit Breaker"
        description="Trip on error threshold to prevent cascade failures"
        enabled={cb.enabled}
        onToggle={(v) => updateTraffic({ circuitBreaker: { ...cb, enabled: v } })}
      >
        <div className="grid grid-cols-2 gap-3">
          <Input label="Error Threshold (%)" type="number" value={cb.errorThreshold} onChange={(e) => updateTraffic({ circuitBreaker: { ...cb, errorThreshold: Number(e.target.value) } })} />
          <Input label="Trip Duration (s)"   type="number" value={cb.tripDuration}   onChange={(e) => updateTraffic({ circuitBreaker: { ...cb, tripDuration:   Number(e.target.value) } })} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Input label="Sample Window (s)" type="number" value={cb.sampleWindow} onChange={(e) => updateTraffic({ circuitBreaker: { ...cb, sampleWindow: Number(e.target.value) } })} />
          <Input label="Min Requests"      type="number" value={cb.minRequests}  onChange={(e) => updateTraffic({ circuitBreaker: { ...cb, minRequests:  Number(e.target.value) } })} />
        </div>
        <Textarea
          label="Fallback Body"
          value={cb.fallbackBody}
          onChange={(e) => updateTraffic({ circuitBreaker: { ...cb, fallbackBody: e.target.value } })}
          placeholder='{"error":"service_unavailable"}'
          rows={2}
        />
      </ControlPanel>
    </div>
  )
}
