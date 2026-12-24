// The Home page's shared measures and colours. Sections read them as CSS variables set by KitSection
// (var(--kit-…)) or import them here when a value is needed in code.

// Where a section's layout changes, measured on the section's own width (container queries), never the window's.
export const breakpoints = {
  // Below this a section is on a phone: one column, compact spacing.
  tablet: 640,
  // From here a section lays out side by side.
  desktop: 1024,
  // From here the content reaches its full width.
  wide: 1280,
} as const

// The content's widest measure, and the gutters around it.
export const container = { max: 1216, gutter: { phone: 20, tablet: 28, desktop: 32 } } as const

// The space above and below a section's content.
export const sectionSpace = { phone: 64, tablet: 88, desktop: 112 } as const

// One set of corners for the whole page. Chips and small tiles, cards, panels, feature blocks.
export const corners = { sm: 6, md: 12, lg: 20, xl: 28, pill: 999 } as const

// The app's skill domain colours (the profile's domain badges). `color` is the domain's own colour, for fills,
// lines and dots; `ink` is the shade that reads as text on white (WCAG AA); `soft` is a tint for backgrounds.
export type DomainId =
  | 'game-design'
  | 'art'
  | 'go-to-market'
  | 'engineering'
  | 'management-production'

export const domains: Record<
  DomainId,
  { label: string; color: string; ink: string; soft: string }
> = {
  'game-design': {
    label: 'Game Design',
    color: '#70e8f0',
    ink: '#387478',
    soft: '#e9fbfc',
  },
  art: { label: 'Art', color: '#ad46ff', ink: '#8200db', soft: '#faf5ff' },
  'go-to-market': {
    label: 'Go to Market',
    color: '#00c16a',
    ink: '#007f45',
    soft: '#effdf5',
  },
  engineering: {
    label: 'Engineering',
    color: '#ff6900',
    ink: '#ca3500',
    soft: '#fff7ed',
  },
  'management-production': {
    label: 'Management & Production',
    color: '#ff2056',
    ink: '#c70036',
    soft: '#fff1f2',
  },
}

export const domainList = (Object.keys(domains) as DomainId[]).map((id) => ({
  id,
  ...domains[id],
}))

// The hero's four choices, in the top bar's order. Contribute takes the place, and the green, of v05's Make.
export type HeroChoiceId = 'learn' | 'teach' | 'play' | 'contribute'

export const heroChoices: {
  id: HeroChoiceId
  label: string
  icon: string
  accent: string
  ink: string
  soft: string
}[] = [
  {
    id: 'learn',
    label: 'Learn',
    icon: 'i-lucide-graduation-cap',
    accent: '#ff6900',
    ink: '#c2410c',
    soft: '#fff7ed',
  },
  {
    id: 'teach',
    label: 'Teach',
    icon: 'i-lucide-presentation',
    accent: '#3b82f6',
    ink: '#1d4ed8',
    soft: '#eff6ff',
  },
  {
    id: 'play',
    label: 'Play',
    icon: 'i-lucide-gamepad-2',
    accent: '#f43f5e',
    ink: '#be123c',
    soft: '#fff1f2',
  },
  {
    id: 'contribute',
    label: 'Contribute',
    icon: 'i-lucide-puzzle',
    accent: '#16a34a',
    ink: '#15803d',
    soft: '#f0fdf4',
  },
]

// The page's main colour for actions and highlights. The app's orange (#ff6900) is too light for white text, so the
// primary action uses a deeper orange that passes WCAG AA.
export const brand = {
  orange: '#ff6900',
  action: '#d03d0b',
  actionHover: '#b8350a',
  actionActive: '#9f2d00',
  // A highlighted word in a heading: large text, so 3:1 is enough at both ends.
  highlight: 'linear-gradient(90deg, #f54a00, #e11d48)',
} as const

// Claims kept in one place, so each changes in one edit. See the spec's "What may be claimed".
export const claims = {
  learners: '20,000+',
  learnersLine: 'Join 20,000+ other learners',
} as const

// Real places to send people. Account actions (Log in, Create free account) go nowhere yet.
export const links = {
  partners: 'https://www.endlessaccess.org/partners/',
} as const
