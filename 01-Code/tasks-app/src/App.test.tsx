import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'
import type { Task } from './types/task'

const task = (id: number, title: string, completed = false): Task => ({ id, title, description: '', completed, due_date: null })
const reply = (body: unknown, status = 200) => Promise.resolve(new Response(JSON.stringify(body), { status }))
let fetchMock: ReturnType<typeof vi.fn<typeof fetch>>

beforeEach(() => {
  vi.stubEnv('VITE_API_BASE_URL', 'http://api.test')
  fetchMock = vi.fn<typeof fetch>()
  vi.stubGlobal('fetch', fetchMock)
})
afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
})

test('shows loading, then the tasks from the configured API', async () => {
  fetchMock.mockImplementation(() => reply([task(1, 'Write report')]))
  render(<App />)
  expect(screen.getByRole('status')).toHaveTextContent('Loading')
  expect(await screen.findByText('Write report')).toBeVisible()
  expect(String(fetchMock.mock.calls[0]?.[0])).toMatch(/^http:\/\/api\.test\/tasks/)
})

test('shows the empty state', async () => {
  fetchMock.mockImplementation(() => reply([]))
  render(<App />)
  expect(await screen.findByText(/No tasks yet/)).toBeVisible()
})

test('shows an error when the API is down and recovers with Try again', async () => {
  fetchMock.mockRejectedValueOnce(new TypeError('Failed to fetch'))
  render(<App />)
  expect(await screen.findByRole('alert')).toHaveTextContent('Cannot reach the server')
  fetchMock.mockImplementation(() => reply([task(1, 'Back again')]))
  await userEvent.click(screen.getByRole('button', { name: 'Try again' }))
  expect(await screen.findByText('Back again')).toBeVisible()
})

test('posts JSON once and adds the new task to the list', async () => {
  let finish: (r: Response) => void = () => {}
  fetchMock.mockImplementation((_url, init) =>
    init?.method === 'POST' ? new Promise((resolve) => { finish = resolve }) : reply([]))
  render(<App />)
  await screen.findByText(/No tasks yet/)
  await userEvent.type(screen.getByLabelText('Title'), '  New task ')
  await userEvent.click(screen.getByRole('button', { name: 'Add task' }))
  expect(screen.getByRole('button', { name: 'Adding…' })).toBeDisabled()
  await userEvent.type(screen.getByLabelText('Title'), '{Enter}')
  finish(new Response(JSON.stringify(task(7, 'New task')), { status: 201 }))
  expect(within(await screen.findByRole('list')).getByText('New task')).toBeVisible()
  const posts = fetchMock.mock.calls.filter(([, init]) => init?.method === 'POST')
  expect(posts).toHaveLength(1)
  expect(JSON.parse(String(posts[0]?.[1]?.body))).toEqual({ title: 'New task', description: '' })
  expect(screen.getByLabelText('Title')).toHaveValue('')
})

test('blocks a short title and shows a server validation message', async () => {
  fetchMock.mockImplementation((_url, init) =>
    init?.method === 'POST' ? reply({ detail: [{ loc: ['body', 'title'], msg: 'Title not allowed' }] }, 422) : reply([]))
  render(<App />)
  await screen.findByText(/No tasks yet/)
  const title = screen.getByLabelText('Title')
  await userEvent.type(title, 'ab{Enter}')
  expect(title).toHaveAccessibleDescription('Title needs at least 3 characters.')
  expect(fetchMock.mock.calls.some(([, init]) => init?.method === 'POST')).toBe(false)
  await userEvent.type(title, 'c{Enter}')
  expect(await screen.findByText('Title not allowed')).toBeVisible()
  expect(title).toHaveValue('abc')
})

test('explains a missing API address', async () => {
  vi.stubEnv('VITE_API_BASE_URL', '')
  render(<App />)
  expect(await screen.findByRole('alert')).toHaveTextContent('VITE_API_BASE_URL is not set')
})
