import { useState, useCallback } from 'react'
import type { User } from '../types/ticket'
import { listUsers } from '../services/ticketService'
import { useRequest } from './useRequest'
import { ApiError } from '../services/api'

export type LoadStatus = 'loading' | 'success' | 'error'

export interface UseUsersResult {
  users: User[]
  selectedUserId: number | null
  status: LoadStatus
  error: string | null
  selectUser: (id: number) => void
  retry: () => void
}

export function useUsers(): UseUsersResult {
  const { data: users, error, status, reload } = useRequest<User[]>('users', (signal) => listUsers(signal), {
    keepPrevious: true,
  })

  const [selectedUserId, setSelectedUserId] = useState<number | null>(() => {
    // Derive the default from the first user without setState in an effect
    return users?.[0]?.id ?? null
  })

  const errorString = error instanceof ApiError ? error.detail : error ?? null

  const selectUser = useCallback((id: number) => {
    setSelectedUserId(id)
  }, [])

  const retry = useCallback(() => {
    reload()
  }, [reload])

  return { users: users ?? [], selectedUserId, status: status as LoadStatus, error: errorString, selectUser, retry }
}