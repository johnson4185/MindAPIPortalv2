import type { Plugin } from '@/types/plugin.types'
import { mockPlugins } from '@/lib/mock/data/plugins.mock'

export const PluginsService = {
  list: async (): Promise<Plugin[]> => {
    // MOCK — swap with: return (await apiClient.get('/plugins')).data
    return mockPlugins
  },
  toggle: async (id: string, enabled: boolean): Promise<Plugin> => {
    // MOCK — swap with: return (await apiClient.patch(`/plugins/${id}`, { enabled })).data
    const plugin = mockPlugins.find(p => p.id === id)
    if (!plugin) throw new Error('Plugin not found')
    return { ...plugin, enabled }
  },
}
