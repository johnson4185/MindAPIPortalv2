'use client'
import { useState, useCallback } from 'react'
import type { ParsedSpec } from '@/types/spec.types'
import { parseOpenApiSpec } from '@/lib/utils/specParser'
import yaml from 'js-yaml'

export function useSpecParser() {
  const [spec, setSpec] = useState<ParsedSpec | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const parseFile = useCallback(async (file: File) => {
    setLoading(true)
    setError(null)
    try {
      const text = await file.text()
      // Normalise YAML → JSON string so parseOpenApiSpec can handle both
      let jsonContent = text
      if (file.name.endsWith('.yaml') || file.name.endsWith('.yml')) {
        const parsed = yaml.load(text)
        jsonContent = JSON.stringify(parsed)
      }
      const result = parseOpenApiSpec(jsonContent)
      setSpec(result)
      return result
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to parse spec file'
      setError(msg)
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  return { spec, loading, error, parseFile }
}
