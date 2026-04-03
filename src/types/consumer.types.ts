export type ConsumerStatus = 'active' | 'suspended' | 'throttled'

export interface Consumer {
  id: string
  name: string
  owner: string
  subscribedApis: string[]
  activeKeys: number
  requestsLast24h: number
  lastActiveAt: string
  status: ConsumerStatus
  customRateLimit?: number
  createdAt: string
}

export interface ConsumerKey {
  id: string
  consumerId: string
  apiId: string
  keyMasked: string
  createdAt: string
  lastUsedAt: string
  expiresAt?: string
}
