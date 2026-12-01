import { useState, useEffect, useCallback } from 'react'
import { ApiError } from '../services/api'

export interface UseRequestOptions {
  keepPrevious?: boolean
}

export function useRequest<T>(
  key: string,
  load: (signal: AbortSignal) => Promise<T>,
  options: UseRequestOptions = {}
) {
  const [attempt, setAttempt] = useState(0)
  const [settled, setSettled] = useState<{ requestKey: string; data: T | undefined; error: ApiError | null } | null>(null)

  const requestKey = `${key}#${attempt}`

  const isCurrent = settled !== null && settled.requestKey === requestKey

  const status = isCurrent ? (settled.error !== null ? 'error' : 'success') : 'loading'

  const data = isCurrent || options.keepPrevious ? settled?.data : undefined

  const error = isCurrent ? settled.error : null

  useEffect(() => {
    let active = true

    const abortController = new AbortController()
    const signal = abortController.signal

    load(signal)
      .then((result: T) => {
        if (!active) return
        setSettled({
          requestKey: requestKey,
          data: result,
          error: null,
        })
      })
      .catch((cause: unknown) => {
        if (!active) return
        const apiError = cause instanceof ApiError ? cause : new ApiError({ status: 0, title: 'Error', detail: String(cause), fieldErrors: {} })
        setSettled({
          requestKey: requestKey,
          data: options.keepPrevious ? (settled?.data) : undefined,
          error: apiError,
        })
      })

    return () => {
      active = false
      abortController.abort()
    }
  }, [load, requestKey, options.keepPrevious, settled])

  const reload = useCallback(() => {
    setAttempt((a: number) => a + 1)
  }, [])

  return { status, data, error, reload }
}