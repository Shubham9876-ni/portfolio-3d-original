import Lenis from 'lenis'
import { useEffect } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'
import { gsap, ScrollTrigger } from './gsap'

let lenisInstance: Lenis | null = null

/** Read-only access for UI layers that need to pause scrolling. */
export function getLenisInstance() {
  return lenisInstance
}

/**
 * Owns the Lenis lifecycle and keeps ScrollTrigger in sync with the
 * smoothed scroll position. Reduced-motion users keep native scrolling.
 */
export function useSmoothScroll() {
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion) {
      return
    }

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.15,
      anchors: { offset: -96 },
    })

    const handleScroll = () => {
      ScrollTrigger.update()
    }

    const tick = (time: number) => {
      lenis.raf(time * 1000)
    }

    lenis.on('scroll', handleScroll)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    document.documentElement.classList.add('lenis')
    lenisInstance = lenis

    let isActive = true

    const refreshFrame = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })

    void document.fonts.ready.then(() => {
      if (isActive) {
        ScrollTrigger.refresh()
      }
    })

    return () => {
      isActive = false
      window.cancelAnimationFrame(refreshFrame)
      lenis.off('scroll', handleScroll)
      gsap.ticker.remove(tick)
      gsap.ticker.lagSmoothing(500, 33)
      lenis.destroy()
      document.documentElement.classList.remove('lenis')
      if (lenisInstance === lenis) {
        lenisInstance = null
      }
    }
  }, [prefersReducedMotion])
}
