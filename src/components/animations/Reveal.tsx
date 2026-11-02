import type { HTMLAttributes } from 'react'
import { useLayoutEffect, useRef } from 'react'
import { cn } from '@/lib/utils'
import { gsap } from './gsap'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

export interface RevealProps extends HTMLAttributes<HTMLDivElement> {
  delay?: number
  duration?: number
  distance?: number
  start?: string
}

/**
 * A small, reusable ScrollTrigger-powered entrance. Scenes can compose
 * this without coupling content components to animation internals.
 */
export function Reveal({
  delay = 0,
  duration = 0.76,
  distance = 20,
  start = 'top 90%',
  className,
  children,
  ...props
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useLayoutEffect(() => {
    const element = ref.current

    if (!element || prefersReducedMotion) {
      return
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        element,
        { autoAlpha: 0, y: distance },
        {
          autoAlpha: 1,
          y: 0,
          duration,
          delay,
          scrollTrigger: {
            trigger: element,
            start,
            once: true,
          },
        },
      )
    }, element)

    return () => context.revert()
  }, [delay, distance, duration, prefersReducedMotion, start])

  return (
    <div ref={ref} className={cn(className)} {...props}>
      {children}
    </div>
  )
}
