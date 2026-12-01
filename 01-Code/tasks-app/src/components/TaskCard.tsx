import { memo, useState } from 'react'
import type { Task } from '../types/task'

interface TaskCardProps {
  task: Task
  onToggle: (id: number, completed: boolean) => Promise<void> | void
}

function formatDueDate(value: string): string {
  const [year, month, day] = value.split('-').map(Number)
  if (!year || !month || !day) return value
  const date = new Date(year, month - 1, day)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(date)
}

export const TaskCard = memo(function TaskCard({ task, onToggle }: TaskCardProps) {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleToggle() {
    if (pending) return
    setError(null)
    setPending(true)
    try {
      await onToggle(task.id, !task.completed)
    } catch {
      setError('Could not update task.')
    } finally {
      setPending(false)
    }
  }

  return (
    <article
      className={`task-card${task.completed ? ' task-card--completed' : ''}`}
      aria-busy={pending}
    >
      <div className="task-card-main">
        <label className="task-card-toggle">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={handleToggle}
          />
          <span className="task-card-title">{task.title}</span>
        </label>
        {task.description && <p className="task-card-description">{task.description}</p>}
        {error && <p role="alert" className="field-error">{error}</p>}
      </div>
      <div className="task-card-meta">
        {task.due_date && <span className="task-due-date">Due: {formatDueDate(task.due_date)}</span>}
        <span className={`task-status${task.completed ? ' is-completed' : ' is-open'}`}>
          {task.completed ? 'Completed' : 'Open'}
        </span>
      </div>
    </article>
  )
})
