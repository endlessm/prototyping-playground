// Student quotes' content, kept apart from the versions' layouts. Quotes, names and universities are the three
// published on endlessstudios.com, word for word; the figures follow the spec's "What may be claimed".
import { claims, heroChoices } from '../_kit/tokens'
import bassam from './art/bassam.webp'
import deborah from './art/deborah.webp'
import faris from './art/faris.webp'

export interface Tone {
  accent: string
  ink: string
  soft: string
}

const tone = (id: string): Tone => {
  const choice = heroChoices.find((c) => c.id === id)!
  return { accent: choice.accent, ink: choice.ink, soft: choice.soft }
}

export interface StudentQuote {
  id: 'deborah' | 'faris' | 'bassam'
  name: string
  school: string
  quote: string
  portrait: string
  tone: Tone
}

export const quotes: StudentQuote[] = [
  {
    id: 'deborah',
    name: 'Deborah',
    school: 'New York University',
    quote:
      'I learned many things in the Endless Studios program that would have taken me much longer to learn elsewhere.',
    portrait: deborah,
    tone: tone('learn'),
  },
  {
    id: 'faris',
    name: 'Faris',
    school: 'American University of Dubai',
    quote:
      'This was exactly what I thought I would be doing. The level of support we got from Endless Studios while making our game was exactly what we needed. It worked perfectly!',
    portrait: faris,
    tone: tone('teach'),
  },
  {
    id: 'bassam',
    name: 'Bassam',
    school: 'Abu Dhabi University',
    quote: 'This program is brand new and also helps you learn many of the basics of game making.',
    portrait: bassam,
    tone: tone('play'),
  },
]

// The published portraits are 133px wide: on a 2x screen they stay sharp up to about 66px. Never draw one larger.
export const portraitMax = 64

// The section's title, with the number from the kit's claims so it changes in one edit.
export const title = 'Join'
export const highlight = `${claims.learners} other learners`
export const lede = 'Our programs reached learners in 11 countries in 2025.'

// Results figures, each with its place and its sample.
export interface Figure {
  id: 'reach' | 'godot' | 'certificate'
  value: string
  label: string
  place: string
  sample: string
  placeIcon: string
  sampleIcon: string
  tone: Tone
}

export const figures: Figure[] = [
  {
    id: 'reach',
    value: claims.learners,
    label: 'learners reached in 2025',
    place: '11 countries',
    sample: '2025 Impact Report',
    placeIcon: 'i-lucide-globe',
    sampleIcon: 'i-lucide-file-text',
    tone: tone('learn'),
  },
  {
    id: 'godot',
    value: '108%',
    label: 'growth in Godot skills',
    place: 'Jordan',
    sample: 'about 1,375 learners',
    placeIcon: 'i-lucide-map-pin',
    sampleIcon: 'i-lucide-users',
    tone: tone('teach'),
  },
  {
    id: 'certificate',
    value: '92%',
    label: 'of learners said earning the Certificate of Completion motivated them',
    place: 'UTP, Peru',
    sample: '82 learners surveyed',
    placeIcon: 'i-lucide-map-pin',
    sampleIcon: 'i-lucide-users',
    tone: tone('contribute'),
  },
]

export const countries = 11
// 108% growth: the second bar is 2.08 times the first.
export const godotGrowth = 2.08
export const certificateShare = 92
