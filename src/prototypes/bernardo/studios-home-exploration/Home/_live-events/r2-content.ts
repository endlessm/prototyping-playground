// Live events, round 2: the content every new version shares. Past episodes 19 and 18 and their links are real
// (events.ts); the older titles are real too (the Loom Lounge episode outline, research/drive-context.md) but have
// no public link, so they stay plain words. The next episode is the sample from events.ts.
import { lede as ledeText, next as nextEvent, past, series } from './events'
import ep19Still from './r2-art/ep19-bright.webp'
import ep18Still from './r2-art/ep18-169.webp'
import ep19Wide from './r2-art/ep19-wide.webp'
import ep18Wide from './r2-art/ep18-wide.webp'
import ep19Cine from './r2-art/ep19-cine.webp'
import ep18Cine from './r2-art/ep18-cine.webp'
import headphones from './r2-art/headphones.webp'
import paperPlane from './r2-art/paper-plane.webp'

export const title = 'Learn from the best in the industry with live events'
export const lede = ledeText
export const seriesName = series.name
export const streamsUrl = series.streams

export const next = {
  ...nextEvent,
  // Sample: the date, the subject and the kind of episode.
  iso: '2027-01-15',
  weekday: 'Friday',
  kind: 'A show and tell',
  who: 'from the team that makes Threadbare',
}

export const coming = 'Coming up'
export const nextLabel = 'Next live event'
export const ticketLine = 'Free show and tell'
export const watchLabel = 'Watch on YouTube'
export const freeNote = 'Free to watch. No account needed.'
export const allLabel = 'All episodes on YouTube'
export const pastHeading = 'Past episodes'

export interface Recording {
  number: number
  title: string
  length?: string
  url?: string
  still?: string
  wide?: string
  // Cinema-wide (2.4:1), at the still's own pixel size.
  cine?: string
  alt?: string
  cineAlt?: string
  lang?: string
}

// Clean stills: episode 19's cover carries its own title, so its still is the part of the map under it.
const stills: Record<number, Pick<Recording, 'still' | 'wide' | 'cine' | 'alt' | 'cineAlt'>> = {
  19: {
    still: ep19Still,
    wide: ep19Wide,
    cine: ep19Cine,
    alt: 'From episode 19: a corner of the Threadbare map, a green island with a sandy shore and a small knight',
    cineAlt: 'Episode 19’s title card: “Cut from the Same Cloth – OddWorld” over a map of Threadbare',
  },
  18: {
    still: ep18Still,
    wide: ep18Wide,
    cine: ep18Cine,
    alt: 'From episode 18: Tiny Glade, a stone tower among blossom trees in a meadow',
    cineAlt: 'From episode 18: Tiny Glade, a stone tower among blossom trees in a meadow',
  },
}

export const recordings: Recording[] = past.map((episode) => ({
  number: episode.number,
  title: episode.title,
  length: episode.length,
  url: episode.url,
  ...stills[episode.number],
}))

// Real titles from the episode outline, without a public link: words only.
export const earlier: Recording[] = [
  {
    number: 16,
    title: '¿Por qué da tanto miedo tu primer pull request?',
    lang: 'es',
  },
  { number: 14, title: 'Can You Make Game Assets If You’ve Never Made Any?' },
  { number: 7, title: 'The Art of Game Feel' },
]

export const art = {
  headphones: {
    src: headphones,
    alt: 'Origami headphones, folded from purple and cream paper',
  },
  paperPlane: {
    src: paperPlane,
    alt: 'An origami envelope with a red paper plane flying out of it',
  },
}
