import { Reveal } from '@/components/animations'
import { Section } from '@/components/layout'
import { Badge, Card, CheckIcon, SectionHeading } from '@/components/ui'
import { experience } from '@/data'

export function ExperienceSection() {
  return (
    <Section
      id="experience"
      aria-labelledby="experience-title"
      spacing="roomy"
      className="relative isolate overflow-hidden border-b border-line/50"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -left-32 bottom-10 size-[28rem] rounded-full bg-ember/[0.035] blur-[140px]" />
      </div>

      <Reveal>
        <SectionHeading
          id="experience-title"
          eyebrow="07 / Experience & responsibility"
          title={
            <>
              Placement Cell{' '}
              <span className="text-ember">Coordinator.</span>
            </>
          }
          description="A position of responsibility supporting placement activities, recruitment communication and coordination between students and the university placement cell."
        />
      </Reveal>

      <div className="mt-14 grid gap-5 lg:grid-cols-[0.82fr_1.18fr]">
        <Reveal delay={0.06}>
          <Card
            padding="none"
            accent="ember"
            className="flex h-full flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 border-b border-line/60 px-6 py-4">
              <span className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-fog/60">
                Position
              </span>
              <Badge tone="ember" dot>
                {experience.status}
              </Badge>
            </div>

            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <span className="font-display text-7xl font-semibold leading-none tracking-[-0.08em] text-white/[0.055]">
                01
              </span>

              <h3 className="mt-8 text-balance font-display text-2xl font-semibold leading-tight tracking-[-0.04em] text-mist sm:text-3xl">
                {experience.role}
              </h3>
              <p className="mt-2 text-sm leading-6 text-fog">
                {experience.organisation}
              </p>

              <p className="mt-6 max-w-md text-sm leading-7 text-fog/80">
                {experience.summary}
              </p>

              <div className="mt-auto flex flex-wrap gap-2 pt-8">
                {experience.focus.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-ember/20 bg-ember/[0.06] px-2.5 py-1 font-mono text-[0.48rem] uppercase tracking-[0.12em] text-ember"
                  >
                    <span
                      aria-hidden="true"
                      className="size-1 rounded-full bg-ember/70"
                    />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Card>
        </Reveal>

        <Reveal delay={0.12}>
          <Card
            variant="glass"
            padding="none"
            className="h-full overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 border-b border-line/60 px-6 py-4">
              <span className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-fog/60">
                Responsibilities
              </span>
              <span className="font-mono text-[0.48rem] uppercase tracking-[0.14em] text-fog/40">
                {String(experience.responsibilities.length).padStart(2, '0')}{' '}
                points
              </span>
            </div>

            <ol className="px-6 sm:px-8">
              {experience.responsibilities.map((responsibility, index) => (
                <li
                  key={responsibility}
                  className="group flex items-start gap-4 border-b border-line/45 py-5 last:border-none"
                >
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-ember/20 bg-ember/[0.07] text-ember transition-colors duration-300 group-hover:border-ember/40 group-hover:bg-ember/[0.12]">
                    <CheckIcon className="size-3" />
                  </span>
                  <span className="flex min-w-0 flex-1 items-start justify-between gap-5">
                    <span className="text-sm leading-6 text-mist/85">
                      {responsibility}
                    </span>
                    <span className="mt-0.5 shrink-0 font-mono text-[0.46rem] tracking-[0.12em] text-fog/35">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="border-t border-line/60 px-6 py-4 sm:px-8">
              <p className="font-mono text-[0.48rem] uppercase leading-5 tracking-[0.14em] text-fog/50">
                {experience.organisation} · {experience.location}
              </p>
            </div>
          </Card>
        </Reveal>
      </div>
    </Section>
  )
}
