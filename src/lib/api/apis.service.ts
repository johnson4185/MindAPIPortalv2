import type { Api } from '@/types/api.types'
import { mockApis } from '@/lib/mock/data/apis.mock'

export const ApisService = {
  list: async (): Promise<Api[]> => {
    // MOCK — swap with: return (await apiClient.get('/apis')).data
    return mockApis
  },
  getById: async (id: string): Promise<Api> => {
    // MOCK — swap with: return (await apiClient.get(`/apis/${id}`)).data
    const api = mockApis.find(a => a.id === id)
    if (!api) throw new Error('API not found')
    return api
  },
  create: async (data: Partial<Api>): Promise<Api> => {
    // MOCK — swap with: return (await apiClient.post('/apis', data)).data
    return { ...mockApis[0], ...data, id: 'api_' + Date.now() } as Api
  },
  update: async (id: string, data: Partial<Api>): Promise<Api> => {
    // MOCK — swap with: return (await apiClient.patch(`/apis/${id}`, data)).data
    return { ...mockApis[0], ...data, id } as Api
  },
  delete: async (id: string): Promise<void> => {
    // MOCK — swap with: await apiClient.delete(`/apis/${id}`)
    console.log('Deleting API:', id)
  },
  publish: async (payload: unknown): Promise<{ serviceId: string; routeIds: string[] }> => {
    // MOCK — swap with: return (await apiClient.post('/apis/publish', payload)).data
    console.log('Publishing to Kong:', payload)
    await new Promise(r => setTimeout(r, 1500))
    return { serviceId: 'svc_' + Date.now(), routeIds: ['route_1', 'route_2'] }
  },
}
