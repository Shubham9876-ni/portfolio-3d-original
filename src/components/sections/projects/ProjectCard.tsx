import type { Project } from '@/data'
import { ArrowUpRightIcon } from '@/components/ui'
import { cn } from '@/lib/utils'
import { ProjectPreview } from './ProjectPreview'

const toneStyles: Record<
  Project['tone'],
  { hover: string; text: string; dot: string }
> = {
  aura: {
    hover: 'hover:border-aura/35 hover:shadow-aura',
    text: 'text-aura',
    dot: 'bg-aura',
  },
  azure: {
    hover: 'hover:border-azure/35 hover:shadow-azure',
    text: 'text-azure',
    dot: 'bg-azure',
  },
  ember: {
    hover: 'hover:border-ember/35 hover:shadow-ember',
    text: 'text-ember',
    dot: 'bg-ember',
  },
}

export interface ProjectCardProps {
  project: Project
  className?: string
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  const liveUrl = project.links.live?.trim()
  const githubUrl = project.links.github?.trim()
  const tone = toneStyles[project.tone]
  const hasLinks = Boolean(liveUrl || githubUrl)

  return (
    <article
      data-project-card
      className={cn(
        'group relative flex h-full w-full flex-col overflow-hidden rounded-[1.75rem] border border-line/80 bg-[linear-gradient(155deg,rgba(18,16,26,0.97)_0%,rgba(10,8,16,0.98)_62%,rgba(8,6,13,0.99)_100%)] shadow-card transition-[transform,border-color,box-shadow] duration-500 ease-out hover:-translate-y-1 focus-within:-translate-y-1 focus-within:border-line-bright',
        tone.hover,
        className,
      )}
    >
      <ProjectPreview
        project={project}
        className="h-60 shrink-0 md:h-auto md:min-h-0 md:flex-1"
      />

      <div className="flex shrink-0 flex-col p-5 sm:p-6">
        <div className="flex items-center gap-3 font-mono text-[0.5rem] uppercase tracking-[0.2em] text-fog/65">
          <span className={cn('font-medium', tone.text)}>{project.number}</span>
          <span aria-hidden="true" className="h-px flex-1 bg-line/70" />
          <span>{project.category}</span>
          {project.year ? (
            <span className="text-fog/40">{project.year}</span>
          ) : null}
        </div>

        <div className="mt-4">
          <h3 className="font-display text-[clamp(1.55rem,2.2vw,2.1rem)] font-semibold leading-none tracking-[-0.045em] text-mist">
            {project.title}
          </h3>
          <p className="mt-1.5 text-[0.8125rem] leading-5 text-fog">
            {project.subtitle}
          </p>
        </div>

        <p className="mt-3 text-[0.8125rem] leading-5 text-fog/85 md:line-clamp-2 lg:line-clamp-3">
          {project.description}
        </p>

        {project.teamSize || project.mentor || project.period ? (
          <p className="mt-2 text-[0.6875rem] leading-5 text-fog/65">
            {[
              project.teamSize ? `Team of ${project.teamSize}` : null,
              project.mentor ? `Mentor: ${project.mentor}` : null,
              project.period,
            ]
              .filter(Boolean)
              .join(' · ')}
          </p>
        ) : null}

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1.5 rounded-full border border-line/70 bg-white/[0.025] px-2.5 py-1 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-fog/80"
            >
              <span
                aria-hidden="true"
                className={cn('size-1 rounded-full opacity-70', tone.dot)}
              />
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between gap-4 border-t border-line/60 pt-4">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            {liveUrl ? (
              <a
                href={liveUrl}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  'group/link inline-flex items-center gap-1.5 rounded-full border border-line bg-white/[0.035] px-3 py-1.5 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-mist transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.07]',
                )}
              >
                Live site
                <ArrowUpRightIcon className="size-3 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
              </a>
            ) : null}

            {githubUrl ? (
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="group/link inline-flex items-center gap-1.5 rounded-full border border-line bg-white/[0.035] px-3 py-1.5 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-mist transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.07]"
              >
                GitHub
                <ArrowUpRightIcon className="size-3 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
              </a>
            ) : null}

            {!hasLinks ? (
              <span className="font-mono text-[0.48rem] uppercase tracking-[0.14em] text-fog/50">
                Project links not provided
              </span>
            ) : null}
          </div>

          {project.role ? (
            <span className="hidden shrink-0 font-mono text-[0.44rem] uppercase tracking-[0.12em] text-fog/45 sm:inline">
              {project.role}
            </span>
          ) : null}
        </div>
      </div>
    </article>
  )
}
