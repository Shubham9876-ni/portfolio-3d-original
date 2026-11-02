import { Reveal } from '@/components/animations'
import { Section } from '@/components/layout'
import { Badge, Card, SectionHeading } from '@/components/ui'
import { education, type SkillTone } from '@/data'
import { cn } from '@/lib/utils'

const toneStyles: Record<
  SkillTone,
  { text: string; panel: string; dot: string }
> = {
  aura: {
    text: 'text-aura',
    panel: 'bg-aura/[0.035]',
    dot: 'bg-aura shadow-[0_0_10px_rgba(167,123,255,0.7)]',
  },
  azure: {
    text: 'text-azure',
    panel: 'bg-azure/[0.03]',
    dot: 'bg-azure shadow-[0_0_10px_rgba(93,140,255,0.7)]',
  },
  ember: {
    text: 'text-ember',
    panel: 'bg-ember/[0.03]',
    dot: 'bg-ember shadow-[0_0_10px_rgba(255,156,99,0.7)]',
  },
}

export function EducationSection() {
  return (
    <Section
      id="education"
      aria-labelledby="education-title"
      spacing="roomy"
      className="relative isolate border-b border-line/50 bg-abyss/25"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aura/20 to-transparent" />
        <div className="absolute left-[8%] top-1/3 size-[28rem] rounded-full bg-aura/[0.03] blur-[150px]" />
      </div>

      <Reveal>
        <SectionHeading
          id="education-title"
          eyebrow="08 / Education"
          title={
            <>
              A steady academic{' '}
              <span className="text-aura">foundation.</span>
            </>
          }
          description="From school to a postgraduate specialization in data science — three milestones, presented exactly as they appear in the record."
        />
      </Reveal>

      <ol className="mt-14 space-y-4">
        {education.map((entry, index) => {
          const tone = toneStyles[entry.tone]

          return (
            <li key={entry.id}>
              <Reveal delay={0.05 + index * 0.05}>
                <Card
                  padding="none"
                  accent={entry.tone}
                  interactive
                  className="overflow-hidden"
                >
                  <div className="grid sm:grid-cols-[10rem_1fr] lg:grid-cols-[11rem_1fr]">
                    <div
                      className={cn(
                        'relative flex flex-col justify-between gap-4 border-b border-line/60 px-5 py-5 sm:border-b-0 sm:border-r sm:px-6 sm:py-7',
                        tone.panel,
                      )}
                    >
                      <div className="flex items-center justify-between gap-4 sm:block">
                        <span
                          className={cn(
                            'whitespace-nowrap font-display text-2xl font-semibold tracking-[-0.055em] sm:text-3xl',
                            tone.text,
                          )}
                        >
                          {entry.period}
                        </span>
                        <Badge
                          tone={entry.tone}
                          className="whitespace-nowrap sm:mt-4 sm:inline-flex"
                        >
                          {entry.status}
                        </Badge>
                      </div>

                      <div className="hidden items-center gap-2 sm:flex">
                        <span
                          aria-hidden="true"
                          className={cn('size-1.5 rounded-full', tone.dot)}
                        />
                        <span className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-fog/45">
                          Education / {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-6 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-7">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="font-display text-2xl font-semibold tracking-[-0.04em] text-mist">
                            {entry.qualification}
                          </h3>
                          <span
                            aria-hidden="true"
                            className="h-px w-6 bg-line-bright"
                          />
                          <span className="font-mono text-[0.48rem] uppercase tracking-[0.14em] text-fog/55">
                            {entry.field}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-6 text-fog">
                          {entry.institution} · {entry.location}
                        </p>
                      </div>

                      <div className="shrink-0 border-t border-line/50 pt-4 sm:border-t-0 sm:pt-0 sm:text-right">
                        <p className="font-display text-xl font-semibold tracking-[-0.035em] text-mist">
                          {entry.result}
                        </p>
                        <p className="mt-1 font-mono text-[0.46rem] uppercase tracking-[0.14em] text-fog/45">
                          Result
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
