'use client'

import { useState } from 'react'
import { Bell, HelpCircle, Search, AlertCircle, Info, AlertTriangle, CheckCircle2, X } from 'lucide-react'
import { useAuthStore } from '@/store/useAuthStore'

const MOCK_NOTIFICATIONS = [
  { id: 'n1', type: 'error',   title: 'Error spike detected',        body: 'Payments API reached 4.2% error rate',         time: '2m ago' },
  { id: 'n2', type: 'info',    title: 'New consumer registered',      body: 'MobileApp-iOS subscribed to 3 APIs',            time: '18m ago' },
  { id: 'n3', type: 'warning', title: 'Rate limit exceeded',          body: 'TravelPortal API hit hourly quota threshold',   time: '1h ago' },
  { id: 'n4', type: 'success', title: 'Deployment successful',        body: 'AuthService v2.1 published to production',      time: '3h ago' },
  { id: 'n5', type: 'success', title: 'Token rotation complete',      body: 'OAuth2 tokens rotated for 12 consumers',        time: '5h ago' },
]

const notifIcon = {
  error:   <AlertCircle  size={14} className="text-[#DC2626] shrink-0 mt-0.5" />,
  info:    <Info         size={14} className="text-db-red shrink-0 mt-0.5" />,
  warning: <AlertTriangle size={14} className="text-db-amber shrink-0 mt-0.5" />,
  success: <CheckCircle2 size={14} className="text-db-green shrink-0 mt-0.5" />,
}

export function Header() {
  const { user } = useAuthStore()
  const [notifOpen, setNotifOpen] = useState(false)
  const [dismissed, setDismissed] = useState<Set<string>>(new Set())

  const visible = MOCK_NOTIFICATIONS.filter(n => !dismissed.has(n.id))

  return (
    <header className="h-14 bg-db-bg2 border-b border-db-border flex items-center px-6 gap-4 sticky top-0 z-100">
      <div className="flex items-center gap-2.5 bg-db-bg3 border border-db-border rounded-lg px-3.5 h-9 transition-colors focus-within:border-db-red flex-1 max-w-md">
        <Search className="w-4 h-4 text-db-text3 shrink-0" strokeWidth={1.8} />
        <input
          type="text"
          placeholder="Search APIs, consumers, logs…"
          className="bg-transparent text-sm text-db-text placeholder:text-db-text3 w-full outline-none font-bold"
        />
      </div>

      <div className="ml-auto flex items-center gap-2.5">
        {/* Bell with notification badge */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(v => !v)}
            className="w-9 h-9 rounded-lg bg-db-bg3 border border-db-border flex items-center justify-center text-db-text2 hover:bg-db-bg4 hover:border-db-border2 hover:text-db-text transition-all relative"
          >
            <Bell size={16} strokeWidth={1.8} />
            {visible.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#DC2626] text-white text-[10px] font-black rounded-full flex items-center justify-center leading-none">
                {visible.length}
              </span>
            )}
          </button>

          {/* Notification dropdown */}
          {notifOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
              <div className="absolute right-0 top-full mt-2 w-80 bg-white border border-db-border2 rounded-2xl shadow-xl shadow-black/10 z-50 overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b border-db-border">
                  <span className="text-sm font-black text-db-text">Notifications</span>
                  {visible.length > 0 && (
                    <button
                      onClick={() => setDismissed(new Set(MOCK_NOTIFICATIONS.map(n => n.id)))}
                      className="text-xs font-bold text-db-text3 hover:text-db-text transition-colors"
                    >
                      Mark all read
                    </button>
                  )}
                </div>

                {visible.length === 0 ? (
                  <div className="py-10 text-center text-sm text-db-text3 font-bold">All caught up</div>
                ) : (
                  <div className="divide-y divide-db-border max-h-80 overflow-y-auto">
                    {visible.map(n => (
                      <div key={n.id} className="flex items-start gap-3 px-4 py-3 hover:bg-db-bg3 transition-colors">
                        {notifIcon[n.type as keyof typeof notifIcon]}
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-bold text-db-text leading-tight">{n.title}</div>
                          <div className="text-xs text-db-text3 mt-0.5">{n.body}</div>
                          <div className="text-[11px] text-db-text3 font-bold mt-1">{n.time}</div>
                        </div>
                        <button
                          onClick={() => setDismissed(prev => new Set([...prev, n.id]))}
                          className="p-0.5 rounded text-db-text3 hover:text-db-text transition-colors shrink-0 mt-0.5"
                        >
                          <X size={12} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        <button className="w-9 h-9 rounded-lg bg-db-bg3 border border-db-border flex items-center justify-center text-db-text2 hover:bg-db-bg4 hover:border-db-border2 hover:text-db-text transition-all">
          <HelpCircle size={16} strokeWidth={1.8} />
        </button>
        <div className="w-px h-5 bg-db-border mx-1" />
        <div className="w-8 h-8 rounded-full bg-linear-to-br from-db-red to-[#60A5FA] flex items-center justify-center text-xs font-bold text-white cursor-pointer select-none">
          {user?.initials ?? '?'}
        </div>
      </div>
    </header>
  )
}
