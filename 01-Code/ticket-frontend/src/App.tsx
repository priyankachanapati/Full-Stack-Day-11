import { useCallback, useEffect, useRef } from 'react'
import type { MouseEvent } from 'react'
import { UserSelect } from './components/UserSelect'
import { useHashRoute } from './hooks/useHashRoute'
import { useUsers } from './hooks/useUsers'
import { NotFoundPage } from './pages/NotFoundPage'
import { TicketDetailPage } from './pages/TicketDetailPage'
import { TicketsPage } from './pages/TicketsPage'

export default function App() {
  const route = useHashRoute()
  const { users, selectedUserId, status, error, selectUser, retry } = useUsers()

  const mainRef = useRef<HTMLElement | null>(null)
  const headingRef = useRef<HTMLHeadingElement | null>(null)

  // Compute a stable string key from the route
  const routeKey = `${route.name}${route.name === 'detail' ? `/${route.id}` : ''}`

  // Track whether this is the first render so we don't focus on initial load
  const firstRender = useRef(true)
  const previousRouteKey = useRef(routeKey)

  const focusMain = useCallback((event: MouseEvent<HTMLAnchorElement>): void => {
    event.preventDefault()
    mainRef.current?.focus()
  }, [])

  useEffect(() => {
    // Only focus after the first render, and only when routeKey changes
    if (!firstRender.current && previousRouteKey.current !== routeKey) {
      headingRef.current?.focus()
    }
    previousRouteKey.current = routeKey
    firstRender.current = false
  }, [routeKey])

  return (
    <>
      <a className="skip-link" href="#main" onClick={focusMain}>
        Skip to main content
      </a>
      <header className="site-header">
        <nav aria-label="Main navigation" className="site-nav">
          <a href="#/">Tickets</a>
        </nav>
        <UserSelect
          users={users}
          selectedUserId={selectedUserId}
          status={status}
          error={error}
          onSelect={selectUser}
          onRetry={retry}
        />
      </header>
      <main id="main" ref={mainRef} tabIndex={-1}>
        {route.name === 'list' && <TicketsPage headingRef={headingRef} />}
        {route.name === 'detail' && (
          <TicketDetailPage ticketId={route.id} headingRef={headingRef} />
        )}
        {route.name === 'notFound' && <NotFoundPage headingRef={headingRef} />}
      </main>
    </>
  )
}