import { useState } from 'react'
import type { Task } from '../types/task'

interface TaskCardProps {
  task: Task
  onToggle: (id: number, completed: boolean) => Promise<void> | void
}

function formatDueDate(value: string): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(date)
}

export function TaskCard({ task, onToggle }: TaskCardProps) {
  const [pending, setPending] = useState(false)

  async function handleToggle() {
    if (pending) return
    setPending(true)
    try {
      await onToggle(task.id, !task.completed)
    } catch {
      // useTasks updates state on success; errors are surfaced by existing app flow where applicable.
    } finally {
      setPending(false)
    }
  }

  return (
    <article className={`task-card${task.completed ? ' task-card--completed' : ''}`}>
      <div className="task-card-main">
        <label className="task-card-toggle">
          <input
            type="checkbox"
            checked={task.completed}
            disabled={pending}
            onChange={handleToggle}
            aria-label={`Mark "${task.title}" ${task.completed ? 'open' : 'complete'}`}
          />
          <span className="task-card-title">{task.title}</span>
        </label>
        {task.description && <p className="task-card-description">{task.description}</p>}
      </div>
      <div className="task-card-meta">
        <span className={`task-status${task.completed ? ' is-completed' : ' is-open'}`}>
          {task.completed ? 'Completed' : 'Open'}
        </span>
        {task.due_date && <span className="task-due-date">Due: {formatDueDate(task.due_date)}</span>}
      </div>
    </article>
  )
}
