'use client'
import { useState, useEffect, useCallback, useRef } from 'react'
import { generateLogLine, type LogLine } from '@/lib/mock/data/logs.mock'

export function useLiveLogs(maxLines = 150) {
  const [logs, setLogs] = useState<LogLine[]>([])
  const [paused, setPaused] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const start = useCallback(() => {
    if (intervalRef.current) return
    intervalRef.current = setInterval(() => {
      setLogs(prev => {
        const next = [generateLogLine(), ...prev]
        return next.slice(0, maxLines)
      })
    }, 500)
  }, [maxLines])

  const stop = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  const toggle = useCallback(() => {
    if (paused) {
      start()
      setPaused(false)
    } else {
      stop()
      setPaused(true)
    }
  }, [paused, start, stop])

  useEffect(() => {
    start()
    return stop
  }, [start, stop])

  return { logs, paused, toggle }
}
