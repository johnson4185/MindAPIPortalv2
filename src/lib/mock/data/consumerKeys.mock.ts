import type { ConsumerKey } from '@/types/consumer.types'

export const mockConsumerKeys: ConsumerKey[] = [
  { id: 'key_001', consumerId: 'cons_001', apiId: 'api_001', keyMasked: 'sk_live_****3a9f', createdAt: '2024-03-20T10:00:00Z', lastUsedAt: '2024-12-29T14:28:00Z' },
  { id: 'key_002', consumerId: 'cons_001', apiId: 'api_002', keyMasked: 'sk_live_****7b2c', createdAt: '2024-04-01T09:00:00Z', lastUsedAt: '2024-12-28T18:00:00Z', expiresAt: '2025-04-01T00:00:00Z' },
  { id: 'key_003', consumerId: 'cons_002', apiId: 'api_001', keyMasked: 'sk_live_****1d4e', createdAt: '2024-01-25T08:00:00Z', lastUsedAt: '2024-12-29T14:25:00Z' },
  { id: 'key_004', consumerId: 'cons_003', apiId: 'api_001', keyMasked: 'sk_live_****9f1a', createdAt: '2024-06-15T11:00:00Z', lastUsedAt: '2024-12-29T13:30:00Z' },
  { id: 'key_005', consumerId: 'cons_004', apiId: 'api_002', keyMasked: 'sk_live_****5c8d', createdAt: '2024-04-05T14:00:00Z', lastUsedAt: '2024-12-29T14:22:00Z' },
  { id: 'key_006', consumerId: 'cons_004', apiId: 'api_003', keyMasked: 'sk_live_****2e7b', createdAt: '2024-05-10T10:00:00Z', lastUsedAt: '2024-12-27T09:00:00Z', expiresAt: '2025-01-10T00:00:00Z' },
]
