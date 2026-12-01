import { useMemo, useState } from 'react'
import { TaskFilters, type TaskFilter } from './components/TaskFilters'
import { TaskForm } from './components/TaskForm'
import { TaskList } from './components/TaskList'
import { useTasks } from './hooks/useTasks'

export default function App() {
  const { tasks, state, reload, add, toggle } = useTasks()
  const [filter, setFilter] = useState<TaskFilter>('all')
  const [query, setQuery] = useState('')

  const visibleTasks = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return tasks.filter((task) => {
      if (filter === 'open' && task.completed) return false
      if (filter === 'completed' && !task.completed) return false
      if (!normalizedQuery) return true
      return (
        task.title.toLowerCase().includes(normalizedQuery) ||
        task.description.toLowerCase().includes(normalizedQuery)
      )
    })
  }, [tasks, filter, query])

  return (
    <main>
      <h1>Tasks</h1>
      <TaskForm onCreate={add} />
      <section aria-labelledby="list-heading">
        <h2 id="list-heading">Task list</h2>
        {state.kind === 'loading' && <output>Loading tasks…</output>}
        {state.kind === 'error' && (
          <div role="alert" className="error-box">
            <p>{state.message}</p>
            <button type="button" onClick={reload}>Try again</button>
          </div>
        )}
        {state.kind === 'ready' && tasks.length === 0 && <p>No tasks yet. Add the first one above.</p>}
        {state.kind === 'ready' && tasks.length > 0 && (
          <>
            <TaskFilters
              filter={filter}
              onFilterChange={setFilter}
              query={query}
              onQueryChange={setQuery}
            />
            <output>{visibleTasks.length} of {tasks.length} tasks shown</output>
            {visibleTasks.length === 0 ? (
              <p>No matching tasks.</p>
            ) : (
              <TaskList tasks={visibleTasks} onToggle={toggle} />
            )}
          </>
        )}
      </section>
    </main>
  )
}
