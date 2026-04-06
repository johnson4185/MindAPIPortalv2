'use client'

import { mockTrafficData } from '@/lib/mock/data/analytics.mock'

const statusConfig = [
  { key: '2xx', label: 'Success',    color: '#15803D', textCls: 'text-db-green', bgCls: 'bg-db-green' },
  { key: '4xx', label: 'Client Err', color: '#B45309', textCls: 'text-db-amber', bgCls: 'bg-db-amber' },
  { key: '5xx', label: 'Server Err', color: '#DC2626', textCls: 'text-[#DC2626]', bgCls: 'bg-[#DC2626]' },
]

function fmt(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000)     return `${(n / 1_000).toFixed(0)}K`
  return String(n)
}

function DonutChart({ data, total }: { data: typeof mockTrafficData.statusBreakdown; total: number }) {
  const size = 140
  const strokeWidth = 18
  const r = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * r
  const cx = size / 2
  const cy = size / 2

  const segments = data.reduce<{ pct: number; dash: number; gap: number; offset: number; color: string }[]>((acc, d, i) => {
    const pct = d.count / total
    const dash = pct * circumference
    const prevOffset = acc.length > 0 ? acc[acc.length - 1].offset + acc[acc.length - 1].dash : 0
    return [...acc, { pct, dash, gap: circumference - dash, offset: prevOffset, color: statusConfig[i].color }]
  }, [])

  return (
    <svg width={size} height={size} className="shrink-0">
      {/* track */}
      <circle
        cx={cx} cy={cy} r={r}
        fill="none"
        stroke="var(--color-db-bg4)"
        strokeWidth={strokeWidth}
      />
      {segments.map((seg, i) => (
        <circle
          key={i}
          cx={cx} cy={cy} r={r}
          fill="none"
          stroke={seg.color}
          strokeWidth={strokeWidth}
          strokeDasharray={`${seg.dash} ${seg.gap}`}
          strokeDashoffset={-(seg.offset) + circumference / 4 /* rotate to 12 o'clock */}
          strokeLinecap="round"
          style={{ transition: 'stroke-dasharray 0.4s ease' }}
        />
      ))}
      {/* centre label */}
      <text x={cx} y={cy - 6} textAnchor="middle" fill="var(--color-db-text)" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
        {fmt(total)}
      </text>
      <text x={cx} y={cy + 12} textAnchor="middle" fill="var(--color-db-text3)" fontSize="10" fontWeight="600" fontFamily="Figtree, sans-serif">
        total
      </text>
    </svg>
  )
}

export function ErrorBreakdown() {
  const data = mockTrafficData.statusBreakdown
  const total = data.reduce((s, d) => s + d.count, 0)

  return (
    <div className="bg-db-bg2 border border-db-border rounded-2xl p-6 flex flex-col gap-5">
      <h3 className="text-base font-bold text-db-text">Status Breakdown</h3>

      <div className="flex items-center gap-6">
        <DonutChart data={data} total={total} />

        {/* Legend */}
        <div className="flex-1 space-y-4">
          {data.map((d, i) => {
            const cfg = statusConfig[i]
            const pct = ((d.count / total) * 100).toFixed(1)
            return (
              <div key={d.status} className="flex items-center gap-3">
                <div className={`w-2.5 h-2.5 rounded-full shrink-0 ${cfg.bgCls}`} />
                <span className="text-sm font-bold text-db-text flex-1">{cfg.label}</span>
                <span className={`text-sm font-bold font-mono ${cfg.textCls}`}>{fmt(d.count)}</span>
                <span className="text-xs font-bold text-db-text3 font-mono w-10 text-right">{pct}%</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
