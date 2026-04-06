'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { cn } from '@/lib/utils/cn'
import { useEnvStore } from '@/store/useEnvStore'
import { useAuthStore } from '@/store/useAuthStore'
import {
  LayoutDashboard, BarChart3, Code2, PlusCircle,
  Users, Puzzle, FileText, Play, Settings, ChevronDown, Check, LogOut
} from 'lucide-react'
import type { Environment } from '@/types/api.types'

const navGroups = [
  {
    label: 'Overview',
    items: [
      { href: '/dashboard',  icon: LayoutDashboard, label: 'Dashboard' },
      { href: '/analytics',  icon: BarChart3,        label: 'Analytics' },
    ],
  },
  {
    label: 'API Management',
    items: [
      { href: '/apis',      icon: Code2,      label: 'APIs' },
      { href: '/publish',   icon: PlusCircle, label: 'Publish API' },
      { href: '/consumers', icon: Users,      label: 'Consumers' },
    ],
  },
  {
    label: 'Gateway',
    items: [
      { href: '/plugins',  icon: Puzzle,   label: 'Plugins' },
      { href: '/logs',     icon: FileText, label: 'Logs' },
      { href: '/console',  icon: Play,     label: 'Try-It Console' },
      { href: '/settings', icon: Settings, label: 'Settings' },
    ],
  },
]

const envOptions: { label: string; value: Environment; dot: string; text: string }[] = [
  { label: 'Production',  value: 'production',  dot: 'bg-db-red',   text: 'text-db-red' },
  { label: 'Staging',     value: 'staging',     dot: 'bg-db-amber', text: 'text-db-amber' },
  { label: 'Development', value: 'development', dot: 'bg-db-blue',  text: 'text-db-blue' },
]

const envShort: Record<Environment, string> = {
  production: 'Prod',
  staging: 'Stage',
  development: 'Dev',
}

function EnvPill() {
  const { environment, setEnvironment } = useEnvStore()
  const [open, setOpen] = useState(false)
  const current = envOptions.find((e) => e.value === environment) ?? envOptions[0]

  return (
    <div className="relative">
      {/* Compact pill trigger */}
      <button
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-bold transition-all',
          'bg-db-bg3 border-db-border2 hover:border-db-border3',
          current.text
        )}
      >
        <span className={`w-2 h-2 rounded-full shrink-0 ${current.dot}`} />
        {envShort[environment]}
        <ChevronDown size={12} className={cn('text-db-text3 transition-transform duration-150', open && 'rotate-180')} />
      </button>

      {/* Dropdown — anchored right */}
      {open && (
        <>
          {/* backdrop */}
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-1.5 w-40 bg-white border border-db-border2 rounded-xl shadow-lg shadow-black/10 z-50 overflow-hidden">
            {envOptions.map((env) => (
              <button
                key={env.value}
                onClick={() => { setEnvironment(env.value); setOpen(false) }}
                className={cn(
                  'w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-bold transition-colors hover:bg-db-bg3',
                  env.value === environment ? 'bg-db-bg3' : ''
                )}
              >
                <span className={`w-2 h-2 rounded-full shrink-0 ${env.dot}`} />
                <span className={`flex-1 text-left ${env.text}`}>{env.label}</span>
                {env.value === environment && <Check size={13} className="text-db-red shrink-0" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout } = useAuthStore()

  const handleLogout = () => {
    logout()
    router.replace('/login')
  }

  return (
    <aside className="w-67 bg-db-bg2 border-r border-db-border flex flex-col fixed top-0 left-0 h-screen z-200">

      {/* Logo + env pill */}
      <div className="px-4 py-4 border-b border-db-border flex items-center gap-3">
        <div className="w-9 h-9 bg-db-red rounded-xl flex items-center justify-center shrink-0 shadow-sm">
          <svg viewBox="0 0 16 16" className="w-4.5 h-4.5 fill-white">
            <path d="M8 1L14.5 4.75V11.25L8 15L1.5 11.25V4.75L8 1Z" />
          </svg>
        </div>
        <div className="text-lg font-black tracking-tight text-db-text">
          Mind<span className="text-db-red">API</span>
        </div>
        {/* Compact env pill — pushed to right */}
        <div className="ml-auto">
          <EnvPill />
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3">
        {navGroups.map((group) => (
          <div key={group.label}>
            <div className="px-5 pt-5 pb-2 text-xs font-black tracking-widest uppercase text-db-text3">
              {group.label}
            </div>
            {group.items.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== '/dashboard' && pathname.startsWith(item.href + '/'))
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-all mx-2 my-0.5 relative select-none',
                    isActive
                      ? 'bg-db-red-dim text-db-red'
                      : 'text-db-text2 hover:bg-db-bg3 hover:text-db-text'
                  )}
                >
                  {isActive && (
                    <span className="absolute -left-2 top-1/2 -translate-y-1/2 w-1 h-6 bg-db-red rounded-r-md" />
                  )}
                  <Icon
                    className={cn('w-4.5 h-4.5 shrink-0', isActive ? 'text-db-red' : 'text-db-text3')}
                    strokeWidth={isActive ? 2 : 1.7}
                  />
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </div>
        ))}
      </nav>

      {/* User footer */}
      <div className="p-3 border-t border-db-border">
        <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-db-bg3 transition-colors group">
          <div className="w-9 h-9 rounded-full bg-linear-to-br from-db-red to-[#60A5FA] flex items-center justify-center text-sm font-black text-white shrink-0">
            {user?.initials ?? '?'}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-bold text-db-text leading-tight truncate">{user?.name ?? '—'}</div>
            <div className="text-xs text-db-text3">{user?.role}</div>
          </div>
          <button
            onClick={handleLogout}
            className="p-1.5 rounded-lg text-db-text3 hover:text-[#DC2626] hover:bg-db-red-dim transition-colors shrink-0 opacity-0 group-hover:opacity-100"
            title="Sign out"
          >
            <LogOut size={15} />
          </button>
        </div>
      </div>
    </aside>
  )
}
