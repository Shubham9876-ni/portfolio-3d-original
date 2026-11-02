import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

const tones = {
  neutral: 'border-line bg-white/[0.035] text-fog',
  aura: 'border-aura/25 bg-aura/10 text-aura',
  azure: 'border-azure/25 bg-azure/10 text-azure',
  ember: 'border-ember/25 bg-ember/10 text-ember',
} as const

export type BadgeTone = keyof typeof tones

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone
  dot?: boolean
}

export function Badge({
  tone = 'neutral',
  dot = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[0.625rem] font-medium uppercase leading-none tracking-[0.18em]',
        tones[tone],
        className,
      )}
      {...props}
    >
      {dot ? (
        <span
          aria-hidden="true"
          className="size-1.5 rounded-full bg-current shadow-[0_0_10px_currentColor]"
        />
      ) : null}
      {children}
    </span>
  )
}
