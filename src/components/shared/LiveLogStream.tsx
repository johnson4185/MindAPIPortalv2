'use client'

import { useLiveLogs } from '@/hooks/useLiveLogs'
import { cn } from '@/lib/utils/cn'
import { MethodPill } from './MethodPill'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

interface LiveLogStreamProps {
  maxHeight?: string
}

export function LiveLogStream({ maxHeight = '500px' }: LiveLogStreamProps) {
  const { logs, paused, toggle } = useLiveLogs()

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div className="flex gap-2">
          <Badge variant="green" className="text-[11px] flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-db-green animate-pulse-dot shrink-0" />
            Live
          </Badge>
        </div>
        <Button variant="outline" size="sm" onClick={toggle}>
          {paused ? 'Resume' : 'Pause'}
        </Button>
      </div>
      <div className="grid grid-cols-[72px_52px_1fr_100px_60px_52px] gap-3 px-1 py-2 text-[11px] font-bold tracking-wider uppercase text-db-text3 border-b border-db-border mb-0.5">
        <span>Time</span>
        <span>Method</span>
        <span>Path</span>
        <span>Consumer</span>
        <span>Latency</span>
        <span>Status</span>
      </div>
      <div style={{ maxHeight }} className="overflow-y-auto">
        {logs.map((log, i) => (
          <div key={i} className="grid grid-cols-[72px_52px_1fr_100px_60px_52px] gap-3 px-1 py-1.5 border-b border-white/4 font-mono text-xs items-center hover:bg-white/2">
            <span className="text-db-text3">{log.time}</span>
            <MethodPill method={log.method} />
            <span className="text-db-text truncate">{log.path}</span>
            <span className="text-db-text2 truncate">{log.consumer}</span>
            <span className="text-db-text2">{log.latency}ms</span>
            <span className={cn('font-semibold', {
              'text-db-green': log.status >= 200 && log.status < 300,
              'text-db-amber': log.status >= 400 && log.status < 500,
              'text-db-red2': log.status >= 500,
            })}>
              {log.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
