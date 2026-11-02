import { useEffect } from 'react'
import { getLenisInstance } from './useSmoothScroll'

/**
 * Locks native + Lenis scrolling without losing the existing page position.
 * Multiple overlays are not expected; the hook restores the prior styles.
 */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) {
      return
    }

    const lenis = getLenisInstance()
    const root = document.documentElement
    const body = document.body
    const previousRootOverflow = root.style.overflow
    const previousBodyOverflow = body.style.overflow
    const previousPaddingRight = body.style.paddingRight
    const scrollbarWidth = window.innerWidth - root.clientWidth

    lenis?.stop()
    root.style.overflow = 'hidden'
    body.style.overflow = 'hidden'

    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`
    }

    return () => {
      root.style.overflow = previousRootOverflow
      body.style.overflow = previousBodyOverflow
      body.style.paddingRight = previousPaddingRight
      lenis?.start()
    }
  }, [locked])
}
