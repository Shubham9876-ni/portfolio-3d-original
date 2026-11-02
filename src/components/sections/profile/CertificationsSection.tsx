import { Reveal } from '@/components/animations'
import { Section } from '@/components/layout'
import { Badge, Card, SectionHeading } from '@/components/ui'
import { certification } from '@/data'
import { cn } from '@/lib/utils'

const courseModules = Array.from(
  { length: certification.courseCount },
  (_, index) => index + 1,
)

export function CertificationsSection() {
  return (
    <Section
      id="certifications"
      aria-labelledby="certifications-title"
      spacing="roomy"
      className="relative isolate overflow-hidden border-b border-line/50"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -right-24 top-1/4 size-[32rem] rounded-full bg-azure/[0.04] blur-[150px]" />
      </div>

      <Reveal>
        <SectionHeading
          id="certifications-title"
          eyebrow="09 / Certification"
          title={
            <>
              A structured foundation,{' '}
              <span className="text-azure">certified.</span>
            </>
          }
          description="A completed professional specialization that connects the fundamentals of data science with practical, applied work."
        />
      </Reveal>

      <Reveal delay={0.08} className="mt-14">
        <Card
          padding="none"
          accent="azure"
          className="overflow-hidden rounded-[2rem] border-white/[0.09]"
        >
          <div className="grid lg:grid-cols-[1.25fr_0.75fr]">
            <div className="p-6 sm:p-9 lg:p-10">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge tone="azure" dot>
                  {certification.provider}
                </Badge>
                <span className="font-mono text-[0.48rem] uppercase tracking-[0.16em] text-fog/50">
                  {certification.format}
                </span>
              </div>

              <h3 className="mt-7 max-w-xl text-balance font-display text-3xl font-semibold leading-[1.02] tracking-[-0.05em] text-mist sm:text-4xl">
                {certification.name}
              </h3>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-fog/85">
                {certification.summary}
              </p>

              <div className="mt-7 border-t border-line/60 pt-5">
                <p className="font-mono text-[0.48rem] uppercase tracking-[0.18em] text-fog/50">
                  Relevant topics
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {certification.topics.map((topic) => (
                    <span
                      key={topic}
                      className="inline-flex items-center gap-1.5 rounded-full border border-azure/15 bg-azure/[0.045] px-2.5 py-1 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-azure/90"
                    >
                      <span
                        aria-hidden="true"
                        className="size-1 rounded-full bg-azure/60"
                      />
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden border-t border-line/60 bg-void/35 p-6 sm:p-9 lg:border-l lg:border-t-0 lg:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 grid-field opacity-30"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full bg-azure/10 blur-[80px]"
              />

              <div className="relative flex flex-col items-center gap-7 sm:flex-row sm:justify-center lg:flex-col">
                <div
                  aria-hidden="true"
                  className="relative grid size-40 place-items-center rounded-full p-[6px]"
                  style={{
                    background:
                      'conic-gradient(#5d8cff 0deg 270deg, rgba(255,255,255,0.075) 270deg 360deg)',
                  }}
                >
                  <div className="grid size-full place-items-center rounded-full border border-white/[0.075] bg-[radial-gradient(circle_at_50%_38%,rgba(93,140,255,0.12),rgba(8,6,13,0.98)_68%)]">
                    <div className="text-center">
                      <p className="font-display text-4xl font-semibold leading-none tracking-[-0.07em] text-mist">
                        75
                      </p>
                      <p className="mt-1 font-mono text-[0.46rem] uppercase tracking-[0.14em] text-fog/50">
                        out of 100
                      </p>
                    </div>
                  </div>
                </div>

                <div className="text-center sm:text-left lg:text-center">
                  <p className="font-mono text-[0.48rem] uppercase tracking-[0.18em] text-fog/50">
                    Aggregate score
                  </p>
                  <p className="mt-2 font-display text-xl font-semibold tracking-[-0.035em] text-mist">
                    {certification.aggregate}
                  </p>
                  <p className="mt-1 font-mono text-[0.46rem] uppercase tracking-[0.12em] text-fog/45">
                    Across {certification.courseCount} courses
                  </p>
                </div>
              </div>

              <div className="relative mt-8 grid grid-cols-6 gap-1.5">
                {courseModules.map((module) => (
                  <span
                    key={module}
                    className={cn(
                      'grid h-7 place-items-center rounded-md border border-azure/15 bg-azure/[0.055] font-mono text-[0.42rem] tracking-[0.08em] text-azure/70',
                      module % 4 === 0 && 'border-aura/15 bg-aura/[0.055] text-aura/70',
                    )}
                  >
                    {String(module).padStart(2, '0')}
                  </span>
                ))}
              </div>

              <p className="relative mt-4 text-center font-mono text-[0.44rem] uppercase tracking-[0.16em] text-fog/40 sm:text-left">
                12-course professional certificate
              </p>
            </div>
          </div>
        </Card>
      </Reveal>
    </Section>
  )
}
