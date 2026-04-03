export type ApiStatus = 'active' | 'deprecated' | 'draft' | 'retired'
export type Environment = 'production' | 'staging' | 'development'
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'OPTIONS'

export interface Api {
  id: string
  name: string
  version: string
  description: string
  owner: string
  environment: Environment
  status: ApiStatus
  healthScore: number
  requestsPerMin: number
  errorRate: number
  p95Latency: number
  uptime: number
  tags: string[]
  createdAt: string
  updatedAt: string
  serviceId: string
  backendUrl: string
  auth: AuthMethod[]
  plugins: string[]
  consumerCount: number
}

export interface ApiRoute {
  id: string
  apiId: string
  path: string
  methods: HttpMethod[]
  host?: string
  stripPath: boolean
  preserveHost: boolean
  protocols: ('http' | 'https')[]
  priority: number
}

export interface ApiVersion {
  version: string
  status: ApiStatus
  publishedAt: string
  consumerCount: number
  sunsetDate?: string
}

export type AuthMethod = 'jwt' | 'api-key' | 'oauth2' | 'mtls' | 'basic' | 'none'
