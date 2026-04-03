import { mockTrafficData, mockTopEndpoints } from '@/lib/mock/data/analytics.mock'

export const AnalyticsService = {
  getTrafficData: async () => {
    // MOCK — swap with: return (await apiClient.get('/analytics/traffic')).data
    return mockTrafficData
  },
  getTopEndpoints: async () => {
    // MOCK — swap with: return (await apiClient.get('/analytics/endpoints')).data
    return mockTopEndpoints
  },
}
