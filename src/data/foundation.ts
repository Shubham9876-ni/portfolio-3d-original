export type AccentTone = 'aura' | 'azure' | 'ember'

export interface ColorToken {
  name: string
  value: string
  role: string
  className: string
}

export interface TypographyToken {
  role: string
  family: string
  sample: string
  detail: string
  className: string
}

export interface FoundationMetric {
  value: string
  label: string
  detail: string
}

export interface BuildChecklistItem {
  label: string
  detail: string
  state: 'locked' | 'wired' | 'prepared'
}

export interface ArchitectureModule {
  path: string
  role: string
  status: string
  tone: AccentTone | 'neutral'
}

export interface StackItem {
  name: string
  role: string
  tone: AccentTone
}

export interface ArchitectureTreeNode {
  path: string
  note: string
  depth: number
  tone: AccentTone | 'neutral'
}

export const colorTokens: ColorToken[] = [
  {
    name: 'Void',
    value: '#050408',
    role: 'Primary canvas',
    className: 'bg-void',
  },
  {
    name: 'Abyss',
    value: '#08060D',
    role: 'Section depth',
    className: 'bg-abyss',
  },
  {
    name: 'Surface',
    value: '#0C0A12',
    role: 'Raised panels',
    className: 'bg-surface',
  },
  {
    name: 'Aura',
    value: '#A77BFF',
    role: 'Primary signal',
    className: 'bg-aura',
  },
  {
    name: 'Azure',
    value: '#5D8CFF',
    role: 'Secondary signal',
    className: 'bg-azure',
  },
  {
    name: 'Ember',
    value: '#FF9C63',
    role: 'Warm interrupt',
    className: 'bg-ember',
  },
  {
    name: 'Mist',
    value: '#F3F0FA',
    role: 'High emphasis',
    className: 'bg-mist',
  },
  {
    name: 'Fog',
    value: '#9B95A7',
    role: 'Supporting copy',
    className: 'bg-fog',
  },
]

export const typographyTokens: TypographyToken[] = [
  {
    role: 'Display',
    family: 'Syne Variable',
    sample: 'Aa',
    detail: 'Cinematic headlines / 600',
    className: 'font-display',
  },
  {
    role: 'Body',
    family: 'Manrope Variable',
    sample: 'Aa',
    detail: 'Interface + reading / 450',
    className: 'font-sans',
  },
  {
    role: 'Mono',
    family: 'JetBrains Mono',
    sample: '01',
    detail: 'Labels + metadata / 500',
    className: 'font-mono',
  },
]

export const spacingScale = [4, 8, 12, 16, 24, 32, 48, 64, 96]

export const foundationMetrics: FoundationMetric[] = [
  { value: '06', label: 'Core modules', detail: 'layout → data' },
  { value: '12+', label: 'Primitives', detail: 'typed + reusable' },
  { value: '03', label: 'Accent channels', detail: 'violet / blue / orange' },
  { value: '01', label: 'Canvas boundary', detail: 'Lazy hero live' },
]

export const buildChecklist: BuildChecklistItem[] = [
  {
    label: 'Visual language',
    detail: 'Color, type and spacing tokens',
    state: 'locked',
  },
  {
    label: 'Primitive layer',
    detail: 'Buttons, cards, headings, containers',
    state: 'locked',
  },
  {
    label: 'Motion architecture',
    detail: 'Lenis + GSAP + ScrollTrigger',
    state: 'wired',
  },
  {
    label: '3D boundary',
    detail: 'Canvas shell isolated from content',
    state: 'prepared',
  },
  {
    label: 'Hero scene',
    detail: 'Lazy astronaut scene + static poster',
    state: 'wired',
  },
]

export const architectureModules: ArchitectureModule[] = [
  {
    path: 'src/components/layout',
    role: 'Page shell, navigation and footer',
    status: 'Ready',
    tone: 'aura',
  },
  {
    path: 'src/components/sections',
    role: 'Portfolio, project and profile sections',
    status: 'Live',
    tone: 'neutral',
  },
  {
    path: 'src/components/3d',
    role: 'Lazy astronaut and shader globe scenes',
    status: 'Live',
    tone: 'azure',
  },
  {
    path: 'src/components/animations',
    role: 'Lenis lifecycle, reveals and scroll orchestration',
    status: 'Wired',
    tone: 'ember',
  },
  {
    path: 'src/components/ui',
    role: 'Reusable visual primitives',
    status: 'Ready',
    tone: 'aura',
  },
  {
    path: 'src/data',
    role: 'Typed content, tokens and configuration',
    status: 'Typed',
    tone: 'neutral',
  },
]

export const architectureTree: ArchitectureTreeNode[] = [
  { path: 'src/', note: 'application source', depth: 0, tone: 'neutral' },
  {
    path: '├─ components/',
    note: 'experience layer',
    depth: 1,
    tone: 'aura',
  },
  { path: '│  ├─ 3d/', note: 'lazy hero + globe scenes', depth: 2, tone: 'azure' },
  {
    path: '│  ├─ animations/',
    note: 'lenis + gsap',
    depth: 2,
    tone: 'ember',
  },
  { path: '│  ├─ layout/', note: 'shell + nav', depth: 2, tone: 'neutral' },
  { path: '│  ├─ sections/', note: 'portfolio content', depth: 2, tone: 'neutral' },
  { path: '│  └─ ui/', note: 'primitives', depth: 2, tone: 'aura' },
  { path: '├─ data/', note: 'typed content', depth: 1, tone: 'azure' },
  { path: '├─ lib/', note: 'shared utils', depth: 1, tone: 'neutral' },
  { path: '└─ index.css', note: 'theme tokens', depth: 1, tone: 'ember' },
]

export const stackItems: StackItem[] = [
  { name: 'React 19', role: 'UI runtime', tone: 'azure' },
  { name: 'TypeScript', role: 'Type safety', tone: 'azure' },
  { name: 'Vite 8', role: 'Build tooling', tone: 'aura' },
  { name: 'Tailwind CSS 4', role: 'Design tokens', tone: 'aura' },
  { name: 'Three.js', role: 'WebGL engine', tone: 'ember' },
  { name: 'React Three Fiber', role: 'Declarative 3D', tone: 'ember' },
  { name: 'Drei', role: '3D helpers', tone: 'ember' },
  { name: 'GSAP', role: 'Motion engine', tone: 'azure' },
  { name: 'ScrollTrigger', role: 'Scroll orchestration', tone: 'aura' },
  { name: 'Lenis', role: 'Smooth scrolling', tone: 'azure' },
]
