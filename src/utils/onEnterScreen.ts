/** True when the system asks for less motion: no decorative animation runs. */
export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Calls `onEnter` once for each element that enters the screen while the
 * visitor scrolls. It only decorates content that is already visible:
 * nothing happens before the first scroll, so full-page captures, "save as
 * PDF" and crawlers always get the final content.
 */
export function onEnterScreen(elements: Iterable<Element>, onEnter: (el: Element) => void): () => void {
  if (prefersReducedMotion() || !('IntersectionObserver' in window)) return () => {}

  const waiting = new Set<Element>()
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) {
        waiting.add(target)
        continue
      }
      observer.unobserve(target)
      // Already on screen when we started looking: leave it as it is.
      if (waiting.has(target)) onEnter(target)
    }
  })

  const start = () => {
    for (const el of elements) observer.observe(el)
  }
  window.addEventListener('scroll', start, { once: true, passive: true })

  return () => {
    window.removeEventListener('scroll', start)
    observer.disconnect()
  }
}
