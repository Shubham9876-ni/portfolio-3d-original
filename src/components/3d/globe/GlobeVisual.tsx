import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { cn } from '@/lib/utils'
import { GlobeFallback } from './GlobeFallback'
import { useGlobeCapability } from './useGlobeCapability'

const GlobeScene = lazy(() =>
  import('./GlobeScene').then((module) => ({ default: module.GlobeScene })),
)

class SceneErrorBoundary extends Component<
  { children: ReactNode; onError?: () => void },
  { hasError: boolean }
> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch() {
    this.props.onError?.()
  }

  render() {
    return this.state.hasError ? null : this.props.children
  }
}

export interface GlobeVisualProps {
  className?: string
  onReady?: () => void
  onUnavailable?: () => void
}

/**
 * The lazy boundary between the DOM and the WebGL globe. The static poster
 * paints first and remains available as the mobile/fallback experience.
 */
export function GlobeVisual({
  className,
  onReady,
  onUnavailable,
}: GlobeVisualProps) {
  const { isInteractive } = useGlobeCapability()
  const containerRef = useRef<HTMLDivElement>(null)
  const supportsIntersectionObserver =
    typeof window !== 'undefined' && 'IntersectionObserver' in window
  const [isVisible, setIsVisible] = useState(
    () => !supportsIntersectionObserver,
  )
  const [isInView, setIsInView] = useState(() => !supportsIntersectionObserver)
  const [shouldMount, setShouldMount] = useState(false)
  const [isReady, setIsReady] = useState(false)
  const [hasFailed, setHasFailed] = useState(false)

  useEffect(() => {
    if (!isInteractive) {
      return
    }

    const node = containerRef.current

    if (!node) {
      return
    }

    if (!('IntersectionObserver' in window)) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const isIntersecting = entries.some((entry) => entry.isIntersecting)
        setIsInView(isIntersecting)

        if (isIntersecting) {
          setIsVisible(true)
        }
      },
      { rootMargin: '160px 0px' },
    )

    observer.observe(node)

    return () => observer.disconnect()
  }, [isInteractive])

  useEffect(() => {
    if (!isInteractive || !isVisible) {
      return
    }

    if (typeof window.requestIdleCallback === 'function') {
      const handle = window.requestIdleCallback(
        () => setShouldMount(true),
        { timeout: 1600 },
      )

      return () => window.cancelIdleCallback(handle)
    }

    const timer = window.setTimeout(() => setShouldMount(true), 260)

    return () => window.clearTimeout(timer)
  }, [isInteractive, isVisible])

  useEffect(() => {
    if (!isInteractive) {
      onUnavailable?.()
    }
  }, [isInteractive, onUnavailable])

  const handleReady = () => {
    setIsReady(true)
    onReady?.()
  }
  const handleError = () => {
    setHasFailed(true)
    setIsReady(false)
    onUnavailable?.()
  }

  const showScene = isInteractive && shouldMount && !hasFailed

  return (
    <div
      ref={containerRef}
      className={cn('relative isolate h-full w-full', className)}
    >
      <div
        aria-hidden="true"
        className={cn(
          'absolute inset-0 transition-opacity duration-1000 ease-out',
          isInteractive && isReady ? 'opacity-0' : 'opacity-100',
        )}
      >
        <GlobeFallback />
      </div>

      {showScene ? (
        <SceneErrorBoundary onError={handleError}>
          <Suspense fallback={null}>
            <div
              className={cn(
                'absolute inset-0 transition-opacity duration-1000 ease-out',
                isReady ? 'opacity-100' : 'opacity-0',
              )}
            >
              <GlobeScene
                active={isInView}
                onReady={handleReady}
                onError={handleError}
              />
            </div>
          </Suspense>
        </SceneErrorBoundary>
      ) : null}
    </div>
  )
}
