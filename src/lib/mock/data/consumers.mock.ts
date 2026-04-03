import type { Consumer } from '@/types/consumer.types'

export const mockConsumers: Consumer[] = [
  { id: 'cons_001', name: 'MobileApp-iOS', owner: 'Mobile Team', subscribedApis: ['api_001', 'api_002', 'api_003'], activeKeys: 2, requestsLast24h: 124500, lastActiveAt: '2024-12-29T14:28:00Z', status: 'active', createdAt: '2024-03-15T00:00:00Z' },
  { id: 'cons_002', name: 'WebFrontend', owner: 'Frontend Team', subscribedApis: ['api_001', 'api_002', 'api_003', 'api_005', 'api_007'], activeKeys: 1, requestsLast24h: 89200, lastActiveAt: '2024-12-29T14:25:00Z', status: 'active', createdAt: '2024-01-20T00:00:00Z' },
  { id: 'cons_003', name: 'DataPipeline', owner: 'Data Team', subscribedApis: ['api_001', 'api_003'], activeKeys: 1, requestsLast24h: 45100, lastActiveAt: '2024-12-29T13:30:00Z', status: 'throttled', createdAt: '2024-06-10T00:00:00Z' },
  { id: 'cons_004', name: 'MobileApp-Android', owner: 'Mobile Team', subscribedApis: ['api_001', 'api_002', 'api_003'], activeKeys: 2, requestsLast24h: 98600, lastActiveAt: '2024-12-29T14:22:00Z', status: 'active', createdAt: '2024-04-01T00:00:00Z' },
  { id: 'cons_005', name: 'ReportingBot', owner: 'Analytics', subscribedApis: ['api_008'], activeKeys: 1, requestsLast24h: 12400, lastActiveAt: '2024-12-29T12:30:00Z', status: 'active', createdAt: '2024-09-01T00:00:00Z' },
  { id: 'cons_006', name: 'ExternalPartner', owner: 'BD Team', subscribedApis: ['api_001'], activeKeys: 1, requestsLast24h: 5200, lastActiveAt: '2024-12-28T14:30:00Z', status: 'suspended', createdAt: '2024-08-15T00:00:00Z' },
]
