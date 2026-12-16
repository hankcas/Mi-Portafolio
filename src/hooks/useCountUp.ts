import { useEffect, useRef, useState } from 'react'
import { onEnterScreen } from '../utils/onEnterScreen'

/**
 * Telemetry-style counter. The final value (like "10+") is what gets rendered;
 * counting up from 0 is only a decoration when the element scrolls into view.
 * Values without a number ("IoT") stay as they are.
 */
export function useCountUp<T extends HTMLElement>(value: string, duration = 1200) {
  const ref = useRef<T>(null)
  const [current, setCurrent] = useState(value)

  useEffect(() => {
    const el = ref.current
    const match = value.match(/^(\d+)(.*)$/)
    if (!el || !match) return

    const target = Number(match[1])
    let frame = 0
    const stopWatching = onEnterScreen([el], () => {
      const start = performance.now()
      const tick = (now: number) => {
        const progress = Math.min(Math.max((now - start) / duration, 0), 1)
        const eased = 1 - Math.pow(1 - progress, 3) // ease-out
        setCurrent(`${Math.round(target * eased)}${match[2]}`)
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })

    return () => {
      stopWatching()
      cancelAnimationFrame(frame)
      setCurrent(value)
    }
  }, [value, duration])

  return { ref, current }
}
