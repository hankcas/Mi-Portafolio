import { useEffect, useState } from 'react'
import { prefersReducedMotion } from '../utils/onEnterScreen'

/**
 * Reveals `text` one letter at a time (`speed` = milliseconds per letter).
 * The full text is the initial value, so it is there before JavaScript runs.
 * Letters follow the clock, so a slow or hidden tab never stays half-typed.
 */
export function useTypewriter(text: string, speed = 35) {
  const [count, setCount] = useState(text.length)

  useEffect(() => {
    if (prefersReducedMotion()) return

    const start = performance.now()
    const type = () => {
      const letters = Math.min(Math.floor((performance.now() - start) / speed), text.length)
      setCount(letters)
      if (letters === text.length) window.clearInterval(timer)
    }
    const timer = window.setInterval(type, speed)

    return () => window.clearInterval(timer)
  }, [text, speed])

  return { typed: text.slice(0, count), rest: text.slice(count) }
}
