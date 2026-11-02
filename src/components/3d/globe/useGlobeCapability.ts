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

export type GlobeSceneMode = 'interactive' | 'static'

export interface GlobeCapability {
  mode: GlobeSceneMode
  isInteractive: boolean
  reason: 'webgl' | 'mobile' | 'reduced-motion' | null
}

/**
 * Selects the WebGL globe only when the device can meaningfully run it.
 * Mobile, reduced-motion and WebGL-less environments get the static poster.
 */
export function useGlobeCapability(): GlobeCapability {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [supportsWebGL] = useState(detectWebGL)
  const isCompact = useSyncExternalStore(
    subscribeToCompact,
    getCompactSnapshot,
    getCompactServerSnapshot,
  )

  const reason: GlobeCapability['reason'] = !supportsWebGL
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
