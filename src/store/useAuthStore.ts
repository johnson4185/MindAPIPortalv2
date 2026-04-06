import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AuthUser {
  name: string
  email: string
  role: string
  initials: string
}

interface AuthState {
  user: AuthUser | null
  token: string | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,

      login: async (email, password) => {
        // MOCK — swap with: const res = await apiClient.post('/auth/login', { email, password })
        await new Promise(r => setTimeout(r, 600))
        if (!email.trim() || !password.trim()) return false
        const token = 'mock_token_' + Date.now()
        if (typeof window !== 'undefined') localStorage.setItem('token', token)
        const namePart = email.split('@')[0].replace(/[._-]/g, ' ')
        const name = namePart.replace(/\b\w/g, (c) => c.toUpperCase())
        const initials = name.split(' ').slice(0, 2).map((n: string) => n[0]).join('').toUpperCase()
        set({ user: { name, email: email.toLowerCase(), role: 'Platform Admin', initials }, token })
        return true
      },

      logout: () => {
        if (typeof window !== 'undefined') localStorage.removeItem('token')
        set({ user: null, token: null })
      },
    }),
    { name: 'mindapi-auth', partialize: (s) => ({ user: s.user, token: s.token }) }
  )
)
