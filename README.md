LIVE DEMO - https://portfolio-3d-original.vercel.app/



# Noctis — Cinematic 3D Portfolio

An original cinematic 3D developer portfolio built with React, TypeScript,
Vite and Tailwind CSS. This repository is currently at **Phase 04:
Interactive 3D Hero**.

Phase 02 established the visual language, reusable primitives and runtime
boundaries. Phase 03 added the responsive navigation, mobile menu, footer and
page framing. Phase 04 mounts the first lazy WebGL scene: an original
primitive-built astronaut in a cinematic starfield, with a static poster
fallback and reduced-motion support. The globe and portfolio story sections
are still intentionally deferred.

## Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4 (CSS-first theme tokens)
- Three.js + React Three Fiber + Drei (lazy hero scene + canvas boundary)
- GSAP + ScrollTrigger + Lenis (smooth scroll and entrance motion)
- `clsx` + `tailwind-merge` for typed class composition

## Commands

```bash
npm install
npm run dev
npm run build
npm run lint
npm run preview
```

## Architecture

```text
src/
├─ components/
│  ├─ 3d/            Lazy WebGL hero, static poster, SceneCanvas boundary
│  ├─ animations/    GSAP, Lenis, Reveal, reduced-motion and scroll hooks
│  ├─ layout/        PageShell, Navbar, Footer, Section
│  ├─ sections/      Hero + foundation/design-system preview
│  └─ ui/            Button, Card, Badge, Container, SectionHeading, Icons
├─ data/             Typed site config, tokens, architecture and stack data
├─ lib/              Shared utilities (cn)
├─ App.tsx
├─ index.css         Tailwind theme + global design tokens
└─ main.tsx          Fonts, Lenis styles, render entry
```

Absolute imports use `@/` (configured in both Vite and TypeScript).

## Design system

The theme lives in `src/index.css` under Tailwind's `@theme` block:

- Near-black canvas: `void`, `abyss`, `surface`, `raised`
- Signal accents: `aura` (violet), `azure` (blue), `ember` (orange)
- Typography: Syne (display), Manrope (body), JetBrains Mono (metadata)
- A 4px spacing base, rounded surfaces and low-contrast borders
- Shared motion defaults through `src/components/animations/gsap.ts`

UI primitives are exported from `src/components/ui/index.ts` and accept native
element props, so they stay composable and TypeScript-safe.

## Navigation & layout

- Desktop navigation sits right of the brand with scroll-aware active states,
  animated underlines and a resume download.
- Mobile navigation is a full-height animated panel with staggered links,
  scroll lock, Escape-to-close and an inline resume action.
- `PageShell` owns the fixed header, main landmark, footer and skip link.
- `Section` + `Container` provide the reusable page framing and spacing scale.
- `useActiveSection`, `useScrollLock` and the Lenis singleton keep navigation
  behavior isolated from page content.
- Replace `public/resume.pdf` with the final CV when ready.

## 3D and motion boundaries

- `SceneCanvas` owns the only R3F `<Canvas>` and keeps the renderer isolated
  from layout/content.
- `src/components/3d/hero/` contains the procedural astronaut, orbit rings,
  particles, cinematic lights, pointer camera rig and GSAP entrance.
- `HeroVisual` dynamically imports the scene only when it is in view and the
  browser is idle. The static SVG poster paints first and remains available as
  the fallback.
- `useHeroCapability` selects the static poster for mobile, reduced-motion and
  unsupported-WebGL environments. `usePrefersReducedMotion` and the CSS motion
  rules keep animations quiet for users who request it.
- The renderer caps DPR at `1.65`, uses a transparent high-performance canvas,
  and is scoped to the hero rather than the whole page.
- Lenis is initialized once in `useSmoothScroll()`, integrated with GSAP's
  ticker and ScrollTrigger, and disabled for reduced-motion users.
- `Reveal` provides a small ScrollTrigger-powered entrance without coupling
  sections to animation internals.
- Future scenes belong in `src/components/3d/scenes/` and should receive only
  serializable props.

## Phase 05

Next: the globe and the remaining portfolio story sections. Do not add them
without an explicit go-ahead.
