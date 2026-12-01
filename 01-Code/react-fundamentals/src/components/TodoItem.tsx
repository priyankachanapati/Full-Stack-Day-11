import type { Todo } from '../types'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: string) => void
  onRemove: (id: string) => void
}

export function TodoItem({ todo, onToggle, onRemove }: TodoItemProps) {
  return (
    <li className="row">
      <label className={todo.done ? 'done' : undefined}>
        <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />
        {todo.title}
      </label>
      <button type="button" onClick={() => onRemove(todo.id)} aria-label={`Remove ${todo.title}`}>Remove</button>
    </li>
  )
}
