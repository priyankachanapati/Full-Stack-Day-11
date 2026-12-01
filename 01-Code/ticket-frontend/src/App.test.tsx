import { act, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'

const fetchMock = vi.fn<typeof fetch>()
const users = [{ id: 1, name: 'Ada Lovelace', email: 'ada@example.test' }]

function mockUsersResponse(): void {
  fetchMock.mockReset()
  fetchMock.mockResolvedValue(
    new Response(JSON.stringify(users), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    }),
  )
}

async function waitForUsers(): Promise<void> {
  await waitFor(() => {
    expect(screen.getByRole('combobox', { name: 'Acting as' })).toBeEnabled()
  })
}

describe('App shell routing', () => {
  beforeEach(() => {
    window.location.hash = ''
    vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.test')
    vi.stubGlobal('fetch', fetchMock)
    mockUsersResponse()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('renders the list page and preselects the first user', async () => {
    render(<App />)

    expect(
      await screen.findByRole('heading', { level: 1, name: /support tickets/i }),
    ).toBeInTheDocument()
    await waitForUsers()
    expect(screen.getByRole('combobox', { name: 'Acting as' })).toHaveValue('1')
  })

  it('renders a detail placeholder for a ticket route', async () => {
    window.location.hash = '#/tickets/7'
    render(<App />)

    expect(await screen.findByRole('heading', { level: 1, name: /ticket 7/i })).toBeInTheDocument()
  })

  it('renders not found with a link back for an unknown route', async () => {
    window.location.hash = '#/unknown'
    render(<App />)

    expect(
      await screen.findByRole('heading', { level: 1, name: /page not found/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /return to tickets/i })).toHaveAttribute('href', '#/')
  })

  it('focuses the page heading when the route changes', async () => {
    render(<App />)

    const listHeading = await screen.findByRole('heading', { level: 1, name: /support tickets/i })
    expect(listHeading).toHaveFocus()

    act(() => {
      window.location.hash = '#/tickets/7'
      window.dispatchEvent(new Event('hashchange'))
    })

    const detailHeading = await screen.findByRole('heading', { level: 1, name: /ticket 7/i })
    expect(detailHeading).toHaveFocus()
  })

  it('uses the skip link to focus main without changing the hash', async () => {
    const user = userEvent.setup()
    render(<App />)
    await waitForUsers()

    await user.click(screen.getByRole('link', { name: /skip to main content/i }))

    expect(screen.getByRole('main')).toHaveFocus()
    expect(window.location.hash).toBe('')
  })
})
