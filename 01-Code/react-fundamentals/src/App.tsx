import { useEffect, useState } from 'react'
import { Counter } from './components/Counter'
import { TodoForm } from './components/TodoForm'
import { TodoList } from './components/TodoList'
import { loadTodos, saveTodos } from './storage'
import type { Todo } from './types'

export default function App() {
  const [todos, setTodos] = useState<Todo[]>(loadTodos)
  const open = todos.filter((todo) => !todo.done).length

  // Effects synchronise with something outside React, here browser storage.
  useEffect(() => {
    saveTodos(todos)
  }, [todos])

  return (
    <main>
      <h1>React fundamentals</h1>
      <Counter label="Coffee counter" />
      <Counter label="Pages read" step={5} />
      <section aria-label="To-dos">
        <h2>To-dos ({open} open)</h2>
        <TodoForm onAdd={(title) => setTodos((all) => [...all, { id: crypto.randomUUID(), title, done: false }])} />
        <TodoList
          todos={todos}
          onToggle={(id) => setTodos((all) => all.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))}
          onRemove={(id) => setTodos((all) => all.filter((t) => t.id !== id))}
        />
      </section>
    </main>
  )
}
