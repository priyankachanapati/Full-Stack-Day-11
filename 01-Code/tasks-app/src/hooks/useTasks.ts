import { useCallback, useEffect, useState } from 'react'
import { createTask, fetchTasks, setCompleted } from '../services/taskService'
import type { NewTask, Task } from '../types/task'

type LoadState = { kind: 'loading' } | { kind: 'error'; message: string } | { kind: 'ready' }

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [state, setState] = useState<LoadState>({ kind: 'loading' })

  const onLoaded = useCallback((loaded: Task[]) => {
    setTasks(loaded)
    setState({ kind: 'ready' })
  }, [])

  const onFailed = useCallback((error: Error) => setState({ kind: 'error', message: error.message }), [])

  useEffect(() => {
    const controller = new AbortController()
    fetchTasks(controller.signal).then(onLoaded, (error: Error) => {
      if (!controller.signal.aborted) onFailed(error)
    })
    return () => controller.abort()
  }, [onLoaded, onFailed])

  const reload = useCallback(() => {
    setState({ kind: 'loading' })
    fetchTasks().then(onLoaded, onFailed)
  }, [onLoaded, onFailed])

  const add = useCallback(async (task: NewTask) => {
    const created = await createTask(task)
    setTasks((all) => [...all, created])
  }, [])

  const toggle = useCallback(async (id: number, completed: boolean) => {
    const updated = await setCompleted(id, completed)
    setTasks((all) => all.map((task) => (task.id === id ? updated : task)))
  }, [])

  return { tasks, state, reload, add, toggle }
}
