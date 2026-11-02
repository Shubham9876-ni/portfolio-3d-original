import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from 'react'
import { cn } from '@/lib/utils'

const variants = {
  primary:
    'bg-[linear-gradient(115deg,#f8f5ff_0%,#c9b6ff_100%)] text-void shadow-[0_12px_40px_-16px_rgba(167,123,255,0.7)] hover:brightness-110',
  secondary:
    'border border-line bg-white/[0.045] text-mist hover:border-aura/40 hover:bg-white/[0.075]',
  ghost: 'text-fog hover:bg-white/[0.055] hover:text-mist',
  accent:
    'border border-ember/30 bg-ember/10 text-ember hover:bg-ember/[0.16]',
} as const

const sizes = {
  sm: 'h-9 px-4 text-xs',
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-7 text-[0.95rem]',
} as const

interface ButtonBaseProps {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
  fullWidth?: boolean
  className?: string
  children: ReactNode
}

type ButtonElementProps = ButtonBaseProps &
  Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    keyof ButtonBaseProps | 'children'
  > & {
    href?: undefined
  }

type AnchorElementProps = ButtonBaseProps &
  Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    keyof ButtonBaseProps | 'children'
  > & {
    href: string
  }

export type ButtonProps = ButtonElementProps | AnchorElementProps

const base =
  'group relative inline-flex select-none items-center justify-center gap-2.5 rounded-full font-sans font-semibold tracking-[-0.01em] transition duration-300 active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aura focus-visible:ring-offset-2 focus-visible:ring-offset-void disabled:pointer-events-none disabled:opacity-45'

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    icon,
    iconPosition = 'right',
    fullWidth = false,
    className,
    children,
    ...rest
  } = props

  const classes = cn(
    base,
    variants[variant],
    sizes[size],
    fullWidth && 'w-full',
    className,
  )

  const content = (
    <>
      {icon && iconPosition === 'left' ? (
        <span
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:-translate-x-0.5"
        >
          {icon}
        </span>
      ) : null}
      <span>{children}</span>
      {icon && iconPosition === 'right' ? (
        <span
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-x-0.5"
        >
          {icon}
        </span>
      ) : null}
    </>
  )

  if (props.href !== undefined) {
    return (
      <a
        href={props.href}
        className={classes}
        {...(rest as Omit<
          AnchorHTMLAttributes<HTMLAnchorElement>,
          'className' | 'children'
        >)}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      className={classes}
      {...(rest as Omit<
        ButtonHTMLAttributes<HTMLButtonElement>,
        'className' | 'children'
      >)}
    >
      {content}
    </button>
  )
}
