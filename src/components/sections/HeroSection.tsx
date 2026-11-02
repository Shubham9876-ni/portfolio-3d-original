import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { gsap, usePrefersReducedMotion } from '@/components/animations'
import { HeroVisual, useHeroCapability } from '@/components/3d/hero'
import { profile, siteConfig } from '@/data'
import {
  ArrowDownIcon,
  ArrowRightIcon,
  Badge,
  Button,
  Container,
} from '@/components/ui'
import { cn } from '@/lib/utils'

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()
  const { isInteractive } = useHeroCapability()
  const [isSceneLive, setIsSceneLive] = useState(false)

  const handleSceneReady = useCallback(() => setIsSceneLive(true), [])
  const handleSceneUnavailable = useCallback(() => setIsSceneLive(false), [])
  const isSceneActive = isInteractive && isSceneLive

  useLayoutEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) {
      return
    }

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: 'power3.out' },
      })

      timeline
        .from('[data-hero="badge"]', {
          autoAlpha: 0,
          y: 12,
          duration: 0.6,
        })
        .from(
          '[data-hero="title"]',
          {
            yPercent: 118,
            duration: 1.15,
            ease: 'expo.out',
          },
          '-=0.28',
        )
        .from(
          '[data-hero="role"]',
          {
            autoAlpha: 0,
            x: -14,
            duration: 0.7,
          },
          '-=0.72',
        )
        .from(
          '[data-hero="intro"]',
          {
            autoAlpha: 0,
            y: 16,
            duration: 0.8,
          },
          '-=0.55',
        )
        .from(
          '[data-hero="actions"]',
          {
            autoAlpha: 0,
            y: 14,
            duration: 0.7,
          },
          '-=0.5',
        )
        .from(
          '[data-hero="meta"]',
          {
            autoAlpha: 0,
            y: 12,
            duration: 0.7,
          },
          '-=0.42',
        )
        .from(
          '[data-hero="visual"]',
          {
            autoAlpha: 0,
            scale: 0.94,
            duration: 1.35,
            ease: 'expo.out',
          },
          '-=1.2',
        )
    }, sectionRef)

    return () => context.revert()
  }, [prefersReducedMotion])

  return (
    <section
      ref={sectionRef}
      id="foundation"
      className="relative isolate overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-32 lg:flex lg:min-h-svh lg:items-center lg:pb-20 lg:pt-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-[16rem] top-[12%] size-[40rem] rounded-full bg-aura/[0.08] blur-[140px]" />
        <div className="absolute -left-[20rem] bottom-[6%] size-[34rem] rounded-full bg-azure/[0.055] blur-[150px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aura/25 to-transparent" />
      </div>

      <Container className="relative">
        <div className="grid items-center gap-12 sm:gap-14 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] lg:gap-8 xl:gap-14">
          <div className="relative z-10 max-w-2xl">
            <div data-hero="badge">
              <Badge tone="aura" dot>
                MCA Data Science Student
              </Badge>
            </div>

            <div className="mt-8 overflow-hidden pb-2 sm:mt-9">
              <h1
                data-hero="title"
                className="text-balance font-display text-[clamp(4rem,10.2vw,8.25rem)] font-semibold leading-[0.8] tracking-[-0.075em] text-mist"
              >
                {profile.shortName}
                <span className="text-aura">.</span>
              </h1>
            </div>

            <div
              data-hero="role"
              className="mt-5 flex items-center gap-3 sm:mt-6"
            >
              <span
                aria-hidden="true"
                className="h-px w-10 bg-gradient-to-r from-aura via-azure to-transparent"
              />
              <p className="font-mono text-[0.625rem] uppercase tracking-[0.2em] text-fog sm:text-[0.6875rem]">
                Aspiring Data Scientist · Machine Learning & Python Enthusiast
              </p>
            </div>

            <p
              data-hero="intro"
              className="mt-7 max-w-lg text-pretty text-base leading-7 text-fog sm:text-lg sm:leading-8"
            >
              {siteConfig.intro}
            </p>

            <div
              data-hero="actions"
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            >
              <Button
                href="#work"
                size="lg"
                className="w-full sm:w-auto"
                icon={<ArrowRightIcon className="size-4" />}
              >
                View projects
              </Button>
              <Button
                href="#contact"
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
              >
                Get in touch
              </Button>
            </div>

            <div
              data-hero="meta"
              className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-line/60 pt-6"
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-2 font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-fog/70 transition-colors duration-300 hover:text-mist"
              >
                Scroll to explore
                <ArrowDownIcon className="size-3 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>

          <div
            data-hero="visual"
            className="relative mx-auto w-full max-w-[32rem] lg:max-w-none"
          >
            <div className="relative aspect-[4/5] w-full sm:aspect-square lg:aspect-[4/5]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[94%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.055]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(167,123,255,0.14),rgba(93,140,255,0.04)_48%,transparent_70%)] blur-2xl"
              />

              <HeroVisual
                className="absolute inset-0"
                onReady={handleSceneReady}
                onUnavailable={handleSceneUnavailable}
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 z-10"
              >
                <span className="absolute left-0 top-0 size-4 border-l border-t border-aura/35" />
                <span className="absolute right-0 top-0 size-4 border-r border-t border-azure/35" />
                <span className="absolute bottom-0 left-0 size-4 border-b border-l border-ember/30" />
                <span className="absolute bottom-0 right-0 size-4 border-b border-r border-white/20" />
              </div>

              <div className="pointer-events-none absolute inset-x-2 top-4 z-10 flex items-center justify-between gap-4 font-mono text-[0.5rem] uppercase tracking-[0.2em] text-fog/70">
                <span>Fig. 01 — Drift</span>
                <span className="inline-flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={cn(
                      'size-1 rounded-full',
                      isSceneActive
                        ? 'bg-ember shadow-[0_0_8px_rgba(255,156,99,0.9)]'
                        : 'bg-fog/60',
                    )}
                  />
                  {isSceneActive ? 'Live / WebGL' : 'Static / Poster'}
                </span>
              </div>

              <div className="pointer-events-none absolute inset-x-2 bottom-4 z-10 flex items-end justify-between gap-4 font-mono text-[0.5rem] uppercase tracking-[0.18em] text-fog/55">
                <span>Data / Models / Insights</span>
                <span className="text-right">
                  {isSceneActive ? 'Move cursor to orbit' : 'Optimized still frame'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
