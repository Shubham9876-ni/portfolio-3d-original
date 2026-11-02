import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  titleAs?: 'h1' | 'h2' | 'h3'
  className?: string
  descriptionClassName?: string
  id?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  titleAs = 'h2',
  className,
  descriptionClassName,
  id,
}: SectionHeadingProps) {
  const Title = titleAs
  const centered = align === 'center'

  return (
    <div
      className={cn(
        'flex max-w-3xl flex-col',
        centered && 'mx-auto items-center text-center',
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            'mb-5 flex items-center gap-3 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-fog',
            centered && 'justify-center',
          )}
        >
          <span
            aria-hidden="true"
            className="h-px w-8 bg-gradient-to-r from-aura to-azure"
          />
          {eyebrow}
        </p>
      ) : null}
      <Title
        id={id}
        className="text-balance font-display text-[clamp(2.25rem,4.4vw,4.25rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-mist"
      >
        {title}
      </Title>
      {description ? (
        <p
          className={cn(
            'mt-6 max-w-2xl text-pretty text-base leading-7 text-fog sm:text-lg sm:leading-8',
            descriptionClassName,
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
