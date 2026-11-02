import { Reveal } from '@/components/animations'
import { Section } from '@/components/layout'
import { Badge, Card, SectionHeading } from '@/components/ui'
import { profile } from '@/data'
import { cn } from '@/lib/utils'

function ProfileSignal() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 grid-field opacity-45" />
      <div className="absolute left-1/2 top-1/2 size-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(167,123,255,0.2),rgba(93,140,255,0.06)_46%,transparent_72%)] blur-2xl" />

      <svg
        viewBox="0 0 320 256"
        fill="none"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="profile-ring" x1="60" y1="40" x2="264" y2="220">
            <stop offset="0%" stopColor="#a77bff" stopOpacity="0.7" />
            <stop offset="55%" stopColor="#5d8cff" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ff9c63" stopOpacity="0.16" />
          </linearGradient>
          <linearGradient id="profile-line" x1="80" y1="78" x2="240" y2="178">
            <stop offset="0%" stopColor="#a77bff" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#5d8cff" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        <g transform="translate(160 128)">
          <ellipse
            rx="98"
            ry="40"
            transform="rotate(-19)"
            stroke="url(#profile-ring)"
            strokeWidth="0.8"
          />
          <ellipse
            rx="83"
            ry="31"
            transform="rotate(28)"
            stroke="rgba(93,140,255,0.28)"
            strokeWidth="0.7"
            strokeDasharray="2 6"
          />
          <circle r="59" stroke="rgba(255,255,255,0.11)" strokeWidth="0.8" />
          <circle r="43" stroke="rgba(167,123,255,0.18)" strokeWidth="0.7" />

          <path
            d="M-76 -19 C-42 -68 35 -67 82 -26"
            stroke="url(#profile-line)"
            strokeWidth="0.8"
          />
          <path
            d="M-58 44 C-16 74 43 65 77 26"
            stroke="rgba(255,156,99,0.3)"
            strokeWidth="0.8"
          />
          <path d="M-40 -60 L-19 -39" stroke="rgba(167,123,255,0.3)" />
          <path d="M62 -44 L78 -27" stroke="rgba(93,140,255,0.3)" />

          <circle cx="-76" cy="-19" r="2.4" fill="#a77bff" />
          <circle cx="-76" cy="-19" r="6" fill="rgba(167,123,255,0.14)" />
          <circle cx="82" cy="-26" r="2.2" fill="#5d8cff" />
          <circle cx="82" cy="-26" r="5.5" fill="rgba(93,140,255,0.14)" />
          <circle cx="77" cy="26" r="2" fill="#ff9c63" />
          <circle cx="77" cy="26" r="5" fill="rgba(255,156,99,0.12)" />
        </g>
      </svg>

      <div className="absolute left-[9%] top-[17%] rounded-full border border-aura/20 bg-void/60 px-2 py-1 font-mono text-[0.45rem] uppercase tracking-[0.16em] text-aura backdrop-blur-sm">
        Data
      </div>
      <div className="absolute right-[9%] top-[28%] rounded-full border border-azure/20 bg-void/60 px-2 py-1 font-mono text-[0.45rem] uppercase tracking-[0.16em] text-azure backdrop-blur-sm">
        Models
      </div>
      <div className="absolute bottom-[20%] left-[23%] rounded-full border border-ember/20 bg-void/60 px-2 py-1 font-mono text-[0.45rem] uppercase tracking-[0.16em] text-ember backdrop-blur-sm">
        Systems
      </div>

      <div className="absolute left-1/2 top-1/2 grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/12 bg-[radial-gradient(circle_at_34%_26%,rgba(207,192,255,0.24),rgba(23,20,35,0.94)_62%,rgba(5,4,8,0.98)_100%)] shadow-[0_0_60px_rgba(167,123,255,0.22)]">
        <span className="text-gradient font-display text-3xl font-semibold tracking-[-0.08em]">
          {profile.initials}
        </span>
      </div>
    </div>
  )
}

const focusDots = ['bg-aura', 'bg-azure', 'bg-ember', 'bg-mist/70'] as const

export function AboutSection() {
  return (
    <Section
      id="about"
      aria-labelledby="about-title"
      spacing="roomy"
      className="relative isolate overflow-hidden border-b border-line/50"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -left-40 top-16 size-[34rem] rounded-full bg-aura/[0.055] blur-[150px]" />
        <div className="absolute -right-32 bottom-0 size-[30rem] rounded-full bg-azure/[0.045] blur-[140px]" />
      </div>

      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:items-start lg:gap-16">
        <div>
          <Reveal>
            <Badge tone="aura" dot>
              Profile / 05
            </Badge>
          </Reveal>

          <Reveal delay={0.08}>
            <SectionHeading
              className="mt-7"
              id="about-title"
              eyebrow="About me"
              title={profile.name}
              description={profile.summary}
            />
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-8 max-w-2xl space-y-5 border-l border-line/70 pl-5 sm:pl-6">
              {profile.about.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-pretty text-sm leading-7 text-fog/90 sm:text-[0.9375rem] sm:leading-8"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-8">
              <p className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-fog/60">
                Current focus
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {profile.focusAreas.map((area, index) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-2 rounded-full border border-line/80 bg-white/[0.03] px-3 py-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-fog"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'size-1 rounded-full opacity-80',
                        focusDots[index % focusDots.length],
                      )}
                    />
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-7">
              <p className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-fog/60">
                Personal interests
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {profile.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-line/70 px-3 py-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-fog/80"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:pt-12">
          <Card
            variant="glass"
            padding="none"
            className="overflow-hidden rounded-[1.75rem] border-white/[0.09] bg-[linear-gradient(160deg,rgba(20,17,29,0.9),rgba(8,6,13,0.96))]"
          >
            <div className="relative h-60 border-b border-line/60 sm:h-64">
              <ProfileSignal />
            </div>

            <div className="flex items-center justify-between gap-4 border-b border-line/60 px-5 py-4">
              <span className="inline-flex items-center gap-2 font-mono text-[0.5rem] uppercase tracking-[0.18em] text-fog/70">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-ember shadow-[0_0_10px_rgba(255,156,99,0.8)]"
                />
                {profile.role}
              </span>
              <span className="shrink-0 font-mono text-[0.48rem] uppercase tracking-[0.12em] text-fog/45">
                2025—2027
              </span>
            </div>

            <dl>
              {profile.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid gap-1.5 border-b border-line/45 px-5 py-4 last:border-none sm:grid-cols-[5.75rem_1fr] sm:items-baseline sm:gap-4"
                >
                  <dt className="font-mono text-[0.48rem] uppercase tracking-[0.16em] text-fog/50">
                    {fact.label}
                  </dt>
                  <dd className="text-[0.8125rem] leading-5 text-mist/90">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Card>
        </Reveal>
      </div>
    </Section>
  )
}
