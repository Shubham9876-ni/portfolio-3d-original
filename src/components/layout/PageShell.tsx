import type { ReactNode } from 'react'
import { Atmosphere } from '@/components/ui'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

export interface PageShellProps {
  children: ReactNode
}

export function PageShell({ children }: PageShellProps) {
  return (
    <div className="relative isolate min-h-svh overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only z-[60] rounded-full bg-mist px-5 py-3 text-sm font-semibold text-void focus:not-sr-only focus:fixed focus:left-5 focus:top-5"
      >
        Skip to content
      </a>
      <Atmosphere />
      <Navbar />
      <main id="main-content" className="relative z-10">
        {children}
      </main>
      <Footer />
    </div>
  )
}
