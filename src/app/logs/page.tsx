'use client'

import { LiveLogStream } from '@/components/shared/LiveLogStream'

export default function LogsPage() {
  return (
    <div className="space-y-5 animate-fade-up">
      <div>
        <h1 className="text-xl font-extrabold tracking-tight">Live Logs</h1>
        <p className="text-sm text-db-text3 mt-0.5">Real-time gateway traffic stream</p>
      </div>

      <LiveLogStream />
    </div>
  )
}
