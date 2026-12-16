import { useEffect } from 'react'
import { onEnterScreen } from '../utils/onEnterScreen'

/**
 * Plays a short entrance animation on every element marked with `data-reveal`
 * when it enters the screen. The elements are visible by default; the
 * animation lives in global.css and this hook only adds `is-entering`.
 */
export function useRevealOnScroll(): void {
  useEffect(
    () => onEnterScreen(document.querySelectorAll('[data-reveal]'), el => el.classList.add('is-entering')),
    [],
  )
}
