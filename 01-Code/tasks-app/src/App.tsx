import { TaskForm } from './components/TaskForm'
import { TaskList } from './components/TaskList'
import { useTasks } from './hooks/useTasks'

export default function App() {
  const { tasks, state, reload, add } = useTasks()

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
        {state.kind === 'ready' && tasks.length > 0 && <TaskList tasks={tasks} />}
      </section>
    </main>
  )
}
