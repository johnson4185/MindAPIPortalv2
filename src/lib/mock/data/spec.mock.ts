import type { ParsedSpec } from '@/types/spec.types'

export const mockParsedSpec: ParsedSpec = {
  info: {
    title: 'Payment Processing API',
    version: '2.1.0',
    description: 'Handles payments, refunds, and transaction history',
    contact: { name: 'Platform Team', email: 'platform@mindapi.io' }
  },
  servers: [
    { url: 'https://api.mindapi.io/v2', description: 'Production' },
    { url: 'https://staging-api.mindapi.io/v2', description: 'Staging' },
  ],
  tags: ['payments', 'refunds', 'transactions', 'webhooks', 'reports', 'health'],
  securitySchemes: [
    { name: 'BearerAuth', type: 'http', scheme: 'bearer' },
    { name: 'ApiKeyAuth', type: 'apiKey', in: 'header', headerName: 'X-API-Key' },
  ],
  endpoints: [
    { operationId: 'listPayments', path: '/payments', method: 'GET', summary: 'List all payments', tags: ['payments'], parameters: [{ name: 'page', in: 'query', required: false, schema: { type: 'integer' }, description: 'Page number' }, { name: 'limit', in: 'query', required: false, schema: { type: 'integer' }, description: 'Items per page' }], responses: { '200': { description: 'Successful response' } }, security: ['BearerAuth'] },
    { operationId: 'createPayment', path: '/payments', method: 'POST', summary: 'Create a payment', tags: ['payments'], parameters: [], requestBody: { required: true, contentType: 'application/json', schema: {} }, responses: { '201': { description: 'Payment created' }, '400': { description: 'Invalid request' } }, security: ['BearerAuth'] },
    { operationId: 'getPayment', path: '/payments/{id}', method: 'GET', summary: 'Get payment by ID', tags: ['payments'], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' }, description: 'Payment ID' }], responses: { '200': { description: 'Payment object' }, '404': { description: 'Not found' } }, security: ['BearerAuth'] },
    { operationId: 'updatePayment', path: '/payments/{id}', method: 'PUT', summary: 'Update payment', tags: ['payments'], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' }, description: 'Payment ID' }], requestBody: { required: true, contentType: 'application/json', schema: {} }, responses: { '200': { description: 'Updated payment' } }, security: ['BearerAuth'] },
    { operationId: 'deletePayment', path: '/payments/{id}', method: 'DELETE', summary: 'Delete payment', tags: ['payments'], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' }, description: 'Payment ID' }], responses: { '204': { description: 'Deleted' } }, security: ['BearerAuth'] },
    { operationId: 'capturePayment', path: '/payments/{id}/capture', method: 'POST', summary: 'Capture authorized payment', tags: ['payments'], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' }, description: 'Payment ID' }], responses: { '200': { description: 'Captured' } }, security: ['BearerAuth'] },
    { operationId: 'voidPayment', path: '/payments/{id}/void', method: 'POST', summary: 'Void a payment', tags: ['payments'], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' }, description: 'Payment ID' }], responses: { '200': { description: 'Voided' } }, security: ['BearerAuth'] },
    { operationId: 'batchPayments', path: '/payments/batch', method: 'POST', summary: 'Batch payment processing', tags: ['payments'], parameters: [], requestBody: { required: true, contentType: 'application/json', schema: {} }, responses: { '202': { description: 'Batch accepted' } }, security: ['BearerAuth'] },
    { operationId: 'listRefunds', path: '/refunds', method: 'GET', summary: 'List all refunds', tags: ['refunds'], parameters: [], responses: { '200': { description: 'Refund list' } }, security: ['BearerAuth'] },
    { operationId: 'createRefund', path: '/refunds', method: 'POST', summary: 'Create a refund', tags: ['refunds'], parameters: [], requestBody: { required: true, contentType: 'application/json', schema: {} }, responses: { '201': { description: 'Refund created' } }, security: ['BearerAuth'] },
    { operationId: 'getRefund', path: '/refunds/{id}', method: 'GET', summary: 'Get refund by ID', tags: ['refunds'], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' }, description: 'Refund ID' }], responses: { '200': { description: 'Refund object' } }, security: ['BearerAuth'] },
    { operationId: 'listTransactions', path: '/transactions', method: 'GET', summary: 'List transactions', tags: ['transactions'], parameters: [], responses: { '200': { description: 'Transaction list' } }, security: ['BearerAuth'] },
    { operationId: 'getTransaction', path: '/transactions/{id}', method: 'GET', summary: 'Get transaction', tags: ['transactions'], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' }, description: 'Transaction ID' }], responses: { '200': { description: 'Transaction object' } }, security: ['BearerAuth'] },
    { operationId: 'exportTransactions', path: '/transactions/export', method: 'GET', summary: 'Export transactions CSV', tags: ['transactions'], parameters: [], responses: { '200': { description: 'CSV file' } }, security: ['BearerAuth'] },
    { operationId: 'listWebhooks', path: '/webhooks', method: 'GET', summary: 'List webhooks', tags: ['webhooks'], parameters: [], responses: { '200': { description: 'Webhook list' } }, security: ['BearerAuth'] },
    { operationId: 'registerWebhook', path: '/webhooks', method: 'POST', summary: 'Register a webhook', tags: ['webhooks'], parameters: [], requestBody: { required: true, contentType: 'application/json', schema: {} }, responses: { '201': { description: 'Webhook registered' } }, security: ['BearerAuth'] },
    { operationId: 'deleteWebhook', path: '/webhooks/{id}', method: 'DELETE', summary: 'Remove webhook', tags: ['webhooks'], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' }, description: 'Webhook ID' }], responses: { '204': { description: 'Deleted' } }, security: ['BearerAuth'] },
    { operationId: 'summaryReport', path: '/reports/summary', method: 'GET', summary: 'Payment summary report', tags: ['reports'], parameters: [], responses: { '200': { description: 'Summary report' } }, security: ['BearerAuth'] },
    { operationId: 'revenueReport', path: '/reports/revenue', method: 'GET', summary: 'Revenue breakdown', tags: ['reports'], parameters: [], responses: { '200': { description: 'Revenue data' } }, security: ['BearerAuth'] },
    { operationId: 'customReport', path: '/reports/custom', method: 'POST', summary: 'Generate custom report', tags: ['reports'], parameters: [], requestBody: { required: true, contentType: 'application/json', schema: {} }, responses: { '200': { description: 'Custom report' } }, security: ['BearerAuth'] },
    { operationId: 'healthCheck', path: '/health', method: 'GET', summary: 'Health check', tags: ['health'], parameters: [], responses: { '200': { description: 'Healthy' } } },
    { operationId: 'deepHealthCheck', path: '/health/deep', method: 'GET', summary: 'Deep health check', tags: ['health'], parameters: [], responses: { '200': { description: 'All systems checked' } } },
    { operationId: 'metrics', path: '/metrics', method: 'GET', summary: 'Prometheus metrics', tags: ['health'], parameters: [], responses: { '200': { description: 'Metrics data' } } },
    { operationId: 'serviceStatus', path: '/status', method: 'GET', summary: 'Service status page', tags: ['health'], parameters: [], responses: { '200': { description: 'Status' } } },
  ]
}
