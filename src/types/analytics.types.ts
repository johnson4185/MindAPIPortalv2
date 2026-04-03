export interface TrafficDataPoint {
  day: string
  requests: number
  errors: number
}

export interface HourlyDataPoint {
  hour: number
  requests: number
  p95: number
}

export interface StatusBreakdown {
  status: string
  count: number
  color: string
}

export interface TopApi {
  name: string
  rpm: number
  pct: number
}

export interface TopEndpoint {
  path: string
  method: string
  requests: string
  avgLatency: number
  errorRate: number
  p99: number
}

export interface TrafficData {
  weekly: TrafficDataPoint[]
  latencyPercentiles: {
    p50: number[]
    p95: number[]
    p99: number[]
  }
  statusBreakdown: StatusBreakdown[]
  topApis: TopApi[]
  hourly: HourlyDataPoint[]
}
