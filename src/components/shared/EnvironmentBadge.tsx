import { Badge } from '@/components/ui/Badge'
import type { Environment } from '@/types/api.types'

const envMap: Record<Environment, { variant: 'red' | 'amber' | 'blue'; label: string }> = {
  production: { variant: 'red', label: 'Production' },
  staging: { variant: 'amber', label: 'Staging' },
  development: { variant: 'blue', label: 'Development' },
}

export function EnvironmentBadge({ environment }: { environment: Environment }) {
  const config = envMap[environment]
  return <Badge variant={config.variant} dot={false}>{config.label}</Badge>
}
