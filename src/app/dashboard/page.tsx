'use client'

import { Activity, AlertTriangle, Clock, Zap } from 'lucide-react'
import { StatCard } from '@/components/shared/StatCard'
import { TrafficChart } from '@/components/dashboard/TrafficChart'
import { TopApisList } from '@/components/dashboard/TopApisList'
import { ErrorBreakdown } from '@/components/dashboard/ErrorBreakdown'
import { RecentEvents } from '@/components/dashboard/RecentEvents'
import { useEnvStore } from '@/store/useEnvStore'
import { mockApis } from '@/lib/mock/data/apis.mock'

const envLabel: Record<string, string> = { production: 'Production', staging: 'Staging', development: 'Development' }

export default function DashboardPage() {
  const { environment } = useEnvStore()
  const activeApis = mockApis.filter(a => a.environment === environment && a.status === 'active').length

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">Dashboard</h1>
        <p className="text-sm text-db-text3 mt-1">Gateway health at a glance — {envLabel[environment]}</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-4 gap-4">
        <StatCard
          label="Total Requests"
          value="14.6M"
          change="12.3% vs last week"
          changeType="up-good"
          accentColor="red"
          icon={<Activity size={18} className="text-db-red2" />}
        />
        <StatCard
          label="Error Rate"
          value="0.42%"
          change="0.08% improvement"
          changeType="down-good"
          accentColor="green"
          icon={<AlertTriangle size={18} className="text-db-green" />}
        />
        <StatCard
          label="P95 Latency"
          value="138ms"
          change="12ms from baseline"
          changeType="up-bad"
          accentColor="amber"
          icon={<Clock size={18} className="text-db-amber" />}
        />
        <StatCard
          label="Active APIs"
          value={String(activeApis)}
          change={`in ${envLabel[environment]}`}
          accentColor="purple"
          icon={<Zap size={18} className="text-db-purple" />}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-2 gap-4">
        <TrafficChart />
        <TopApisList />
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-2 gap-4">
        <ErrorBreakdown />
        <RecentEvents />
      </div>
    </div>
  )
}
