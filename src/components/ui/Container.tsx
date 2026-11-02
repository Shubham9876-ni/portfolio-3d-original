import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

const sizes = {
  sm: 'max-w-3xl',
  md: 'max-w-5xl',
  lg: 'max-w-6xl',
  xl: 'max-w-7xl',
  full: 'max-w-none',
} as const

export type ContainerSize = keyof typeof sizes

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize
}

export function Container({
  className,
  size = 'xl',
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-5 sm:px-8 lg:px-12',
        sizes[size],
        className,
      )}
      {...props}
    />
  )
}
