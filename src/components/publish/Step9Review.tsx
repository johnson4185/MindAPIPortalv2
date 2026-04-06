'use client'

import { usePublishStore } from '@/store/usePublishStore'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Rocket, FileText } from 'lucide-react'
import toast from 'react-hot-toast'

export function Step9Review() {
  const store = usePublishStore()
  const { basicInfo, backend, security, traffic, parsedSpec, selectedEndpointIds, transforms, selectedPluginIds, isPublishing, setPublishing, setDraft } = store

  const handlePublish = async () => {
    setPublishing(true)
    // MOCK — swap with: await ApisService.publish(store)
    await new Promise((r) => setTimeout(r, 2000))
    setPublishing(false)
    setDraft(false)
    toast.success('API published to Kong successfully!')
  }

  const handleSaveDraft = () => {
    setDraft(true)
    toast.success(`Draft saved — "${basicInfo.name || 'Untitled API'}"`)
  }

  const sections = [
    { label: 'API Name', value: basicInfo.name || '(not set)' },
    { label: 'Version', value: basicInfo.version || '(not set)' },
    { label: 'Environment', value: basicInfo.environment },
    { label: 'Owner', value: basicInfo.owner || '(not set)' },
    { label: 'Backend URL', value: backend.url || '(not set)' },
    { label: 'Protocol', value: backend.protocol },
    { label: 'Load Balancing', value: backend.loadBalancing },
    { label: 'Endpoints', value: `${selectedEndpointIds.size} of ${parsedSpec?.endpoints.length ?? 0} selected` },
    { label: 'Transform Rules', value: `${transforms.length} rules` },
    { label: 'Plugins', value: `${selectedPluginIds.size} enabled` },
  ]

  const authMethods = [
    security.jwt.enabled && 'JWT',
    security.apiKey.enabled && 'API Key',
    security.oauth2.enabled && 'OAuth2',
    security.mtls.enabled && 'mTLS',
  ].filter((v): v is string => Boolean(v))

  const trafficFeatures = [
    traffic.rateLimit.enabled && 'Rate Limiting',
    traffic.circuitBreaker.enabled && 'Circuit Breaker',
    traffic.throttle.enabled && 'Throttling',
  ].filter((v): v is string => Boolean(v))

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-base font-bold text-db-text">Review & Publish</h2>
        <p className="text-sm text-db-text3 mt-1">Verify your configuration before publishing to Kong</p>
      </div>

      <div className="bg-db-bg3 border border-db-border rounded-xl overflow-hidden">
        {sections.map((s, i) => (
          <div key={s.label} className={`flex items-center px-5 py-3 ${i < sections.length - 1 ? 'border-b border-db-border' : ''}`}>
            <span className="text-xs font-bold text-db-text3 w-40 shrink-0">{s.label}</span>
            <span className="text-sm font-bold text-db-text">{s.value}</span>
          </div>
        ))}
      </div>

      {authMethods.length > 0 && (
        <div>
          <div className="text-xs font-bold uppercase text-db-text3 tracking-wider mb-2 px-1">Authentication</div>
          <div className="flex gap-2">
            {authMethods.map((m) => <Badge key={m} variant="blue">{m}</Badge>)}
          </div>
        </div>
      )}

      {trafficFeatures.length > 0 && (
        <div>
          <div className="text-xs font-bold uppercase text-db-text3 tracking-wider mb-2 px-1">Traffic Control</div>
          <div className="flex gap-2">
            {trafficFeatures.map((f) => <Badge key={f} variant="amber">{f}</Badge>)}
          </div>
        </div>
      )}

      <div className="flex gap-3 pt-3">
        <Button onClick={handlePublish} disabled={isPublishing} size="lg">
          {isPublishing ? (
            <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Publishing...</>
          ) : (
            <><Rocket size={16} /> Publish to Kong</>
          )}
        </Button>
        <Button variant="outline" size="lg" disabled={isPublishing} onClick={handleSaveDraft}>
          <FileText size={16} /> Save as Draft
        </Button>
      </div>
    </div>
  )
}
