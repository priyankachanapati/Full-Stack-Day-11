import type { RefObject } from 'react'

export interface TicketDetailPageProps {
  ticketId: number
  headingRef: RefObject<HTMLHeadingElement | null>
}

export function TicketDetailPage({ ticketId, headingRef }: TicketDetailPageProps) {
  return (
    <section>
      <h1 ref={headingRef} tabIndex={-1}>
        Ticket {ticketId}
      </h1>
      <p>Ticket details and comments will appear here.</p>
    </section>
  )
}
