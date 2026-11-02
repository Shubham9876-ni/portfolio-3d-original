import type { HTMLAttributes } from 'react'
import { Container, type ContainerSize } from '@/components/ui/Container'
import { cn } from '@/lib/utils'

const spacing = {
  none: '',
  compact: 'py-16 sm:py-20',
  default: 'py-24 sm:py-32',
  roomy: 'py-32 sm:py-44',
} as const

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  spacing?: keyof typeof spacing
  size?: ContainerSize
  contained?: boolean
  containerClassName?: string
}

export function Section({
  spacing: sectionSpacing = 'default',
  size = 'xl',
  contained = true,
  className,
  containerClassName,
  children,
  ...props
}: SectionProps) {
  const content = contained ? (
    <Container size={size} className={containerClassName}>
      {children}
    </Container>
  ) : (
    children
  )

  return (
    <section className={cn(spacing[sectionSpacing], className)} {...props}>
      {content}
    </section>
  )
}
