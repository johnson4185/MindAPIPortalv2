'use client'

import { usePublishStore } from '@/store/usePublishStore'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/Textarea'
import { KeyRound, Key, ShieldCheck, Lock } from 'lucide-react'
import { ControlPanel } from './ControlPanel'

export function Step5Security() {
  const { security, updateSecurity } = usePublishStore()

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-base font-bold text-db-text">Security & Auth</h2>
        <p className="text-sm text-db-text3 mt-1">Configure authentication and access controls</p>
      </div>

      <ControlPanel
        icon={KeyRound}
        iconCls="bg-db-blue-dim text-db-blue"
        title="JWT Authentication"
        description="Validate JSON Web Tokens using RS256, HS256, or ES256"
        enabled={security.jwt.enabled}
        onToggle={(v) => updateSecurity({ jwt: { ...security.jwt, enabled: v } })}
      >
        <div className="grid grid-cols-2 gap-3">
          <Select
            label="Algorithm"
            value={security.jwt.algorithm}
            onChange={(e) => updateSecurity({ jwt: { ...security.jwt, algorithm: e.target.value } })}
            options={[
              { value: 'RS256', label: 'RS256' },
              { value: 'HS256', label: 'HS256' },
              { value: 'ES256', label: 'ES256' },
            ]}
          />
          <Input
            label="Header"
            value={security.jwt.header}
            onChange={(e) => updateSecurity({ jwt: { ...security.jwt, header: e.target.value } })}
          />
        </div>
      </ControlPanel>

      <ControlPanel
        icon={Key}
        iconCls="bg-db-blue-dim text-db-blue"
        title="API Key Auth"
        description="Authenticate consumers via a shared secret in the request header"
        enabled={security.apiKey.enabled}
        onToggle={(v) => updateSecurity({ apiKey: { ...security.apiKey, enabled: v } })}
      >
        <Input
          label="Header Name"
          value={security.apiKey.headerName}
          onChange={(e) => updateSecurity({ apiKey: { ...security.apiKey, headerName: e.target.value } })}
        />
      </ControlPanel>

      <ControlPanel
        icon={ShieldCheck}
        iconCls="bg-db-green-dim text-db-green"
        title="OAuth2"
        description="Full OAuth2 authorization flows with PKCE support"
        enabled={security.oauth2.enabled}
        onToggle={(v) => updateSecurity({ oauth2: { ...security.oauth2, enabled: v } })}
      />

      <ControlPanel
        icon={Lock}
        iconCls="bg-db-purple-dim text-db-purple"
        title="Mutual TLS"
        description="Require and verify client certificates on every request"
        enabled={security.mtls.enabled}
        onToggle={(v) => updateSecurity({ mtls: { ...security.mtls, enabled: v } })}
      />

      <div className="grid grid-cols-2 gap-4">
        <Textarea label="IP Allowlist" value={security.ipAllowlist} onChange={(e) => updateSecurity({ ipAllowlist: e.target.value })} placeholder="One CIDR per line" rows={3} />
        <Textarea label="IP Blocklist" value={security.ipBlocklist} onChange={(e) => updateSecurity({ ipBlocklist: e.target.value })} placeholder="One CIDR per line" rows={3} />
      </div>
      <Input label="CORS Origins" value={security.corsOrigins} onChange={(e) => updateSecurity({ corsOrigins: e.target.value })} placeholder="https://app.example.com, https://admin.example.com" />
    </div>
  )
}
