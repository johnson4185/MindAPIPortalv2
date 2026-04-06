import { create } from 'zustand'
import type { ParsedSpec } from '@/types/spec.types'

interface BasicInfoForm {
  name: string
  description: string
  version: string
  owner: string
  environment: 'production' | 'staging' | 'development'
  visibility: 'internal' | 'partner' | 'public'
  tags: string[]
}

interface BackendForm {
  url: string
  protocol: 'http' | 'https' | 'grpc'
  loadBalancing: 'round-robin' | 'least-connections' | 'ip-hash'
  connectTimeout: number
  readTimeout: number
  writeTimeout: number
  retries: number
  targets: { url: string; weight: number }[]
  healthCheckPath: string
  healthCheckInterval: number
}

interface SecurityForm {
  jwt: { enabled: boolean; algorithm: string; header: string }
  apiKey: { enabled: boolean; headerName: string }
  oauth2: { enabled: boolean; grantTypes: string[] }
  mtls: { enabled: boolean }
  ipAllowlist: string
  ipBlocklist: string
  corsOrigins: string
  corsCredentials: boolean
}

interface TrafficForm {
  rateLimit: {
    enabled: boolean
    strategy: 'token-bucket' | 'sliding-window' | 'fixed-window' | 'leaky-bucket'
    perMinute: number
    perHour: number
    perDay: number
    burstSize: number
    limitBy: 'consumer' | 'ip' | 'service'
    maxConcurrent: number
  }
  circuitBreaker: {
    enabled: boolean
    errorThreshold: number
    tripDuration: number
    sampleWindow: number
    minRequests: number
    fallbackBody: string
  }
  throttle: {
    enabled: boolean
    queueSize: number
    drainRate: number
  }
}

interface TransformRule {
  id: string
  section: 'request' | 'response'
  action: 'add-header' | 'remove-header' | 'rename-header' | 'mask-field' | 'add-query-param' | 'inject-correlation-id'
  field: string
  value: string
}

interface PublishState {
  currentStep: number
  specFile: File | null
  parsedSpec: ParsedSpec | null
  selectedEndpointIds: Set<string>
  basicInfo: BasicInfoForm
  backend: BackendForm
  security: SecurityForm
  traffic: TrafficForm
  transforms: TransformRule[]
  selectedPluginIds: Set<string>
  isDraft: boolean
  isPublishing: boolean

  setStep: (step: number) => void
  setParsedSpec: (spec: ParsedSpec, file: File) => void
  toggleEndpoint: (id: string) => void
  selectAllEndpoints: () => void
  deselectAllEndpoints: () => void
  selectEndpointsByTag: (tag: string) => void
  updateBasicInfo: (data: Partial<BasicInfoForm>) => void
  updateBackend: (data: Partial<BackendForm>) => void
  updateSecurity: (data: Partial<SecurityForm>) => void
  updateTraffic: (data: Partial<TrafficForm>) => void
  addTransformRule: (rule: Omit<TransformRule, 'id'>) => void
  removeTransformRule: (id: string) => void
  togglePlugin: (id: string) => void
  setPublishing: (val: boolean) => void
  setDraft: (val: boolean) => void
  reset: () => void
}

const defaultBasicInfo: BasicInfoForm = {
  name: '',
  description: '',
  version: '',
  owner: 'Johnson Varghese',
  environment: 'production',
  visibility: 'internal',
  tags: [],
}

const defaultBackend: BackendForm = {
  url: '',
  protocol: 'http',
  loadBalancing: 'round-robin',
  connectTimeout: 5000,
  readTimeout: 30000,
  writeTimeout: 30000,
  retries: 3,
  targets: [],
  healthCheckPath: '/health',
  healthCheckInterval: 10,
}

const defaultSecurity: SecurityForm = {
  jwt: { enabled: true, algorithm: 'RS256', header: 'Authorization' },
  apiKey: { enabled: false, headerName: 'X-API-Key' },
  oauth2: { enabled: false, grantTypes: [] },
  mtls: { enabled: false },
  ipAllowlist: '',
  ipBlocklist: '',
  corsOrigins: '',
  corsCredentials: true,
}

const defaultTraffic: TrafficForm = {
  rateLimit: {
    enabled: true,
    strategy: 'token-bucket',
    perMinute: 1000,
    perHour: 50000,
    perDay: 500000,
    burstSize: 200,
    limitBy: 'consumer',
    maxConcurrent: 100,
  },
  circuitBreaker: {
    enabled: true,
    errorThreshold: 50,
    tripDuration: 30,
    sampleWindow: 10,
    minRequests: 20,
    fallbackBody: '{"error":"Service unavailable","code":"CIRCUIT_OPEN","retry_after":30}',
  },
  throttle: {
    enabled: false,
    queueSize: 100,
    drainRate: 50,
  },
}

export const usePublishStore = create<PublishState>((set, get) => ({
  currentStep: 1,
  specFile: null,
  parsedSpec: null,
  selectedEndpointIds: new Set(),
  basicInfo: defaultBasicInfo,
  backend: defaultBackend,
  security: defaultSecurity,
  traffic: defaultTraffic,
  transforms: [],
  selectedPluginIds: new Set<string>(['plg_001', 'plg_002', 'plg_006', 'plg_008', 'plg_009', 'plg_011', 'plg_012', 'plg_013', 'plg_016', 'plg_017', 'plg_018']),
  isDraft: false,
  isPublishing: false,

  setStep: (step) => set({ currentStep: step }),

  setParsedSpec: (spec, file) => set({
    parsedSpec: spec,
    specFile: file,
    basicInfo: {
      ...get().basicInfo,
      name: spec.info.title,
      description: spec.info.description || '',
      version: spec.info.version,
    },
    backend: {
      ...get().backend,
      url: spec.servers[0]?.url || '',
    },
  }),

  toggleEndpoint: (id) => set((state) => {
    const next = new Set(state.selectedEndpointIds)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    return { selectedEndpointIds: next }
  }),

  selectAllEndpoints: () => set((state) => ({
    selectedEndpointIds: new Set(state.parsedSpec?.endpoints.map(e => e.operationId) || []),
  })),

  deselectAllEndpoints: () => set({ selectedEndpointIds: new Set() }),

  selectEndpointsByTag: (tag) => set((state) => {
    const ids = state.parsedSpec?.endpoints.filter(e => e.tags.includes(tag)).map(e => e.operationId) || []
    const next = new Set(state.selectedEndpointIds)
    ids.forEach(id => next.add(id))
    return { selectedEndpointIds: next }
  }),

  updateBasicInfo: (data) => set((state) => ({ basicInfo: { ...state.basicInfo, ...data } })),
  updateBackend: (data) => set((state) => ({ backend: { ...state.backend, ...data } })),
  updateSecurity: (data) => set((state) => ({ security: { ...state.security, ...data } })),
  updateTraffic: (data) => set((state) => ({ traffic: { ...state.traffic, ...data } })),

  addTransformRule: (rule) => set((state) => ({
    transforms: [...state.transforms, { ...rule, id: 'xf_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6) }],
  })),

  removeTransformRule: (id) => set((state) => ({
    transforms: state.transforms.filter(t => t.id !== id),
  })),

  togglePlugin: (id) => set((state) => {
    const next = new Set(state.selectedPluginIds)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    return { selectedPluginIds: next }
  }),

  setPublishing: (val) => set({ isPublishing: val }),
  setDraft: (val) => set({ isDraft: val }),

  reset: () => set({
    currentStep: 1,
    specFile: null,
    parsedSpec: null,
    selectedEndpointIds: new Set(),
    basicInfo: defaultBasicInfo,
    backend: defaultBackend,
    security: defaultSecurity,
    traffic: defaultTraffic,
    transforms: [],
    selectedPluginIds: new Set<string>(['plg_001', 'plg_002', 'plg_006', 'plg_008', 'plg_009', 'plg_011', 'plg_012', 'plg_013', 'plg_016', 'plg_017', 'plg_018']),
    isDraft: false,
    isPublishing: false,
  }),
}))
