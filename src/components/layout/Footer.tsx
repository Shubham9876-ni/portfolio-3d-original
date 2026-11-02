import { navigation, siteConfig, socialLinks } from '@/data'
import { Reveal } from '@/components/animations'
import {
  ArrowUpIcon,
  ArrowUpRightIcon,
  Button,
  Container,
  DownloadIcon,
} from '../ui'

const currentYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer
      className="relative z-10 overflow-hidden border-t border-line/70 bg-abyss/40"
    >
      <Reveal>
        <Container className="relative py-16 sm:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.75fr_0.75fr_1fr] lg:gap-8">
          <div className="max-w-sm sm:col-span-2 lg:col-span-1">
            <a
              href="#foundation"
              className="inline-flex items-center gap-3"
              aria-label={`${siteConfig.name} — back to top`}
            >
              <span className="grid size-9 place-items-center rounded-lg border border-line bg-white/[0.035] font-display text-base font-semibold text-mist">
                {siteConfig.monogram}
              </span>
              <span className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-mist">
                {siteConfig.name}
              </span>
            </a>
            <p className="mt-5 text-sm leading-6 text-fog">
              MCA Data Science student exploring Python, machine learning and
              practical AI-driven software.
            </p>
          </div>

          <div>
            <h2 className="font-mono text-[0.625rem] uppercase tracking-[0.22em] text-fog">
              Explore
            </h2>
            <ul className="mt-5 space-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-fog transition-colors hover:text-mist"
                  >
                    {item.label}
                    <ArrowUpRightIcon className="size-3 opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[0.625rem] uppercase tracking-[0.22em] text-fog">
              Elsewhere
            </h2>
            <ul className="mt-5 space-y-3">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-6 text-sm text-fog transition-colors hover:text-mist"
                  >
                    <span>{social.label}</span>
                    <span className="font-mono text-[0.625rem] text-fog/60 transition-colors group-hover:text-fog">
                      {social.handle}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[0.625rem] uppercase tracking-[0.22em] text-fog">
              Contact
            </h2>
            <p className="mt-5 max-w-[15rem] text-sm leading-6 text-fog">
              Share a few details using the contact form and I will get back to you.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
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
                variant="ghost"
                size="sm"
                icon={<ArrowUpRightIcon className="size-3.5" />}
              >
                Send a message
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line/70 pt-6 text-[0.6875rem] text-fog sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <p className="font-mono uppercase tracking-[0.16em]">
              MCA · Data Science
            </p>
            <a
              href="#foundation"
              className="group inline-flex items-center gap-2 font-mono uppercase tracking-[0.16em] text-fog transition-colors hover:text-mist"
            >
              Top
              <ArrowUpIcon className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="pointer-events-none mt-14 select-none bg-gradient-to-b from-mist/[0.055] to-transparent bg-clip-text text-center font-display text-[clamp(4rem,14vw,11rem)] font-semibold uppercase leading-[0.7] tracking-[-0.085em] text-transparent"
        >
          {siteConfig.name}
        </p>
        </Container>
      </Reveal>
    </footer>
  )
}
