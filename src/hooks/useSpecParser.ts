'use client'
import { useState, useCallback } from 'react'
import type { ParsedSpec } from '@/types/spec.types'
import { mockParsedSpec } from '@/lib/mock/data/spec.mock'

export function useSpecParser() {
  const [spec, setSpec] = useState<ParsedSpec | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const parseFile = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      // MOCK — simulate parsing delay then return mock spec
      await new Promise(r => setTimeout(r, 1200))
      setSpec(mockParsedSpec)
      return mockParsedSpec
    } catch {
      setError('Failed to parse spec file')
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  return { spec, loading, error, parseFile }
}
