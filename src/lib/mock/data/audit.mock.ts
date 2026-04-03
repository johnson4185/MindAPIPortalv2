export const mockAuditLog = [
  { id: 'aud_001', timestamp: '2024-12-29T14:32:00Z', user: 'Johnson Varghese', action: 'Published API', resource: 'PaymentService v2.1.0', details: 'Production' },
  { id: 'aud_002', timestamp: '2024-12-29T13:10:00Z', user: 'Arjun Reddy', action: 'Enabled Plugin', resource: 'Circuit Breaker · OrderAPI', details: 'Threshold: 50%' },
  { id: 'aud_003', timestamp: '2024-12-29T11:45:00Z', user: 'Johnson Varghese', action: 'Deprecated API', resource: 'NotificationSvc v1.0.0', details: 'Sunset: Jan 15' },
  { id: 'aud_004', timestamp: '2024-12-29T10:20:00Z', user: 'Priya Menon', action: 'Created Consumer', resource: 'ReportingBot', details: 'Subscribed to ReportingAPI' },
  { id: 'aud_005', timestamp: '2024-12-28T16:55:00Z', user: 'Johnson Varghese', action: 'Updated Rate Limit', resource: 'AuthGateway v4.1.0', details: '5000→10000/min' },
  { id: 'aud_006', timestamp: '2024-12-28T14:30:00Z', user: 'Arjun Reddy', action: 'Rotated Key', resource: 'ExternalPartner', details: 'PaymentService key' },
  { id: 'aud_007', timestamp: '2024-12-28T11:20:00Z', user: 'Johnson Varghese', action: 'Updated Config', resource: 'Kong Admin API', details: 'Changed timeout to 30s' },
  { id: 'aud_008', timestamp: '2024-12-27T16:00:00Z', user: 'Priya Menon', action: 'Created Draft', resource: 'ReportingAPI v1.5.0', details: 'Development env' },
]
