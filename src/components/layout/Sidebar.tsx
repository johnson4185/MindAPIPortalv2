'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils/cn'
import {
  LayoutDashboard, BarChart3, Code2, PlusCircle, Info,
  Users, Puzzle, FileText, Play, Settings
} from 'lucide-react'

const navGroups = [
  {
    label: 'Overview',
    items: [
      { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', badge: '', badgeVariant: '' },
      { href: '/analytics', icon: BarChart3, label: 'Analytics', badge: 'Live', badgeVariant: '' },
    ],
  },
  {
    label: 'API Management',
    items: [
      { href: '/apis', icon: Code2, label: 'APIs', badge: '24', badgeVariant: '' },
      { href: '/publish', icon: PlusCircle, label: 'Publish API', badge: '', badgeVariant: '' },
      { href: '/apis/api_001', icon: Info, label: 'API Detail', badge: '', badgeVariant: '' },
      { href: '/consumers', icon: Users, label: 'Consumers', badge: '', badgeVariant: '' },
    ],
  },
  {
    label: 'Gateway',
    items: [
      { href: '/plugins', icon: Puzzle, label: 'Plugins', badge: '', badgeVariant: '' },
      { href: '/logs', icon: FileText, label: 'Logs', badge: '3', badgeVariant: 'amber' },
      { href: '/console', icon: Play, label: 'Try-It Console', badge: '', badgeVariant: '' },
      { href: '/settings', icon: Settings, label: 'Settings', badge: '', badgeVariant: '' },
    ],
  },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-60 bg-db-bg2 border-r border-db-border flex flex-col fixed top-0 left-0 h-screen z-200">
      {/* Logo */}
      <div className="px-5 py-4.5 border-b border-db-border flex items-center gap-2.5">
        <div className="w-8 h-8 bg-db-red rounded-[7px] flex items-center justify-center shrink-0">
          <svg viewBox="0 0 16 16" className="w-4 h-4 fill-white">
            <path d="M8 1L14.5 4.75V11.25L8 15L1.5 11.25V4.75L8 1Z" />
          </svg>
        </div>
        <div className="text-base font-extrabold tracking-tight text-db-text">
          Mind<span className="text-db-red">API</span>
        </div>
      </div>

      {/* Nav Groups */}
      <nav className="flex-1 overflow-y-auto py-2">
        {navGroups.map((group) => (
          <div key={group.label}>
            <div className="px-5 pt-4.5 pb-1.5 text-[11px] font-bold tracking-widest uppercase text-db-text3">
              {group.label}
            </div>
            {group.items.map((item) => {
              const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href + '/'))
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-2.25 px-3 py-2 rounded-md text-sm font-medium cursor-pointer transition-all mx-2 my-px relative select-none',
                    isActive
                      ? 'bg-db-red-dim text-db-red2 font-semibold'
                      : 'text-db-text2 hover:bg-db-bg4 hover:text-db-text'
                  )}
                >
                  {isActive && (
                    <span className="absolute -left-2 top-1/2 -translate-y-1/2 w-0.75 h-4 bg-db-red rounded-r-sm" />
                  )}
                  <Icon className="w-4 h-4 shrink-0" strokeWidth={1.7} />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className={cn(
                      'ml-auto text-[10px] font-bold px-1.5 py-px rounded-[10px] font-mono',
                      item.badgeVariant === 'amber'
                        ? 'bg-db-amber text-white'
                        : 'bg-db-red text-white'
                    )}>
                      {item.badge}
                    </span>
                  )}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>

      {/* User Footer */}
      <div className="mt-auto p-3 border-t border-db-border">
        <div className="flex items-center gap-2.5 p-2 rounded-md hover:bg-db-bg4 cursor-pointer transition-colors">
          <div className="w-8 h-8 rounded-full bg-linear-to-br from-db-red to-[#FF8C7A] flex items-center justify-center text-[11px] font-bold text-white shrink-0">
            JV
          </div>
          <div>
            <div className="text-[13px] font-semibold text-db-text leading-tight">Johnson Varghese</div>
            <div className="text-[11px] text-db-text3">Platform Admin</div>
          </div>
        </div>
      </div>
    </aside>
  )
}
