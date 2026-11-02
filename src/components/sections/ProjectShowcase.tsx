import { useLayoutEffect, useRef } from 'react'
import {
  gsap,
  Reveal,
  ScrollTrigger,
  usePrefersReducedMotion,
} from '@/components/animations'
import { Section } from '@/components/layout'
import { projects } from '@/data'
import {
  ArrowRightIcon,
  Badge,
  Container,
  SectionHeading,
} from '@/components/ui'
import { cn } from '@/lib/utils'
import { ProjectCard } from './projects/ProjectCard'

export function ProjectShowcase() {
  const pinRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useLayoutEffect(() => {
    if (prefersReducedMotion) {
      return
    }

    const pin = pinRef.current
    const viewport = viewportRef.current
    const track = trackRef.current
    const progress = progressRef.current

    if (!pin || !viewport || !track) {
      return
    }

    const media = gsap.matchMedia()

    media.add('(min-width: 1024px)', () => {
      const getDistance = () =>
        Math.max(0, track.scrollWidth - viewport.clientWidth)

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progress) {
              progress.style.transform = `scaleX(${self.progress})`
            }
          },
        },
      })

      return () => {
        tween.scrollTrigger?.kill()
        tween.kill()

        if (progress) {
          progress.style.transform = 'scaleX(0)'
        }
      }
    })

    const refresh = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })

    return () => {
      window.cancelAnimationFrame(refresh)
      media.revert()
    }
  }, [prefersReducedMotion])

  return (
    <Section
      id="work"
      aria-labelledby="selected-works-title"
      contained={false}
      spacing="none"
      className="relative isolate border-y border-line/40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aura/25 to-transparent" />
        <div className="absolute -left-40 top-20 size-[32rem] rounded-full bg-aura/[0.05] blur-[140px]" />
        <div className="absolute -right-40 bottom-0 size-[36rem] rounded-full bg-azure/[0.045] blur-[150px]" />
        <div className="absolute left-1/2 top-1/3 size-[24rem] -translate-x-1/2 rounded-full bg-ember/[0.025] blur-[120px]" />
      </div>

      <Container className="relative pt-24 sm:pt-32 lg:pt-36">
        <Reveal>
          <div className="flex flex-col gap-9 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <Badge tone="aura" dot>
                Portfolio archive
              </Badge>

              <SectionHeading
                className="mt-7"
                id="selected-works-title"
                eyebrow="Selected work / 05"
                title={
                  <>
                    Selected <span className="text-gradient">Works</span>
                  </>
                }
                description="A collection of projects exploring technology, data and intelligent experiences."
              />
            </div>

            <div className="hidden shrink-0 items-end gap-6 pb-1 lg:flex">
              <span className="font-display text-6xl font-semibold leading-none tracking-[-0.08em] text-white/[0.09]">
                04
              </span>
              <div className="border-l border-line/70 pl-5">
                <p className="font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-fog">
                  Selected projects
                </p>
                <p className="mt-2 max-w-[12rem] text-xs leading-5 text-fog/70">
                  AI, data and real-time interfaces, assembled as one horizontal
                  archive.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>

      <div
        ref={pinRef}
        data-projects-pin
        className={cn(
          'relative mt-12 pb-24 sm:mt-14 sm:pb-32',
          prefersReducedMotion
            ? 'lg:mt-16'
            : 'lg:mt-0 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:bg-void/40 lg:pb-20 lg:pt-20',
        )}
      >
        <Container className="relative w-full">
          <div
            ref={viewportRef}
            data-projects-viewport
            className={cn(
              'relative',
              !prefersReducedMotion &&
                'md:overflow-x-auto md:pb-6 md:[scrollbar-width:none] md:[&::-webkit-scrollbar]:hidden lg:overflow-x-clip lg:pb-0',
            )}
          >
            <div
              ref={trackRef}
              data-projects-track
              className={cn(
                'grid gap-5',
                prefersReducedMotion
                  ? 'sm:grid-cols-2'
                  : 'md:flex md:w-max md:snap-x md:snap-mandatory lg:gap-6',
              )}
            >
              {projects.map((project) => (
                <div
                  key={project.id}
                  className={cn(
                    'min-w-0 snap-start',
                    prefersReducedMotion
                      ? 'lg:h-[34rem]'
                      : 'md:h-[33rem] md:w-[min(78vw,34rem)] md:shrink-0 lg:h-[clamp(32rem,66vh,38rem)] lg:w-[min(43vw,39rem)]',
                  )}
                >
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>

            {!prefersReducedMotion ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 hidden w-20 bg-gradient-to-l from-void to-transparent md:block lg:hidden"
              />
            ) : null}
          </div>

          {!prefersReducedMotion ? (
            <div className="mt-5 flex items-center justify-between gap-4 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-fog/55 lg:hidden">
              <span>04 projects</span>
              <span className="md:hidden">Scroll the archive</span>
              <span className="hidden md:inline">Swipe to traverse</span>
            </div>
          ) : (
            <div className="mt-5 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-fog/55 lg:hidden">
              04 projects
            </div>
          )}

          {!prefersReducedMotion ? (
            <div className="mt-7 hidden items-center gap-4 lg:flex">
              <span className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-fog/60">
                01
              </span>
              <div className="relative h-px flex-1 overflow-hidden bg-line/60">
                <div
                  ref={progressRef}
                  data-projects-progress
                  className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-aura via-azure to-ember"
                />
              </div>
              <span className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-fog/60">
                04
              </span>
              <span className="ml-4 inline-flex items-center gap-2 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-fog/55">
                Scroll to traverse
                <ArrowRightIcon className="size-3" />
              </span>
            </div>
          ) : null}
        </Container>
      </div>
    </Section>
  )
}
