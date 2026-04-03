import { cn } from '@/lib/utils/cn'
import type { HttpMethod } from '@/types/api.types'

const METHOD_STYLES: Record<string, string> = {
  GET: 'bg-green-500/10 text-green-400 border-green-500/20',
  POST: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  PUT: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  DELETE: 'bg-red-500/10 text-red-400 border-red-500/20',
  PATCH: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  HEAD: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  OPTIONS: 'bg-gray-500/10 text-gray-400 border-gray-500/20',
}

export function MethodPill({ method }: { method: HttpMethod | string }) {
  return (
    <span className={cn('px-1.5 py-0.5 rounded text-[11px] font-bold font-mono border', METHOD_STYLES[method] || METHOD_STYLES.GET)}>
      {method}
    </span>
  )
}
