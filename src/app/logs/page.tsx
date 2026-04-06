'use client'

import { Card } from '@/components/ui/Card'
import { LiveLogStream } from '@/components/shared/LiveLogStream'
import { Activity, AlertTriangle, Clock } from 'lucide-react'

export default function LogsPage() {
  return (
    <div className="space-y-5 animate-fade-up">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">Live Logs</h1>
        <p className="text-sm text-db-text3 mt-1">Real-time gateway request stream</p>
      </div>

      {/* Live stats bar */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { icon: Activity,      label: 'Requests/min',  value: '2,841',  cls: 'text-db-red'   },
          { icon: AlertTriangle, label: 'Error Rate',     value: '0.42%',  cls: 'text-[#DC2626]' },
          { icon: Clock,         label: 'Avg Latency',    value: '52ms',   cls: 'text-db-amber' },
        ].map(({ icon: Icon, label, value, cls }) => (
          <div key={label} className="bg-db-bg2 border border-db-border rounded-xl px-5 py-4 flex items-center gap-4">
            <div className="w-9 h-9 rounded-lg bg-db-bg3 flex items-center justify-center shrink-0">
              <Icon size={17} className={cls} />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-db-text3">{label}</div>
              <div className={`text-xl font-black font-mono mt-0.5 ${cls}`}>{value}</div>
            </div>
          </div>
        ))}
      </div>

      <Card>
        <LiveLogStream maxHeight="600px" />
      </Card>
    </div>
  )
}
