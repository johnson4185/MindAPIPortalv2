'use client'

import { usePublishStore } from '@/store/usePublishStore'
import { MethodPill } from '@/components/shared/MethodPill'
import { Button } from '@/components/ui/Button'
import { Square, CheckSquare } from 'lucide-react'

export function Step2Endpoints() {
  const { parsedSpec, selectedEndpointIds, toggleEndpoint, selectAllEndpoints, deselectAllEndpoints } = usePublishStore()
  const endpoints = parsedSpec?.endpoints ?? []
  const tags = [...new Set(endpoints.flatMap((e) => e.tags))]
  const allSelected = endpoints.length > 0 && selectedEndpointIds.size === endpoints.length

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-db-text">Select Endpoints</h2>
          <p className="text-sm text-db-text3 mt-1">{selectedEndpointIds.size} of {endpoints.length} selected</p>
        </div>
        <Button variant="ghost" size="sm" onClick={allSelected ? deselectAllEndpoints : selectAllEndpoints}>
          {allSelected ? 'Deselect All' : 'Select All'}
        </Button>
      </div>

      {tags.map((tag) => (
        <div key={tag} className="space-y-1.5">
          <div className="text-xs font-bold tracking-wider uppercase text-db-text3 px-1">{tag}</div>
          {endpoints.filter((e) => e.tags.includes(tag)).map((ep) => {
            const isSelected = selectedEndpointIds.has(ep.operationId)
            return (
              <button
                key={ep.operationId}
                onClick={() => toggleEndpoint(ep.operationId)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg border transition-all text-left ${
                  isSelected
                    ? 'bg-db-red-dim/40 border-[rgba(255,54,33,0.3)]'
                    : 'bg-db-bg3 border-db-border hover:border-db-border2'
                }`}
              >
                {isSelected ? (
                  <CheckSquare size={15} className="text-db-red2 shrink-0" />
                ) : (
                  <Square size={15} className="text-db-text3 shrink-0" />
                )}
                <MethodPill method={ep.method} />
                <span className="text-sm font-mono text-db-text flex-1">{ep.path}</span>
                <span className="text-xs text-db-text3">{ep.summary}</span>
              </button>
            )
          })}
        </div>
      ))}

      {endpoints.length === 0 && (
        <div className="text-center py-12 text-sm text-db-text3">Upload a spec file first to see endpoints</div>
      )}
    </div>
  )
}
