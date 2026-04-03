import { Badge } from '@/components/ui/Badge'
import type { ApiStatus } from '@/types/api.types'

const statusMap: Record<ApiStatus, { variant: 'green' | 'red' | 'amber' | 'blue' | 'gray'; label: string }> = {
  active: { variant: 'green', label: 'Active' },
  deprecated: { variant: 'amber', label: 'Deprecated' },
  draft: { variant: 'gray', label: 'Draft' },
  retired: { variant: 'red', label: 'Retired' },
}

export function StatusBadge({ status }: { status: ApiStatus }) {
  const config = statusMap[status] || statusMap.active
  return <Badge variant={config.variant}>{config.label}</Badge>
}
