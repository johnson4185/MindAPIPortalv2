'use client'

import { useCallback } from 'react'
import { usePublishStore } from '@/store/usePublishStore'
import { Upload, FileText } from 'lucide-react'
import type { ParsedSpec } from '@/types/spec.types'

export function Step1Upload() {
  const { parsedSpec, setParsedSpec } = usePublishStore()

  const handleFile = useCallback((file: File) => {
    // MOCK — swap with real spec parser
    const endpoints: ParsedSpec['endpoints'] = [
      { operationId: 'listUsers', path: '/users', method: 'GET', summary: 'List all users', tags: ['users'], parameters: [], responses: { '200': { description: 'Success' } } },
      { operationId: 'createUser', path: '/users', method: 'POST', summary: 'Create a user', tags: ['users'], parameters: [], responses: { '201': { description: 'Created' } } },
      { operationId: 'getUser', path: '/users/{id}', method: 'GET', summary: 'Get user by ID', tags: ['users'], parameters: [{ name: 'id', in: 'path', required: true, schema: {} }], responses: { '200': { description: 'Success' } } },
      { operationId: 'listPayments', path: '/payments', method: 'GET', summary: 'List payments', tags: ['payments'], parameters: [], responses: { '200': { description: 'Success' } } },
      { operationId: 'createPayment', path: '/payments', method: 'POST', summary: 'Create payment', tags: ['payments'], parameters: [], responses: { '201': { description: 'Created' } } },
      { operationId: 'listOrders', path: '/orders', method: 'GET', summary: 'List orders', tags: ['orders'], parameters: [], responses: { '200': { description: 'Success' } } },
      { operationId: 'createOrder', path: '/orders', method: 'POST', summary: 'Create order', tags: ['orders'], parameters: [], responses: { '201': { description: 'Created' } } },
    ]
    const mockParsed: ParsedSpec = {
      info: { title: file.name.replace(/\.(yaml|json|yml)$/, ''), version: '1.0.0', description: 'Parsed from uploaded spec' },
      servers: [{ url: 'https://api.example.com', description: 'Production' }],
      tags: ['payments', 'users', 'orders'],
      securitySchemes: [{ name: 'BearerAuth', type: 'http', scheme: 'bearer' }],
      endpoints,
    }
    setParsedSpec(mockParsed, file)
  }, [setParsedSpec])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }, [handleFile])

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-base font-bold text-db-text">Upload OpenAPI Spec</h2>
        <p className="text-sm text-db-text3 mt-1">Drag & drop or click to upload your OpenAPI 3.x specification (YAML or JSON)</p>
      </div>

      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        className="border-2 border-dashed border-db-border2 rounded-xl p-12 flex flex-col items-center justify-center text-center hover:border-db-red hover:bg-db-red-dim/30 transition-all cursor-pointer"
        onClick={() => {
          const input = document.createElement('input')
          input.type = 'file'
          input.accept = '.yaml,.yml,.json'
          input.onchange = (e) => {
            const file = (e.target as HTMLInputElement).files?.[0]
            if (file) handleFile(file)
          }
          input.click()
        }}
      >
        <Upload size={32} className="text-db-text3 mb-3" />
        <p className="text-sm font-semibold text-db-text">Drop your spec file here</p>
        <p className="text-xs text-db-text3 mt-1">Supports .yaml, .yml, .json — OpenAPI 3.0+</p>
      </div>

      {parsedSpec && (
        <div className="bg-db-bg3 border border-db-border rounded-xl p-4 animate-fade-up">
          <div className="flex items-center gap-2 mb-2">
            <FileText size={16} className="text-db-green" />
            <span className="text-sm font-bold text-db-text">{parsedSpec.info.title}</span>
            <span className="text-xs text-db-text3">v{parsedSpec.info.version}</span>
          </div>
          <p className="text-xs text-db-text2 mb-2">{parsedSpec.info.description}</p>
          <div className="flex gap-3 text-xs text-db-text3">
            <span>{parsedSpec.endpoints.length} endpoints</span>
            <span>{parsedSpec.tags.length} tags</span>
            <span>{parsedSpec.servers.length} servers</span>
          </div>
        </div>
      )}
    </div>
  )
}
