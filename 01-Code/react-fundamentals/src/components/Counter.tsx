import { useState } from 'react'

interface CounterProps {
  label: string
  step?: number
}

export function Counter({ label, step = 1 }: CounterProps) {
  const [count, setCount] = useState(0)

  return (
    <section aria-label={label} className="counter">
      <h2>{label}</h2>
      <p aria-live="polite">Count: {count}</p>
      <button type="button" onClick={() => setCount((c) => c + step)}>Add {step}</button>
      <button type="button" onClick={() => setCount(0)} disabled={count === 0}>Reset</button>
    </section>
  )
}
