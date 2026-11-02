import { Reveal } from '@/components/animations'
import { Section } from '@/components/layout'
import {
  Badge,
  Card,
} from '@/components/ui'
import { resume } from '@/data'

function ResumeDocument() {
  return (
    <div
      aria-hidden="true"
      className="relative grid size-20 place-items-center rounded-2xl border border-white/10 bg-[linear-gradient(150deg,rgba(167,123,255,0.16),rgba(93,140,255,0.06)_55%,rgba(8,6,13,0.9))]"
    >
      <div className="absolute inset-0 rounded-2xl bg-aura/[0.04] blur-xl" />
      <svg
        viewBox="0 0 40 48"
        fill="none"
        className="relative h-10 w-9"
        aria-hidden="true"
      >
        <path
          d="M6 2.5h18l10 10v33H6z"
          stroke="rgba(243,240,250,0.74)"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M24 2.5v10h10"
          stroke="rgba(167,123,255,0.75)"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M12 19h16M12 25h16M12 31h11M12 37h8" stroke="rgba(155,149,167,0.7)" strokeWidth="1" strokeLinecap="round" />
      </svg>
    </div>
  )
}

export function ResumeSection() {
  return (
    <Section
      id="resume"
      aria-labelledby="resume-title"
      spacing="roomy"
      className="relative isolate overflow-hidden border-b border-line/50"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-1/2 size-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-aura/[0.055] blur-[160px]" />
        <div className="absolute -right-24 bottom-0 size-[24rem] rounded-full bg-azure/[0.045] blur-[130px]" />
      </div>

      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-line/80 bg-[linear-gradient(128deg,rgba(20,17,29,0.96)_0%,rgba(10,8,16,0.98)_54%,rgba(8,6,13,0.99)_100%)] shadow-card sm:rounded-[2.5rem]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grid-field opacity-25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-24 size-72 rounded-full bg-aura/10 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aura/40 to-transparent"
          />

          <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:p-14">
            <div>
              <Badge tone="aura" dot>
                Resume / 10
              </Badge>

              <h2
                id="resume-title"
                className="mt-7 max-w-xl text-balance font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-mist"
              >
                Resume{' '}
                <span className="text-gradient">PDF pending.</span>
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-7 text-fog/85 sm:text-base sm:leading-8">
                The current PDF is a portfolio-template document, not my resume.
                A verified resume will be added here when available.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {resume.highlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="rounded-full border border-line/70 bg-white/[0.025] px-3 py-1.5 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-fog/65"
                  >
                    {highlight}
                  </span>
                ))}
              </div>

              <p className="mt-8 font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-ember">
                Resume file needs to be replaced manually.
              </p>
            </div>

            <Card
              variant="glass"
              padding="lg"
              className="rounded-[1.75rem] border-white/[0.09] bg-white/[0.035]"
            >
              <div className="flex items-start justify-between gap-4">
                <ResumeDocument />
                <span className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-fog/40">
                  Awaiting verified PDF
                </span>
              </div>

              <p className="mt-2 text-xs leading-5 text-fog/70">
                The existing public PDF has not been changed. It should be
                replaced with the correct resume before sharing this site.
              </p>

              <div className="mt-6 flex items-center gap-2 border-t border-line/60 pt-4 font-mono text-[0.46rem] uppercase tracking-[0.14em] text-fog/45">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-ember shadow-[0_0_9px_rgba(255,156,99,0.65)]"
                />
                No resume download is currently linked.
              </div>
            </Card>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
