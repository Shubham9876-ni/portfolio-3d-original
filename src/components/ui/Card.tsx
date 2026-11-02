import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

const variants = {
  surface:
    'border-line/90 bg-surface/70 shadow-card backdrop-blur-xl',
  glass: 'border-white/[0.08] bg-white/[0.035] backdrop-blur-xl',
  ghost: 'border-transparent bg-transparent',
} as const

const paddings = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-7 sm:p-8',
} as const

const accents = {
  none: '',
  aura: 'bg-aura/[0.18]',
  azure: 'bg-azure/[0.16]',
  ember: 'bg-ember/[0.14]',
} as const

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: keyof typeof variants
  padding?: keyof typeof paddings
  accent?: keyof typeof accents
  interactive?: boolean
}

export function Card({
  variant = 'surface',
  padding = 'md',
  accent = 'none',
  interactive = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-3xl border',
        variants[variant],
        paddings[padding],
        interactive &&
          'transition duration-500 hover:-translate-y-1 hover:border-line-bright hover:shadow-aura',
        className,
      )}
      {...props}
    >
      {accent !== 'none' ? (
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full blur-[90px]',
            accents[accent],
          )}
        />
      ) : null}
      {children}
    </div>
  )
}
