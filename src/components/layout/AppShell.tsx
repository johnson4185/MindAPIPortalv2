'use client'

import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
import { useAuthStore } from '@/store/useAuthStore'

export function AppShell({ children }: { children: React.ReactNode }) {
  const { user } = useAuthStore()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (!user && pathname !== '/login') {
      router.replace('/login')
    }
  }, [user, pathname, router])

  if (pathname === '/login') {
    return <>{children}</>
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-db-bg flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-db-border border-t-db-red rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="ml-67 flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
