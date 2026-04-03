'use client'

import { useEnvStore } from '@/store/useEnvStore'
import { cn } from '@/lib/utils/cn'
import { Bell, HelpCircle, Search } from 'lucide-react'
import type { Environment } from '@/types/api.types'

const envs: { label: string; value: Environment }[] = [
  { label: 'Production', value: 'production' },
  { label: 'Staging', value: 'staging' },
  { label: 'Dev', value: 'development' },
]

export function Header() {
  const { environment, setEnvironment } = useEnvStore()

  return (
    <header className="h-14 bg-db-bg2 border-b border-db-border flex items-center px-6 gap-3.5 sticky top-0 z-100">
      {/* Environment Tabs */}
      <div className="flex bg-db-bg3 border border-db-border rounded-md overflow-hidden">
        {envs.map((env) => (
          <button
            key={env.value}
            onClick={() => setEnvironment(env.value)}
            className={cn(
              'px-3.5 py-1.25 text-xs font-semibold tracking-wide cursor-pointer transition-all',
              environment === env.value
                ? 'bg-db-red text-white'
                : 'text-db-text3 hover:text-db-text'
            )}
          >
            {env.label}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="flex-1 max-w-[320px] flex items-center gap-2 bg-db-bg3 border border-db-border rounded-md px-3 h-9 transition-colors focus-within:border-db-red">
        <Search className="w-3.5 h-3.5 text-db-text3 shrink-0" strokeWidth={1.6} />
        <input
          type="text"
          placeholder="Search APIs, consumers, logs…"
          className="bg-transparent text-sm text-db-text placeholder:text-db-text3 w-full outline-none"
        />
      </div>

      {/* Right Actions */}
      <div className="ml-auto flex items-center gap-2">
        <button className="w-9 h-9 rounded-md bg-db-bg3 border border-db-border flex items-center justify-center text-db-text2 hover:bg-db-bg4 hover:border-db-border2 hover:text-db-text transition-all relative">
          <Bell size={16} strokeWidth={1.7} />
          <span className="absolute top-1.75 right-1.75 w-1.5 h-1.5 bg-db-red rounded-full border-[1.5px] border-db-bg2" />
        </button>
        <button className="w-9 h-9 rounded-md bg-db-bg3 border border-db-border flex items-center justify-center text-db-text2 hover:bg-db-bg4 hover:border-db-border2 hover:text-db-text transition-all">
          <HelpCircle size={16} strokeWidth={1.7} />
        </button>
        <div className="w-px h-5.5 bg-db-border mx-0.5" />
        <div className="w-8 h-8 rounded-full bg-linear-to-br from-db-red to-[#FF8C7A] flex items-center justify-center text-[11px] font-bold text-white cursor-pointer">
          JV
        </div>
      </div>
    </header>
  )
}
