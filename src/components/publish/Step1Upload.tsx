'use client'

import { useCallback, useState } from 'react'
import { usePublishStore } from '@/store/usePublishStore'
import { useSpecParser } from '@/hooks/useSpecParser'
import { Upload, FileText, AlertCircle, Loader2 } from 'lucide-react'

export function Step1Upload() {
  const { parsedSpec, setParsedSpec } = usePublishStore()
  const { loading, error, parseFile } = useSpecParser()
  const [dragging, setDragging] = useState(false)

  const handleFile = useCallback(async (file: File) => {
    const result = await parseFile(file)
    if (result) setParsedSpec(result, file)
  }, [parseFile, setParsedSpec])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }, [handleFile])

  const handleClick = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.yaml,.yml,.json'
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (file) handleFile(file)
    }
    input.click()
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-base font-bold text-db-text">Upload OpenAPI Spec</h2>
        <p className="text-sm text-db-text3 mt-1">Drag &amp; drop or click to upload your OpenAPI 3.x specification (YAML or JSON)</p>
      </div>

      <div
        onDrop={handleDrop}
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onClick={handleClick}
        className={`border-2 border-dashed rounded-xl p-12 flex flex-col items-center justify-center text-center transition-all cursor-pointer ${
          dragging
            ? 'border-db-red bg-db-red-dim scale-[1.01]'
            : 'border-db-border2 hover:border-db-red hover:bg-db-red-dim/30'
        }`}
      >
        {loading ? (
          <>
            <Loader2 size={32} className="text-db-red mb-3 animate-spin" />
            <p className="text-sm font-bold text-db-text">Parsing specification...</p>
            <p className="text-xs text-db-text3 mt-1">Reading endpoints, schemas and security</p>
          </>
        ) : (
          <>
            <Upload size={32} className="text-db-text3 mb-3" />
            <p className="text-sm font-bold text-db-text">Drop your spec file here</p>
            <p className="text-xs text-db-text3 mt-1">Supports .yaml, .yml, .json — OpenAPI 3.0+</p>
          </>
        )}
      </div>

      {error && (
        <div className="flex items-start gap-3 bg-[rgba(220,38,38,0.07)] border border-[rgba(220,38,38,0.18)] rounded-xl px-4 py-3 animate-fade-up">
          <AlertCircle size={16} className="text-[#DC2626] shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-bold text-[#DC2626]">Parse error</div>
            <div className="text-xs text-db-text2 mt-0.5">{error}</div>
          </div>
        </div>
      )}

      {parsedSpec && !loading && (
        <div className="bg-db-bg3 border border-db-border rounded-xl p-4 animate-fade-up">
          <div className="flex items-center gap-2 mb-3">
            <FileText size={16} className="text-db-green" />
            <span className="text-sm font-bold text-db-text">{parsedSpec.info.title}</span>
            <span className="text-xs font-mono text-db-text3 bg-db-bg4 px-1.5 py-0.5 rounded">v{parsedSpec.info.version}</span>
          </div>
          {parsedSpec.info.description && (
            <p className="text-xs text-db-text2 mb-3">{parsedSpec.info.description}</p>
          )}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Endpoints', value: parsedSpec.endpoints.length },
              { label: 'Tags', value: parsedSpec.tags.length },
              { label: 'Servers', value: parsedSpec.servers.length },
            ].map((s) => (
              <div key={s.label} className="bg-db-bg2 border border-db-border rounded-lg px-3 py-2 text-center">
                <div className="text-lg font-black text-db-red">{s.value}</div>
                <div className="text-xs text-db-text3">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
