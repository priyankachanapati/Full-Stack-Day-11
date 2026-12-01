import { useState, type FormEvent } from 'react'

interface TodoFormProps {
  onAdd: (title: string) => void
}

export function TodoForm({ onAdd }: TodoFormProps) {
  const [title, setTitle] = useState('')
  const trimmed = title.trim()

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!trimmed) return
    onAdd(trimmed)
    setTitle('')
  }

  return (
    <form onSubmit={handleSubmit} className="row">
      <label htmlFor="todo-title">New to-do</label>
      <input id="todo-title" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={80} />
      <button type="submit" disabled={!trimmed}>Add</button>
    </form>
  )
}
