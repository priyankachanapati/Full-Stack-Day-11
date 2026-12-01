import { useState, type FormEvent } from 'react'
import { ApiError } from '../services/api'
import type { NewTask } from '../types/task'

interface TaskFormProps {
  onCreate: (task: NewTask) => Promise<void>
}

export function TaskForm({ onCreate }: TaskFormProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [titleError, setTitleError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (saving) return
    const trimmed = title.trim()
    setError(null)
    setTitleError(trimmed.length < 3 ? 'Title needs at least 3 characters.' : null)
    if (trimmed.length < 3) return
    setSaving(true)
    try {
      await onCreate({ title: trimmed, description: description.trim() })
      setTitle('')
      setDescription('')
    } catch (cause) {
      if (cause instanceof ApiError && cause.fields.title) setTitleError(cause.fields.title)
      setError(cause instanceof Error ? cause.message : 'The task could not be saved.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate aria-label="New task">
      <label htmlFor="title">Title</label>
      <input
        id="title"
        value={title}
        maxLength={100}
        onChange={(e) => setTitle(e.target.value)}
        aria-invalid={titleError !== null}
        aria-describedby={titleError ? 'title-error' : undefined}
      />
      {titleError && <p id="title-error" className="field-error">{titleError}</p>}
      <label htmlFor="description">Description (optional)</label>
      <textarea id="description" value={description} maxLength={500} onChange={(e) => setDescription(e.target.value)} />
      {error && <p role="alert" className="field-error">{error}</p>}
      <button type="submit" disabled={saving}>{saving ? 'Adding…' : 'Add task'}</button>
    </form>
  )
}
