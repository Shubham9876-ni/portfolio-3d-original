import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react'
import { useActiveSection, useScrollLock } from '@/components/animations'
import { navigation, siteConfig } from '@/data'
import { cn } from '@/lib/utils'
import {
  ArrowUpRightIcon,
  Button,
  CloseIcon,
  Container,
  DownloadIcon,
  MenuIcon,
} from '../ui'

const sectionHrefs = navigation.map((item) => item.href)

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const activeHref = useActiveSection(sectionHrefs)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const mobileNavigationRef = useRef<HTMLDivElement>(null)

  useScrollLock(isOpen)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const desktopQuery = window.matchMedia('(min-width: 1024px)')

    const handleDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsOpen(false)
      }
    }

    desktopQuery.addEventListener('change', handleDesktop)

    return () => {
      desktopQuery.removeEventListener('change', handleDesktop)
    }
  }, [isOpen])

  const closeMenu = () => setIsOpen(false)
  const closeMenuAndRestoreFocus = () => {
    setIsOpen(false)
    toggleRef.current?.focus()
  }

  const handleNavigationKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (!isOpen) {
      return
    }

    if (event.key === 'Escape') {
      setIsOpen(false)
      toggleRef.current?.focus()
      return
    }

    if (event.key !== 'Tab') {
      return
    }

    const panel = mobileNavigationRef.current
    const toggle = toggleRef.current
    if (!panel || !toggle) {
      return
    }

    const firstItem = panel.querySelector<HTMLElement>(
      'a[href], button:not([disabled])',
    )
    const focusableItems = panel.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])',
    )
    const lastItem = focusableItems.item(focusableItems.length - 1)
    const activeElement = document.activeElement

    if (event.shiftKey && activeElement === toggle) {
      event.preventDefault()
      lastItem?.focus()
    } else if (!event.shiftKey && activeElement === toggle) {
      event.preventDefault()
      firstItem?.focus()
    } else if (!event.shiftKey && activeElement === lastItem) {
      event.preventDefault()
      toggle.focus()
    }
  }

  return (
    <header
      className="fixed inset-x-0 top-0 z-50"
      onKeyDown={handleNavigationKeyDown}
    >
      <div
        className={cn(
          'border-b bg-void/70 backdrop-blur-2xl transition-[background-color,border-color,box-shadow] duration-500',
          isScrolled
            ? 'border-white/[0.09] bg-void/90 shadow-[0_20px_60px_-36px_rgba(0,0,0,0.95)]'
            : 'border-white/[0.06]',
        )}
      >
        <Container className="flex h-20 items-center justify-between gap-5">
          <a
            href="#foundation"
            onClick={closeMenu}
            aria-label={`${siteConfig.name} — back to top`}
            className="group flex shrink-0 items-center gap-3"
          >
            <span className="relative grid size-10 place-items-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition-all duration-500 group-hover:border-aura/40 group-hover:shadow-aura">
              <span className="absolute inset-0 bg-gradient-to-br from-aura/25 via-transparent to-azure/20 opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="relative font-display text-lg font-semibold leading-none text-mist">
                {siteConfig.monogram}
              </span>
            </span>
            <span className="hidden flex-col gap-0.5 sm:flex">
              <span className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-mist">
                {siteConfig.name}
              </span>
              <span className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-fog">
                {siteConfig.role}
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-5 lg:flex">
            <nav
              aria-label="Primary navigation"
              className="flex items-center gap-0.5"
            >
              {navigation.map((item) => {
                const isActive = item.href === activeHref

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={cn(
                      'group relative rounded-full px-3.5 py-2 text-[0.8125rem] font-medium transition-colors duration-300',
                      isActive
                        ? 'text-mist'
                        : 'text-fog hover:text-mist',
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-gradient-to-r from-aura to-azure transition-transform duration-300',
                        isActive
                          ? 'scale-x-100'
                          : 'scale-x-0 group-hover:scale-x-100',
                      )}
                    />
                  </a>
                )
              })}
            </nav>

            <span
              aria-hidden="true"
              className="h-5 w-px bg-line/80"
            />

            {siteConfig.resumeUrl ? (
              <Button
                href={siteConfig.resumeUrl}
                download={siteConfig.resumeFileName}
                variant="secondary"
                size="sm"
                icon={<DownloadIcon className="size-3.5" />}
                iconPosition="left"
              >
                Resume
              </Button>
            ) : null}

            <Button
              href="#contact"
              size="sm"
              className="hidden xl:inline-flex"
              icon={<ArrowUpRightIcon className="size-3.5" />}
            >
              Contact
            </Button>
          </div>

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
            onClick={() => setIsOpen((open) => !open)}
            className={cn(
              'relative grid size-10 shrink-0 place-items-center rounded-full border transition-all duration-300 lg:hidden',
              isOpen
                ? 'border-aura/40 bg-aura/10 text-aura'
                : 'border-line bg-white/[0.035] text-mist hover:border-line-bright hover:bg-white/[0.06]',
            )}
          >
            <MenuIcon
              className={cn(
                'absolute size-5 transition-all duration-300',
                isOpen ? 'rotate-45 opacity-0' : 'rotate-0 opacity-100',
              )}
            />
            <CloseIcon
              className={cn(
                'absolute size-5 transition-all duration-300',
                isOpen ? 'rotate-0 opacity-100' : '-rotate-45 opacity-0',
              )}
            />
          </button>
        </Container>
      </div>

      <div
        ref={mobileNavigationRef}
        id="mobile-navigation"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={cn(
          'fixed inset-x-0 bottom-0 top-20 z-40 overflow-y-auto border-t border-white/[0.06] bg-void/95 backdrop-blur-2xl transition-[opacity,transform,visibility] duration-500 ease-out lg:hidden',
          isOpen
            ? 'visible translate-y-0 opacity-100'
            : 'invisible -translate-y-3 opacity-0',
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_16%_0%,rgba(167,123,255,0.12),transparent_38%)]"
        />

        <Container className="relative flex min-h-full flex-col pb-8 pt-6">
          <div className="flex items-center justify-between gap-4 border-b border-line/60 pb-4">
            <span className="font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-fog">
              Navigation
            </span>
            <span className="flex items-center gap-2 font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-fog">
              <span
                aria-hidden="true"
                className="size-1.5 animate-pulse-soft rounded-full bg-ember shadow-[0_0_10px_rgba(255,156,99,0.8)]"
              />
              MCA · Data Science
            </span>
          </div>

          <nav aria-label="Mobile navigation" className="mt-2">
            {navigation.map((item, index) => {
              const isActive = item.href === activeHref

              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenuAndRestoreFocus}
                  aria-current={isActive ? 'location' : undefined}
                  style={{
                    transitionDelay: isOpen
                      ? `${90 + index * 45}ms`
                      : '0ms',
                  }}
                  className={cn(
                    'group flex items-center justify-between border-b border-line/50 py-5 transition-all duration-500',
                    isOpen
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-3 opacity-0',
                  )}
                >
                  <span className="flex items-center gap-4">
                    <span
                      aria-hidden="true"
                      className={cn(
                        'size-1.5 rounded-full transition-colors duration-300',
                        isActive ? 'bg-aura' : 'bg-line-bright',
                      )}
                    />
                    <span
                      className={cn(
                        'font-display text-[2rem] font-semibold leading-none tracking-[-0.04em] transition-colors duration-300 sm:text-4xl',
                        isActive
                          ? 'text-mist'
                          : 'text-fog group-hover:text-mist',
                      )}
                    >
                      {item.label}
                    </span>
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[0.5625rem] text-fog/50">
                      0{index + 1}
                    </span>
                    <ArrowUpRightIcon
                      className={cn(
                        'size-4 transition-all duration-300',
                        isActive
                          ? 'text-aura'
                          : 'text-fog/60 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-mist',
                      )}
                    />
                  </span>
                </a>
              )
            })}
          </nav>

          <div className="mt-auto pt-10">
            {siteConfig.resumeUrl ? (
              <Button
                href={siteConfig.resumeUrl}
                download={siteConfig.resumeFileName}
                onClick={closeMenuAndRestoreFocus}
                fullWidth
                icon={<DownloadIcon className="size-4" />}
                iconPosition="left"
              >
                Download resume
              </Button>
            ) : null}

            <a
              href="#contact"
              onClick={closeMenuAndRestoreFocus}
              className="group mt-5 flex items-center justify-between gap-4 border-b border-line/60 pb-5"
            >
              <span>
                <span className="block font-mono text-[0.5rem] uppercase tracking-[0.16em] text-fog/60">
                  Contact
                </span>
                <span className="mt-1.5 block font-mono text-xs uppercase tracking-[0.14em] text-mist">
                  Use the contact form
                </span>
              </span>
              <ArrowUpRightIcon className="size-4 text-fog transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-aura" />
            </a>

            <div className="mt-5 flex items-center justify-end gap-4 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-fog/60">
              <span>{siteConfig.role}</span>
            </div>
          </div>
        </Container>
      </div>
    </header>
  )
}
