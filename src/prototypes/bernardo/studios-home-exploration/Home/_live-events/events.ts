// Live events' content, shared by every version. Past episodes and links are real (the Educators page of Endless
// Access and the episodes' YouTube pages, read 2026-12-22); the next episode is a sample, listed in Content status.
import { domains } from '../_kit/tokens'
import ep18Art from './art/ep18.webp'
import ep19Art from './art/ep19.webp'

export const title = 'Learn from the best in the industry with'
export const highlight = 'live events'
export const lede =
  'Show and tells, behind the scenes, technical walkthroughs and live demos, streamed every month at the Loom Lounge.'

export const series = {
  name: 'Loom Lounge',
  line: 'A monthly live stream from the team that makes Threadbare.',
  // The announcement's own sign-off.
  invite: 'Bring your questions. Join the process. Build with us.',
  streams: 'https://www.youtube.com/@EndlessAccess/streams',
}

export type FormatId =
  'show-and-tell' | 'behind-the-scenes' | 'walkthrough' | 'demo'

export interface Format {
  id: FormatId
  label: string
  plural: string
  line: string
  icon: string
  color: string
  ink: string
  soft: string
}

export const formats: Format[] = [
  {
    id: 'show-and-tell',
    label: 'Show and tell',
    plural: 'Show and tells',
    line: 'Makers show their work and talk it through.',
    icon: 'i-lucide-presentation',
    ...pick('art'),
  },
  {
    id: 'behind-the-scenes',
    label: 'Behind the scenes',
    plural: 'Behind the scenes',
    line: 'How Threadbare gets made, mess included.',
    icon: 'i-lucide-clapperboard',
    ...pick('game-design'),
  },
  {
    id: 'walkthrough',
    label: 'Technical walkthrough',
    plural: 'Technical walkthroughs',
    line: 'A tool or a system, one step at a time.',
    icon: 'i-lucide-route',
    ...pick('engineering'),
  },
  {
    id: 'demo',
    label: 'Live demo',
    plural: 'Live demos',
    line: 'Built on screen while you watch.',
    icon: 'i-lucide-radio',
    ...pick('go-to-market'),
  },
]

function pick(id: keyof typeof domains) {
  const { color, ink, soft } = domains[id]
  return { color, ink, soft }
}

export const formatById = (id: FormatId) =>
  formats.find((format) => format.id === id)!

// "Ep. 19 · Nov 13, 2026 · 47 min", with whatever the public pages give.
export const kicker = (episode: Episode) =>
  [
    `Ep. ${episode.number}`,
    episode.date
      ? `${episode.date.month} ${episode.date.day}, ${episode.date.year}`
      : 'Livestream',
    episode.length,
  ]
    .filter(Boolean)
    .join(' · ')

export interface Episode {
  number: number
  title: string
  // Only when a public page gives it.
  date?: {
    day: string
    month: string
    year: string
    weekday: string
    spoken: string
  }
  length?: string
  url: string
  art: string
  alt: string
}

export const past: Episode[] = [
  {
    number: 19,
    title: 'What Oddworld Taught Us About Building Game Worlds',
    date: {
      day: '13',
      month: 'Nov',
      year: '2026',
      weekday: 'Fri',
      spoken: 'Friday, November 13, 2026',
    },
    length: '47 min',
    url: 'https://www.youtube.com/watch?v=1ztMXmpbEhM',
    art: ep19Art,
    alt: 'Episode 19 cover: “Cut from the Same Cloth – OddWorld” over a map of Threadbare, with the Loom Lounge logo',
  },
  {
    number: 18,
    title: 'Tiny Glade and Why Cozy Games Spark Creativity',
    date: {
      day: '13',
      month: 'Nov',
      year: '2026',
      weekday: 'Fri',
      spoken: 'Friday, November 13, 2026',
    },
    length: '53 min',
    url: 'https://www.youtube.com/watch?v=HpsmF1WqyIQ',
    art: ep18Art,
    alt: 'Episode 18: Tiny Glade on screen, a stone tower among blossom trees in a meadow',
  },
]

// A sample: no public page gives the next date or title yet. The title is Joana's sample event in Onboarding Flows.
export const next = {
  title: 'When to stop tweaking and show the world your game',
  format: 'show-and-tell' as FormatId,
  date: {
    day: '15',
    month: 'Jan',
    year: '2027',
    weekday: 'Fri',
    spoken: 'Friday, January 15, 2027',
  },
  where: 'Live on YouTube',
}
