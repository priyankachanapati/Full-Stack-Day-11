import type { NewTask, Task } from '../types/task'
import { request } from './api'

export const fetchTasks = (signal?: AbortSignal) => request<Task[]>('/tasks?limit=100', { signal })

export const createTask = (task: NewTask) =>
  request<Task>('/tasks', { method: 'POST', body: JSON.stringify(task) })

export const setCompleted = (id: number, completed: boolean) =>
  request<Task>(`/tasks/${id}`, { method: 'PATCH', body: JSON.stringify({ completed }) })
