export const mockTrafficData = {
  weekly: [
    { day: 'Mon', requests: 1800000, errors: 18000 },
    { day: 'Tue', requests: 2100000, errors: 16800 },
    { day: 'Wed', requests: 1900000, errors: 22800 },
    { day: 'Thu', requests: 2400000, errors: 19200 },
    { day: 'Fri', requests: 2600000, errors: 26000 },
    { day: 'Sat', requests: 1400000, errors: 9800 },
    { day: 'Sun', requests: 2400000, errors: 14400 },
  ],
  latencyPercentiles: {
    p50: [45, 52, 48, 61, 55, 42, 58],
    p95: [98, 115, 108, 142, 120, 95, 138],
    p99: [180, 220, 195, 260, 210, 170, 250],
  },
  statusBreakdown: [
    { status: '2xx', count: 16668000, fill: '#16A34A' },
    { status: '4xx', count: 128000,   fill: '#D97706' },
    { status: '5xx', count: 14000,    fill: '#DC2626' },
  ],
  topApis: [
    { name: 'AuthGateway', rpm: 28900, pct: 82 },
    { name: 'UserService', rpm: 12400, pct: 65 },
    { name: 'SearchAPI', rpm: 6700, pct: 44 },
    { name: 'PaymentService', rpm: 4821, pct: 32 },
    { name: 'OrderAPI', rpm: 3200, pct: 21 },
  ],
  hourly: Array.from({ length: 24 }, (_, h) => ({
    hour: h,
    requests: Math.floor(50000 + Math.random() * 150000),
    p95: Math.floor(80 + Math.random() * 120),
  })),
}

export const mockTopEndpoints = [
  { path: '/api/v2/auth/token', method: 'POST', requests: '8.4M', avgLatency: 28, errorRate: 0.1, p99: 95 },
  { path: '/api/v3/users/{id}', method: 'GET', requests: '3.2M', avgLatency: 42, errorRate: 0.3, p99: 180 },
  { path: '/api/v2/payments', method: 'POST', requests: '2.1M', avgLatency: 138, errorRate: 0.8, p99: 420 },
  { path: '/api/v1/orders', method: 'GET', requests: '1.8M', avgLatency: 65, errorRate: 1.2, p99: 240 },
  { path: '/api/v2/search', method: 'GET', requests: '890K', avgLatency: 95, errorRate: 0.4, p99: 310 },
]
