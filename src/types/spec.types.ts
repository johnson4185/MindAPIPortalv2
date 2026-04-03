import type { HttpMethod } from './api.types'

export interface ParsedSpec {
  info: {
    title: string
    version: string
    description?: string
    contact?: { name: string; email: string }
  }
  servers: { url: string; description?: string }[]
  tags: string[]
  securitySchemes: {
    name: string
    type: 'apiKey' | 'http' | 'oauth2' | 'openIdConnect'
    scheme?: string
    in?: 'header' | 'query' | 'cookie'
    headerName?: string
  }[]
  endpoints: ParsedEndpoint[]
}

export interface ParsedEndpoint {
  operationId: string
  path: string
  method: HttpMethod
  summary: string
  description?: string
  tags: string[]
  deprecated?: boolean
  parameters: {
    name: string
    in: 'path' | 'query' | 'header' | 'cookie'
    required: boolean
    schema: object
    description?: string
  }[]
  requestBody?: {
    required: boolean
    contentType: string
    schema: object
  }
  responses: Record<string, { description: string; contentType?: string; schema?: object }>
  security?: string[]
}
