import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TaskCard } from './TaskCard'
import type { Task } from '../types/task'

const task = (overrides: Partial<Task> = {}): Task => ({
  id: 1,
  title: 'Buy milk',
  description: '',
  completed: false,
  due_date: null,
  ...overrides,
})

test('failed toggle shows the alert and keeps focus on the checkbox', async () => {
  const user = userEvent.setup()
  const onToggle = vi.fn().mockRejectedValue(new Error('boom'))

  render(<TaskCard task={task()} onToggle={onToggle} />)

  const checkbox = screen.getByRole('checkbox', { name: 'Buy milk' })
  await user.click(checkbox)

  expect(await screen.findByRole('alert')).toHaveTextContent('Could not update task.')
  expect(checkbox).toHaveFocus()
})

test('due date 2026-12-05 shows day 5', () => {
  render(<TaskCard task={task({ due_date: '2026-12-05' })} onToggle={vi.fn()} />)

  expect(screen.getByText(/Due:/)).toHaveTextContent(/\b5\b/)
})

test('checkbox name is the title', () => {
  render(<TaskCard task={task({ title: 'Ship release' })} onToggle={vi.fn()} />)

  expect(screen.getByRole('checkbox', { name: 'Ship release' })).toBeInTheDocument()
})
