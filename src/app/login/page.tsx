'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/useAuthStore'
import { Eye, EyeOff, Loader2, AlertCircle } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuthStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const ok = await login(email, password)
    setLoading(false)
    if (ok) {
      router.replace('/dashboard')
    } else {
      setError('Invalid credentials. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-db-bg flex items-center justify-center p-6">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-10 justify-center">
          <div className="w-10 h-10 bg-db-red rounded-xl flex items-center justify-center shadow-sm">
            <svg viewBox="0 0 16 16" className="w-5 h-5 fill-white">
              <path d="M8 1L14.5 4.75V11.25L8 15L1.5 11.25V4.75L8 1Z" />
            </svg>
          </div>
          <div className="text-xl font-black tracking-tight text-db-text">
            Mind<span className="text-db-red">API</span>
          </div>
        </div>

        {/* Card */}
        <div className="bg-db-bg2 border border-db-border rounded-2xl p-8 shadow-[0_4px_24px_rgba(15,23,42,0.06)]">
          <h1 className="text-xl font-black tracking-tight text-db-text mb-1">Welcome back</h1>
          <p className="text-sm text-db-text3 mb-7">Sign in to your API management portal</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-bold text-db-text2">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="admin@mindapi.io"
                required
                className="w-full bg-db-bg3 border border-db-border2 rounded-xl px-4 py-2.5 text-base text-db-text placeholder:text-db-text3 focus:border-db-red focus:shadow-[0_0_0_3px_rgba(37,99,235,0.10)] focus:outline-none transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-bold text-db-text2">Password</label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-db-bg3 border border-db-border2 rounded-xl px-4 py-2.5 pr-11 text-base text-db-text placeholder:text-db-text3 focus:border-db-red focus:shadow-[0_0_0_3px_rgba(37,99,235,0.10)] focus:outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-db-text3 hover:text-db-text transition-colors"
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-2.5 bg-[rgba(220,38,38,0.07)] border border-[rgba(220,38,38,0.18)] rounded-xl px-3.5 py-2.5">
                <AlertCircle size={15} className="text-[#DC2626] shrink-0 mt-0.5" />
                <span className="text-sm font-bold text-[#DC2626]">{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-db-red hover:bg-db-red2 text-white font-bold py-2.5 rounded-xl transition-colors disabled:opacity-60 mt-2"
            >
              {loading ? <Loader2 size={16} className="animate-spin" /> : null}
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

        </div>
      </div>
    </div>
  )
}
