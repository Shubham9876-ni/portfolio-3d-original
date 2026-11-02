import { Reveal } from '@/components/animations'
import { Section } from '@/components/layout'
import { Card, SectionHeading } from '@/components/ui'
import { technicalSkills, type SkillTone } from '@/data'
import { cn } from '@/lib/utils'

const toneStyles: Record<
  SkillTone,
  {
    text: string
    dot: string
    border: string
    panel: string
    line: string
  }
> = {
  aura: {
    text: 'text-aura',
    dot: 'bg-aura shadow-[0_0_9px_rgba(167,123,255,0.7)]',
    border: 'border-aura/20',
    panel: 'bg-aura/[0.045]',
    line: 'from-aura/80',
  },
  azure: {
    text: 'text-azure',
    dot: 'bg-azure shadow-[0_0_9px_rgba(93,140,255,0.7)]',
    border: 'border-azure/20',
    panel: 'bg-azure/[0.045]',
    line: 'from-azure/80',
  },
  ember: {
    text: 'text-ember',
    dot: 'bg-ember shadow-[0_0_9px_rgba(255,156,99,0.7)]',
    border: 'border-ember/20',
    panel: 'bg-ember/[0.04]',
    line: 'from-ember/80',
  },
}

const dataWorkflow = ['Collect', 'Clean', 'Explore', 'Model', 'Explain']

export function SkillsSection() {
  const totalSkills = technicalSkills.reduce(
    (total, group) => total + group.skills.length,
    0,
  )

  return (
    <Section
      id="skills"
      aria-labelledby="skills-title"
      spacing="roomy"
      className="relative isolate border-b border-line/50 bg-abyss/25"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-azure/20 to-transparent" />
        <div className="absolute right-[8%] top-24 size-[26rem] rounded-full bg-azure/[0.035] blur-[140px]" />
      </div>

      <Reveal>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="skills-title"
            eyebrow="06 / Technical skills"
            title={
              <>
                A toolkit for{' '}
                <span className="text-azure">data and product</span> work.
              </>
            }
            description="Grouped by how the tools are used — from programming and analysis to the backend services that turn data into usable products."
          />

          <div className="flex shrink-0 items-end gap-6 pb-1">
            <span className="font-display text-6xl font-semibold leading-none tracking-[-0.08em] text-white/[0.08]">
              {String(technicalSkills.length).padStart(2, '0')}
            </span>
            <div className="border-l border-line/70 pl-5">
              <p className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-fog">
                Skill groups
              </p>
              <p className="mt-2 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-fog/55">
                {totalSkills} tools and methods
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
        {technicalSkills.map((group, index) => {
          const tone = toneStyles[group.tone]
          const isDataScience = group.id === 'data-science'

          return (
            <Reveal
              key={group.id}
              delay={0.04 + index * 0.035}
              className={cn(
                isDataScience
                  ? 'sm:col-span-2 lg:col-span-6'
                  : group.id === 'programming'
                    ? 'sm:col-span-2 lg:col-span-3'
                    : group.id === 'ai-ml'
                      ? 'lg:col-span-3'
                      : group.id === 'backend'
                        ? 'lg:col-span-6'
                      : 'lg:col-span-4',
              )}
            >
              <Card
                variant="glass"
                padding="lg"
                accent={group.tone}
                interactive
                className="flex h-full flex-col"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        'font-mono text-[0.5rem] tracking-[0.16em]',
                        tone.text,
                      )}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn('size-1.5 rounded-full', tone.dot)}
                    />
                  </div>
                  <span className="font-mono text-[0.46rem] uppercase tracking-[0.14em] text-fog/45">
                    {group.skills.length} entries
                  </span>
                </div>

                <h3 className="mt-7 font-display text-xl font-semibold tracking-[-0.035em] text-mist">
                  {group.title}
                </h3>
                <p className="mt-2 max-w-md text-xs leading-5 text-fog/80">
                  {group.description}
                </p>

                {isDataScience ? (
                  <div
                    className={cn(
                      'mt-6 grid grid-cols-5 gap-1.5 rounded-2xl border p-2.5',
                      tone.border,
                      tone.panel,
                    )}
                  >
                    {dataWorkflow.map((step) => (
                      <div key={step} className="min-w-0">
                        <span className="block truncate font-mono text-[0.42rem] uppercase tracking-[0.12em] text-fog/65">
                          {step}
                        </span>
                        <span className="mt-2 block h-0.5 overflow-hidden rounded-full bg-white/[0.07]">
                          <span
                            className={cn(
                              'block h-full w-full rounded-full bg-gradient-to-r to-transparent',
                              tone.line,
                            )}
                          />
                        </span>
                      </div>
                    ))}
                  </div>
                ) : null}

                <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 rounded-full border border-line/70 bg-white/[0.025] px-2.5 py-1 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-fog/80 transition-colors duration-300 hover:border-line-bright hover:text-mist"
                    >
                      <span
                        aria-hidden="true"
                        className="size-1 rounded-full bg-fog/40"
                      />
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
