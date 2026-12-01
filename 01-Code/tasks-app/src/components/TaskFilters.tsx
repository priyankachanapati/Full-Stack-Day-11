export type TaskFilter = 'all' | 'open' | 'completed'

interface TaskFiltersProps {
  filter: TaskFilter
  onFilterChange: (filter: TaskFilter) => void
  query: string
  onQueryChange: (query: string) => void
}

const filters: { value: TaskFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'open', label: 'Open' },
  { value: 'completed', label: 'Completed' },
]

export function TaskFilters({ filter, onFilterChange, query, onQueryChange }: TaskFiltersProps) {
  return (
    <div className="task-filters">
      <div className="task-filters-search">
        <label htmlFor="task-search">Search tasks</label>
        <input
          id="task-search"
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search by title or description"
        />
      </div>
      <fieldset className="task-filters-group">
        <legend>Filter tasks</legend>
        {filters.map((option) => (
          <button
            key={option.value}
            type="button"
            className="filter-btn"
            aria-pressed={filter === option.value}
            onClick={() => onFilterChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </fieldset>
    </div>
  )
}
