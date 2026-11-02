import { useCallback, useState } from 'react'
import { GlobeVisual, useGlobeCapability } from '@/components/3d/globe'
import {
  GLOBE_ARC_COUNT,
  GLOBE_NODE_COUNT,
} from '@/components/3d/globe/globeConfig'
import { Reveal } from '@/components/animations'
import { Section } from '@/components/layout'
import { Badge, SectionHeading } from '@/components/ui'
import { cn } from '@/lib/utils'

const metrics = [
  {
    label: 'Nodes',
    value: GLOBE_NODE_COUNT.toString().padStart(3, '0'),
  },
  {
    label: 'Routes',
    value: GLOBE_ARC_COUNT.toString().padStart(2, '0'),
  },
  {
    label: 'Layers',
    value: '03',
  },
]

export function GlobeSection() {
  const { isInteractive } = useGlobeCapability()
  const [isSceneLive, setIsSceneLive] = useState(false)

  const handleSceneReady = useCallback(() => setIsSceneLive(true), [])
  const handleSceneUnavailable = useCallback(() => setIsSceneLive(false), [])
  const isSceneActive = isInteractive && isSceneLive

  return (
    <Section
      id="globe"
      spacing="roomy"
      className="relative isolate overflow-hidden border-y border-line/40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-[58%] top-1/2 size-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-azure/[0.055] blur-[150px]" />
        <div className="absolute right-[4%] top-[16%] size-[24rem] rounded-full bg-aura/[0.06] blur-[120px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-azure/20 to-transparent" />
      </div>

      <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-12 xl:gap-16">
        <Reveal className="relative z-10 max-w-2xl">
          <Badge tone="azure" dot>
            Connected world
          </Badge>

          <SectionHeading
            className="mt-7"
            eyebrow="Digital network"
            title={
              <>
                Connecting Ideas{' '}
                <span className="text-gradient">Across Dimensions.</span>
              </>
            }
            description="Exploring the intersection of data, artificial intelligence and technology through a connected digital world."
          />

          <dl className="mt-9 grid grid-cols-3 gap-4 border-t border-line/60 pt-6">
            {metrics.map((metric) => (
              <div key={metric.label}>
                <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-fog/70">
                  {metric.label}
                </dt>
                <dd className="mt-2 font-display text-xl font-semibold tracking-[-0.03em] text-mist sm:text-2xl">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal
          delay={0.12}
          className="relative mx-auto w-full max-w-[36rem] lg:max-w-none"
        >
          <div className="relative aspect-square w-full">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[7%] rounded-full bg-[radial-gradient(circle,rgba(93,140,255,0.18),rgba(167,123,255,0.07)_46%,transparent_72%)] blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[3%] rounded-full border border-white/[0.045]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[10%] rounded-full border border-dashed border-azure/10"
            />

            <GlobeVisual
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
              <span>Fig. 02 — Network</span>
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
              <span>
                {GLOBE_NODE_COUNT} nodes / {GLOBE_ARC_COUNT} routes
              </span>
              <span className="text-right">
                {isSceneActive ? 'Move cursor to orbit' : 'Optimized still frame'}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
