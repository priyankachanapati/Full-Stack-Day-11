import type { Task } from '../types/task'
import { TaskCard } from './TaskCard'

interface TaskListProps {
  tasks: Task[]
  onToggle: (id: number, completed: boolean) => Promise<void> | void
}

export function TaskList({ tasks, onToggle }: TaskListProps) {
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li key={task.id}>
          <TaskCard task={task} onToggle={onToggle} />
        </li>
      ))}
    </ul>
  )
}
