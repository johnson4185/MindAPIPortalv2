export type PluginCategory = 'auth' | 'traffic' | 'transform' | 'observability' | 'security'

export interface Plugin {
  id: string
  name: string
  slug: string
  category: PluginCategory
  icon: string
  description: string
  enabled: boolean
  configSchema: Record<string, unknown>
  appliedToApis?: string[]
}
