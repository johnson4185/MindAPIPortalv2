'use client'

import { usePublishStore } from '@/store/usePublishStore'
import { Toggle } from '@/components/ui/Toggle'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/Textarea'

export function Step5Security() {
  const { security, updateSecurity } = usePublishStore()

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-base font-bold text-db-text">Security & Auth</h2>
        <p className="text-sm text-db-text3 mt-1">Configure authentication and access controls</p>
      </div>

      {/* JWT */}
      <div className="bg-db-bg3 border border-db-border rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-bold text-db-text">🔐 JWT Authentication</div>
            <div className="text-xs text-db-text3">Validate JSON Web Tokens</div>
          </div>
          <Toggle enabled={security.jwt.enabled} onChange={(v) => updateSecurity({ jwt: { ...security.jwt, enabled: v } })} />
        </div>
        {security.jwt.enabled && (
          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-db-border">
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
        )}
      </div>

      {/* API Key */}
      <div className="bg-db-bg3 border border-db-border rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-bold text-db-text">🔑 API Key Auth</div>
            <div className="text-xs text-db-text3">Authenticate via API key header</div>
          </div>
          <Toggle enabled={security.apiKey.enabled} onChange={(v) => updateSecurity({ apiKey: { ...security.apiKey, enabled: v } })} />
        </div>
        {security.apiKey.enabled && (
          <div className="pt-2 border-t border-db-border">
            <Input
              label="Header Name"
              value={security.apiKey.headerName}
              onChange={(e) => updateSecurity({ apiKey: { ...security.apiKey, headerName: e.target.value } })}
            />
          </div>
        )}
      </div>

      {/* OAuth2 */}
      <div className="bg-db-bg3 border border-db-border rounded-xl p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-bold text-db-text">🛡️ OAuth2</div>
            <div className="text-xs text-db-text3">Full OAuth2 flows with PKCE</div>
          </div>
          <Toggle enabled={security.oauth2.enabled} onChange={(v) => updateSecurity({ oauth2: { ...security.oauth2, enabled: v } })} />
        </div>
      </div>

      {/* mTLS */}
      <div className="bg-db-bg3 border border-db-border rounded-xl p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-bold text-db-text">📜 Mutual TLS</div>
            <div className="text-xs text-db-text3">Client certificate verification</div>
          </div>
          <Toggle enabled={security.mtls.enabled} onChange={(v) => updateSecurity({ mtls: { ...security.mtls, enabled: v } })} />
        </div>
      </div>

      {/* IP / CORS */}
      <div className="grid grid-cols-2 gap-4">
        <Textarea label="IP Allowlist" value={security.ipAllowlist} onChange={(e) => updateSecurity({ ipAllowlist: e.target.value })} placeholder="One CIDR per line" rows={3} />
        <Textarea label="IP Blocklist" value={security.ipBlocklist} onChange={(e) => updateSecurity({ ipBlocklist: e.target.value })} placeholder="One CIDR per line" rows={3} />
      </div>
      <Input label="CORS Origins" value={security.corsOrigins} onChange={(e) => updateSecurity({ corsOrigins: e.target.value })} placeholder="https://app.example.com, https://admin.example.com" />
    </div>
  )
}
