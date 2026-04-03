'use client'

import { usePublishStore } from '@/store/usePublishStore'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'

export function Step4Backend() {
  const { backend, updateBackend } = usePublishStore()

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-base font-bold text-db-text">Backend Configuration</h2>
        <p className="text-sm text-db-text3 mt-1">Configure upstream service connection</p>
      </div>

      <Input
        label="Backend URL"
        value={backend.url}
        onChange={(e) => updateBackend({ url: e.target.value })}
        placeholder="http://my-service:8080"
      />

      <div className="grid grid-cols-2 gap-4">
        <Select
          label="Protocol"
          value={backend.protocol}
          onChange={(e) => updateBackend({ protocol: e.target.value as 'http' | 'https' | 'grpc' })}
          options={[
            { value: 'http', label: 'HTTP' },
            { value: 'https', label: 'HTTPS' },
            { value: 'grpc', label: 'gRPC' },
          ]}
        />
        <Select
          label="Load Balancing"
          value={backend.loadBalancing}
          onChange={(e) => updateBackend({ loadBalancing: e.target.value as 'round-robin' | 'least-connections' | 'ip-hash' })}
          options={[
            { value: 'round-robin', label: 'Round Robin' },
            { value: 'least-connections', label: 'Least Connections' },
            { value: 'ip-hash', label: 'IP Hash' },
          ]}
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Input
          label="Connect Timeout (ms)"
          type="number"
          value={backend.connectTimeout}
          onChange={(e) => updateBackend({ connectTimeout: Number(e.target.value) })}
        />
        <Input
          label="Read Timeout (ms)"
          type="number"
          value={backend.readTimeout}
          onChange={(e) => updateBackend({ readTimeout: Number(e.target.value) })}
        />
        <Input
          label="Write Timeout (ms)"
          type="number"
          value={backend.writeTimeout}
          onChange={(e) => updateBackend({ writeTimeout: Number(e.target.value) })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Retries"
          type="number"
          value={backend.retries}
          onChange={(e) => updateBackend({ retries: Number(e.target.value) })}
        />
        <Input
          label="Health Check Path"
          value={backend.healthCheckPath}
          onChange={(e) => updateBackend({ healthCheckPath: e.target.value })}
          placeholder="/health"
        />
      </div>
    </div>
  )
}
