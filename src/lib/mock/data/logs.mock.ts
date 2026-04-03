const paths = [
  '/api/v2/payments',
  '/api/v2/payments/{id}',
  '/api/v3/users/{id}',
  '/api/v2/auth/token',
  '/api/v1/orders',
  '/api/v2/search',
  '/api/v2/refunds',
  '/api/v2/inventory/check',
]

const methods = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'] as const
const consumers = ['MobileApp-iOS', 'WebFrontend', 'DataPipeline', 'MobileApp-Android', 'ReportingBot', 'ExternalPartner']
const statuses = [200, 200, 200, 200, 200, 201, 204, 304, 400, 401, 403, 404, 429, 500, 502, 503]

export function generateLogLine() {
  const now = new Date()
  const time = now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })
  const method = methods[Math.floor(Math.random() * methods.length)]
  const path = paths[Math.floor(Math.random() * paths.length)]
  const consumer = consumers[Math.floor(Math.random() * consumers.length)]
  const status = statuses[Math.floor(Math.random() * statuses.length)]
  const latency = Math.floor(10 + Math.random() * 400)
  return { time, method, path, consumer, latency, status }
}

export type LogLine = ReturnType<typeof generateLogLine>
