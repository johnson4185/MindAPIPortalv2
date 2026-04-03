import { create } from 'zustand'
import type { Environment } from '@/types/api.types'

interface EnvState {
  environment: Environment
  setEnvironment: (env: Environment) => void
}

export const useEnvStore = create<EnvState>((set) => ({
  environment: 'production',
  setEnvironment: (environment) => set({ environment }),
}))
