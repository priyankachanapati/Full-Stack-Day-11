import type { Task } from '../types/task'

interface TaskListProps {
  tasks: Task[]
}

export function TaskList({ tasks }: TaskListProps) {
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li key={task.id}>
          <strong>{task.title}</strong>
          {task.description && <p>{task.description}</p>}
        </li>
      ))}
    </ul>
  )
}
