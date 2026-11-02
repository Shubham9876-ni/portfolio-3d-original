import { useState, useSyncExternalStore } from 'react'
import { usePrefersReducedMotion } from '@/components/animations'

const compactQuery = '(max-width: 767px)'

let cachedWebGLSupport: boolean | null = null

function detectWebGL() {
  if (cachedWebGLSupport !== null) {
    return cachedWebGLSupport
  }

  if (typeof window === 'undefined') {
    return false
  }

  try {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('webgl2') ?? canvas.getContext('webgl')

    if (!context) {
      cachedWebGLSupport = false
      return cachedWebGLSupport
    }

    context.getExtension('WEBGL_lose_context')?.loseContext()
    cachedWebGLSupport = true
  } catch {
    cachedWebGLSupport = false
  }

  return cachedWebGLSupport
}

function subscribeToCompact(onStoreChange: () => void) {
  const mediaQuery = window.matchMedia(compactQuery)
  mediaQuery.addEventListener('change', onStoreChange)

  return () => mediaQuery.removeEventListener('change', onStoreChange)
}

function getCompactSnapshot() {
  return window.matchMedia(compactQuery).matches
}

function getCompactServerSnapshot() {
  return false
}

export type HeroSceneMode = 'interactive' | 'static'

export interface HeroCapability {
  mode: HeroSceneMode
  isInteractive: boolean
  reason: 'webgl' | 'mobile' | 'reduced-motion' | null
}

/**
 * Decides whether the cinematic scene is appropriate for this device.
 * Mobile, reduced-motion and WebGL-less environments receive the static
 * poster instead of paying for a canvas they cannot fully use.
 */
export function useHeroCapability(): HeroCapability {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [supportsWebGL] = useState(detectWebGL)
  const isCompact = useSyncExternalStore(
    subscribeToCompact,
    getCompactSnapshot,
    getCompactServerSnapshot,
  )

  const reason: HeroCapability['reason'] = !supportsWebGL
    ? 'webgl'
    : isCompact
      ? 'mobile'
      : prefersReducedMotion
        ? 'reduced-motion'
        : null

  return {
    mode: reason === null ? 'interactive' : 'static',
    isInteractive: reason === null,
    reason,
  }
}
