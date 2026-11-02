import type { ComponentType } from 'react'
import type { Project } from '@/data'
import { cn } from '@/lib/utils'

const previewGlow: Record<Project['tone'], string> = {
  aura: 'bg-aura/20',
  azure: 'bg-azure/20',
  ember: 'bg-ember/20',
}

const trustModels = [
  {
    label: 'Text',
    tone: 'text-azure',
    dot: 'bg-azure',
    path: 'M1 24 L11 17 L20 20 L31 9 L41 13 L59 3',
  },
  {
    label: 'Image',
    tone: 'text-aura',
    dot: 'bg-aura',
    path: 'M1 22 L12 19 L22 13 L33 16 L44 7 L59 6',
  },
  {
    label: 'Audio',
    tone: 'text-ember',
    dot: 'bg-ember',
    path: 'M1 9 L12 13 L22 8 L31 18 L42 14 L59 24',
  },
]

const waveform = [22, 48, 34, 70, 44, 86, 58, 31, 64, 92, 54, 37, 72, 45, 28]

const heatCells = Array.from({ length: 48 }, (_, index) => ({
  opacity: 0.1 + ((index * 37) % 9) * 0.075,
  hot: index === 17 || index === 30 || index === 41,
  warm: index % 7 === 0 || index % 11 === 0,
}))

function TrustLayerPreview() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-4 font-mono text-[0.48rem] uppercase tracking-[0.18em] text-fog/70">
        <span className="inline-flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-ember shadow-[0_0_8px_rgba(255,156,99,0.9)]" />
          Detection modalities
        </span>
        <span>Text · Image · Audio</span>
      </div>

      <div className="mt-3 grid min-h-0 flex-1 grid-cols-3 gap-2">
        {trustModels.map((model, index) => (
          <div
            key={model.label}
            className={cn(
              'relative flex min-w-0 flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.035] p-2.5 transition-transform duration-700 group-hover:-translate-y-0.5',
              index === 1 && 'border-aura/20 bg-aura/[0.045]',
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="truncate font-mono text-[0.42rem] uppercase tracking-[0.14em] text-fog/70">
                {model.label}
              </span>
              <span className={cn('size-1.5 shrink-0 rounded-full', model.dot)} />
            </div>

            <svg
              viewBox="0 0 60 28"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
              className={cn('mt-2 h-6 w-full opacity-75', model.tone)}
            >
              <path
                d={model.path}
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            <p className={cn('mt-2 font-mono text-[0.4rem] uppercase tracking-[0.12em]', model.tone)}>
              Model input
            </p>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-aura/20 bg-aura/[0.06] px-3 py-2">
        <span className="inline-flex items-center gap-2 font-mono text-[0.46rem] uppercase tracking-[0.14em] text-mist">
          <span className="grid size-4 place-items-center rounded-full bg-aura/20 text-[0.5rem] text-aura">
            ✓
          </span>
          Preprocessing → inference
        </span>
        <span className="font-mono text-[0.42rem] uppercase tracking-[0.12em] text-fog/55">
          Model integration
        </span>
      </div>
    </div>
  )
}

function InterviewPreview() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-4 font-mono text-[0.48rem] uppercase tracking-[0.18em] text-fog/70">
        <span className="inline-flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-ember shadow-[0_0_8px_rgba(255,156,99,0.9)]" />
          Interview agent
        </span>
        <span>Project preview</span>
      </div>

      <div className="mt-3 grid min-h-0 flex-1 grid-cols-[0.82fr_1.18fr] gap-2">
        <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-xl border border-azure/20 bg-azure/[0.045]">
          <div className="absolute size-24 rounded-full border border-azure/15" />
          <div className="absolute size-16 rounded-full border border-azure/25" />
          <div className="absolute size-24 animate-pulse-soft rounded-full bg-azure/10 blur-xl" />
          <div className="relative grid size-10 place-items-center rounded-full border border-azure/40 bg-[radial-gradient(circle_at_35%_30%,rgba(190,214,255,0.7),rgba(93,140,255,0.28)_45%,rgba(8,6,13,0.9)_100%)] shadow-[0_0_32px_rgba(93,140,255,0.4)]">
            <span className="size-2 rounded-full bg-mist/90 shadow-[0_0_12px_rgba(243,240,250,0.8)]" />
          </div>

          <div className="absolute inset-x-3 bottom-2.5 flex h-7 items-end justify-center gap-[3px]">
            {waveform.map((height, index) => (
              <span
                key={index}
                className="w-[2px] animate-pulse-soft rounded-full bg-azure/80"
                style={{
                  height: `${height}%`,
                  animationDelay: `${index * 90}ms`,
                  animationDuration: `${1600 + (index % 5) * 220}ms`,
                }}
              />
            ))}
          </div>

          <span className="absolute left-2.5 top-2.5 font-mono text-[0.4rem] uppercase tracking-[0.14em] text-azure/80">
            Interview flow
          </span>
        </div>

        <div className="flex min-w-0 flex-col rounded-xl border border-white/[0.08] bg-white/[0.03] p-3">
          <p className="font-mono text-[0.42rem] uppercase tracking-[0.14em] text-fog/55">
            Project details
          </p>
          <p className="mt-1.5 line-clamp-2 text-[0.62rem] leading-4 text-mist/90">
            AI Interview Agent
          </p>

          <div className="mt-2.5 space-y-1.5">
            <span className="block h-1 w-[92%] rounded-full bg-white/15" />
            <span className="block h-1 w-[76%] rounded-full bg-white/10" />
            <span className="block h-1 w-[84%] rounded-full bg-white/[0.07]" />
          </div>

          <div className="mt-auto flex items-end justify-between gap-2 pt-2">
            <p className="font-display text-xl font-semibold leading-none tracking-[-0.04em] text-mist">
              AI
            </p>
            <span className="rounded-full border border-azure/25 bg-azure/10 px-2 py-1 font-mono text-[0.38rem] uppercase tracking-[0.1em] text-azure">
              Interview
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

function FaersPreview() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-4 font-mono text-[0.48rem] uppercase tracking-[0.18em] text-fog/70">
        <span className="inline-flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-ember shadow-[0_0_8px_rgba(255,156,99,0.9)]" />
          Signal map
        </span>
        <span>Analysis view</span>
      </div>

      <div className="relative mt-3 min-h-0 flex-1 overflow-hidden rounded-xl border border-white/[0.08] bg-void/45">
        <div className="absolute inset-2 grid grid-cols-12 grid-rows-4 gap-1">
          {heatCells.map((cell, index) => (
            <span
              key={index}
              className={cn(
                'rounded-[2px]',
                cell.hot
                  ? 'bg-ember'
                  : cell.warm
                    ? 'bg-aura'
                    : 'bg-azure',
              )}
              style={{ opacity: cell.hot ? 0.95 : cell.opacity }}
            />
          ))}
        </div>

        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
        >
          <path
            d="M0 76 C12 73 18 60 27 63 S40 51 51 49 S67 38 76 41 S90 20 100 16"
            stroke="rgba(255,156,99,0.9)"
            strokeWidth="0.8"
            vectorEffect="non-scaling-stroke"
          />
          <circle cx="76" cy="41" r="1.6" fill="#f3f0fa" />
          <circle cx="76" cy="41" r="4" fill="rgba(255,156,99,0.16)" />
        </svg>

        <span className="absolute left-3 top-3 rounded-full border border-ember/25 bg-void/80 px-2 py-1 font-mono text-[0.38rem] uppercase tracking-[0.1em] text-ember backdrop-blur-sm">
          FAERS analysis
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 font-mono text-[0.42rem] uppercase tracking-[0.12em] text-fog/55">
        <span>Illustrative visualization</span>
        <span>Metrics omitted</span>
      </div>
    </div>
  )
}

function PortfolioPreview() {
  return (
    <div className="relative h-full overflow-hidden">
      <div className="flex items-center justify-between gap-4 font-mono text-[0.48rem] uppercase tracking-[0.18em] text-fog/70">
        <span className="inline-flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-ember shadow-[0_0_8px_rgba(255,156,99,0.9)]" />
          Portfolio scene
        </span>
        <span>Three.js / WebGL</span>
      </div>

      <div className="absolute inset-x-0 top-8 bottom-0 flex items-center justify-center">
        <div className="absolute size-[62%] rounded-full bg-[radial-gradient(circle,rgba(93,140,255,0.2),rgba(167,123,255,0.08)_46%,transparent_70%)] blur-2xl" />

        <svg
          viewBox="0 0 220 220"
          fill="none"
          aria-hidden="true"
          className="relative size-[86%] max-h-[94%] transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        >
          <defs>
            <radialGradient id="preview-portfolio-sphere" cx="36%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#263d72" />
              <stop offset="52%" stopColor="#111a35" />
              <stop offset="100%" stopColor="#050812" />
            </radialGradient>
            <linearGradient id="preview-portfolio-rim" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a77bff" />
              <stop offset="52%" stopColor="#5d8cff" />
              <stop offset="100%" stopColor="#a77bff" stopOpacity="0.15" />
            </linearGradient>
          </defs>

          <circle
            cx="110"
            cy="110"
            r="73"
            fill="url(#preview-portfolio-sphere)"
            stroke="url(#preview-portfolio-rim)"
            strokeWidth="1.1"
          />
          <circle cx="110" cy="110" r="73" fill="url(#preview-portfolio-sphere)" opacity="0.45" />

          <g stroke="#8ba8ff" strokeOpacity="0.3" strokeWidth="0.7">
            <ellipse cx="110" cy="110" rx="73" ry="24" />
            <ellipse cx="110" cy="110" rx="73" ry="48" />
            <ellipse cx="110" cy="110" rx="24" ry="73" />
            <ellipse cx="110" cy="110" rx="48" ry="73" />
            <path d="M37 110h146" />
            <path d="M110 37v146" />
          </g>

          <g fill="#a9c2ff">
            <circle cx="73" cy="76" r="1.8" />
            <circle cx="154" cy="92" r="1.4" />
            <circle cx="126" cy="159" r="1.7" />
            <circle cx="62" cy="138" r="1.2" />
            <circle cx="96" cy="53" r="1.2" />
          </g>

          <path
            d="M62 138 Q 104 60 154 92"
            stroke="rgba(167,123,255,0.75)"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
          <path
            d="M73 76 Q 126 92 126 159"
            stroke="rgba(93,140,255,0.6)"
            strokeWidth="0.9"
            strokeLinecap="round"
          />

          <ellipse
            cx="110"
            cy="110"
            rx="94"
            ry="34"
            transform="rotate(-17 110 110)"
            stroke="rgba(93,140,255,0.22)"
            strokeWidth="0.8"
          />
          <ellipse
            cx="110"
            cy="110"
            rx="88"
            ry="28"
            transform="rotate(28 110 110)"
            stroke="rgba(167,123,255,0.16)"
            strokeWidth="0.8"
            strokeDasharray="2 7"
          />
          <circle cx="196" cy="92" r="2" fill="#a77bff" />
          <circle cx="196" cy="92" r="5" fill="rgba(167,123,255,0.16)" />
        </svg>

        <span className="absolute right-[8%] top-[24%] rounded-full border border-azure/25 bg-void/70 px-2 py-1 font-mono text-[0.4rem] uppercase tracking-[0.12em] text-azure backdrop-blur-sm">
          R3F
        </span>
        <span className="absolute bottom-[26%] left-[7%] rounded-full border border-aura/25 bg-void/70 px-2 py-1 font-mono text-[0.4rem] uppercase tracking-[0.12em] text-aura backdrop-blur-sm">
          GLSL
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 font-mono text-[0.42rem] uppercase tracking-[0.14em] text-fog/50">
        <span>Scroll-driven narrative</span>
        <span>Custom shaders</span>
      </div>
    </div>
  )
}

function MiniJiraPreview() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-4 font-mono text-[0.48rem] uppercase tracking-[0.18em] text-fog/70">
        <span>Project board</span>
        <span>Task workflow</span>
      </div>
      <div className="mt-4 grid min-h-0 flex-1 grid-cols-3 gap-2">
        {['To do', 'In progress', 'Done'].map((column, index) => (
          <div
            key={column}
            className="flex min-w-0 flex-col gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] p-2"
          >
            <span className="truncate font-mono text-[0.42rem] uppercase tracking-[0.1em] text-fog/65">
              {column}
            </span>
            {[0, 1].slice(index === 2 ? 1 : 0).map((item) => (
              <div
                key={item}
                className="rounded-lg border border-line/70 bg-void/70 p-2"
              >
                <span className="block h-1 w-3/4 rounded-full bg-mist/20" />
                <span className="mt-2 block h-1 w-1/2 rounded-full bg-azure/35" />
              </div>
            ))}
          </div>
        ))}
      </div>
      <p className="mt-3 font-mono text-[0.42rem] uppercase tracking-[0.14em] text-fog/50">
        Project and task management
      </p>
    </div>
  )
}

const previews: Record<Project['visual'], ComponentType> = {
  trustlayer: TrustLayerPreview,
  'mini-jira': MiniJiraPreview,
  interview: InterviewPreview,
  faers: FaersPreview,
  portfolio: PortfolioPreview,
}

export interface ProjectPreviewProps {
  project: Project
  className?: string
}

export function ProjectPreview({ project, className }: ProjectPreviewProps) {
  const Preview = previews[project.visual]

  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative isolate overflow-hidden border-b border-line/60 bg-[#07050c]',
        className,
      )}
    >
      <div
        className={cn(
          'pointer-events-none absolute -right-14 -top-16 size-56 rounded-full blur-[80px]',
          previewGlow[project.tone],
        )}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_0%,rgba(255,255,255,0.055),transparent_44%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_84%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/55 via-transparent to-transparent" />

      <div className="relative h-full p-4 sm:p-5">
        <Preview />
      </div>
    </div>
  )
}
