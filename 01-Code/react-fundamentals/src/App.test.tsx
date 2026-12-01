import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

beforeEach(() => localStorage.clear())

test('each counter keeps its own state and uses its step prop', async () => {
  render(<App />)
  const pages = within(screen.getByRole('region', { name: 'Pages read' }))
  await userEvent.click(pages.getByRole('button', { name: 'Add 5' }))
  expect(pages.getByText('Count: 5')).toBeVisible()
  expect(within(screen.getByRole('region', { name: 'Coffee counter' })).getByText('Count: 0')).toBeVisible()
  await userEvent.click(pages.getByRole('button', { name: 'Reset' }))
  expect(pages.getByText('Count: 0')).toBeVisible()
})

test('adds, completes and removes to-dos', async () => {
  render(<App />)
  expect(screen.getByText('No to-dos yet.')).toBeVisible()
  expect(screen.getByRole('button', { name: 'Add' })).toBeDisabled()
  await userEvent.type(screen.getByLabelText('New to-do'), 'Learn props{Enter}')
  await userEvent.type(screen.getByLabelText('New to-do'), 'Learn state{Enter}')
  expect(screen.getAllByRole('listitem')).toHaveLength(2)
  await userEvent.click(screen.getByRole('checkbox', { name: 'Learn props' }))
  expect(screen.getByRole('heading', { name: 'To-dos (1 open)' })).toBeVisible()
  await userEvent.click(screen.getByRole('button', { name: 'Remove Learn props' }))
  expect(screen.queryByText('Learn props')).not.toBeInTheDocument()
})

test('the effect saves to-dos so a new mount shows them', async () => {
  const first = render(<App />)
  await userEvent.type(screen.getByLabelText('New to-do'), 'Persist me{Enter}')
  first.unmount()
  render(<App />)
  expect(screen.getByText('Persist me')).toBeVisible()
})
