import type { RefObject } from 'react'

export interface TicketsPageProps {
  headingRef: RefObject<HTMLHeadingElement | null>
}

export function TicketsPage({ headingRef }: TicketsPageProps) {
  return (
    <section>
      <h1 ref={headingRef} tabIndex={-1}>
        Support tickets
      </h1>
      <p>The ticket list and creation form will appear here.</p>
    </section>
  )
}
