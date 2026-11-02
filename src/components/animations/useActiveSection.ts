import { useEffect, useState } from 'react'

/**
 * Tracks which anchored section owns the reading position. Used by the
 * navigation for a quiet active-state underline.
 */
export function useActiveSection(hrefs: readonly string[]) {
  const [activeHref, setActiveHref] = useState(hrefs[0] ?? '')

  useEffect(() => {
    const sections = hrefs
      .map((href) => document.querySelector<HTMLElement>(href))
      .filter((section): section is HTMLElement => section !== null)

    if (sections.length === 0 || !('IntersectionObserver' in window)) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visibleEntry?.target.id) {
          setActiveHref(`#${visibleEntry.target.id}`)
        }
      },
      {
        rootMargin: '-28% 0px -58% 0px',
        threshold: [0, 0.1, 0.25, 0.5],
      },
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [hrefs])

  return activeHref
}
