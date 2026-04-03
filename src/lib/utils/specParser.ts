import type { ParsedSpec } from '@/types/spec.types'

interface OpenApiOperation {
  operationId?: string
  summary?: string
  description?: string
  tags?: string[]
  deprecated?: boolean
  parameters?: OpenApiParameter[]
  requestBody?: { required?: boolean; content?: Record<string, { schema?: object }> }
  responses?: Record<string, { description?: string; content?: Record<string, { schema?: object }> }>
  security?: Record<string, string[]>[]
}

interface OpenApiParameter {
  name: string
  in: string
  required?: boolean
  schema?: object
  description?: string
}

interface OpenApiSecurityScheme {
  type: string
  scheme?: string
  in?: string
  name?: string
}

interface OpenApiSpec {
  info?: { title?: string; version?: string; description?: string; contact?: unknown }
  servers?: { url: string; description?: string }[]
  tags?: (string | { name: string })[]
  paths?: Record<string, Record<string, OpenApiOperation>>
  components?: { securitySchemes?: Record<string, OpenApiSecurityScheme> }
}

export function parseOpenApiSpec(content: string): ParsedSpec {
  let spec: OpenApiSpec
  try {
    spec = JSON.parse(content) as OpenApiSpec
  } catch {
    // If not valid JSON, attempt basic YAML-like parsing (js-yaml can be loaded dynamically if needed)
    throw new Error('Invalid JSON. Install js-yaml for YAML support.')
  }

  const endpoints = []
  const paths = spec.paths || {}
  
  for (const [path, methods] of Object.entries(paths)) {
    for (const [method, op] of Object.entries(methods)) {
      if (['get', 'post', 'put', 'delete', 'patch', 'head', 'options'].includes(method)) {
        endpoints.push({
          operationId: op.operationId || `${method}_${path.replace(/\//g, '_')}`,
          path,
          method: method.toUpperCase() as ParsedSpec['endpoints'][0]['method'],
          summary: op.summary || '',
          description: op.description,
          tags: op.tags || [],
          deprecated: op.deprecated,
          parameters: (op.parameters || []).map((p: OpenApiParameter) => ({
            name: p.name,
            in: p.in as 'header' | 'query' | 'cookie' | 'path',
            required: p.required || false,
            schema: p.schema || {},
            description: p.description,
          })),
          requestBody: op.requestBody ? {
            required: op.requestBody.required || false,
            contentType: Object.keys(op.requestBody.content || {})[0] || 'application/json',
            schema: (Object.values(op.requestBody.content || {})[0] as object | undefined) || {},
          } : undefined,
          responses: Object.fromEntries(
            Object.entries(op.responses || {}).map(([code, res]) => [
              code,
              { description: res.description || '', contentType: Object.keys(res.content || {})[0], schema: (Object.values(res.content || {})[0] as object | undefined) }
            ])
          ),
          security: op.security?.map((s: Record<string, string[]>) => Object.keys(s)[0]),
        })
      }
    }
  }

  const securitySchemes = Object.entries(spec.components?.securitySchemes || {}).map(
    ([name, scheme]) => ({
      name,
      type: scheme.type as ParsedSpec['securitySchemes'][0]['type'],
      scheme: scheme.scheme,
      in: scheme.in as ParsedSpec['securitySchemes'][0]['in'],
      headerName: scheme.name,
    })
  )

  return {
    info: {
      title: spec.info?.title || 'Unknown',
      version: spec.info?.version || '0.0.0',
      description: spec.info?.description,
      contact: spec.info?.contact as ParsedSpec['info']['contact'],
    },
    servers: (spec.servers || []).map((s) => ({ url: s.url, description: s.description })),
    tags: (spec.tags || []).map((t) => (typeof t === 'string' ? t : t.name)),
    securitySchemes,
    endpoints,
  }
}
