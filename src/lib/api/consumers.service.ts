import type { Consumer } from '@/types/consumer.types'
import { mockConsumers } from '@/lib/mock/data/consumers.mock'

export const ConsumersService = {
  list: async (): Promise<Consumer[]> => {
    // MOCK — swap with: return (await apiClient.get('/consumers')).data
    return mockConsumers
  },
  getById: async (id: string): Promise<Consumer> => {
    // MOCK — swap with: return (await apiClient.get(`/consumers/${id}`)).data
    const consumer = mockConsumers.find(c => c.id === id)
    if (!consumer) throw new Error('Consumer not found')
    return consumer
  },
  create: async (data: Partial<Consumer>): Promise<Consumer> => {
    // MOCK — swap with: return (await apiClient.post('/consumers', data)).data
    return { ...mockConsumers[0], ...data, id: 'cons_' + Date.now() } as Consumer
  },
  delete: async (id: string): Promise<void> => {
    // MOCK — swap with: await apiClient.delete(`/consumers/${id}`)
    console.log('Deleting consumer:', id)
  },
}
