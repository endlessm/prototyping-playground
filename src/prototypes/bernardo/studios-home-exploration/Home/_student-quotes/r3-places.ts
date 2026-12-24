// The learners globe's places (v07): where the system's context documents say learners come from, and the place each
// published quote was said in. Places only, by Bernardo's note on the Paper file: no counts per place.
import { quotes, type StudentQuote } from './content'

export interface Place {
  id: string
  name: string
  lat: number
  lon: number
}

export const places: Place[] = [
  { id: 'us', name: 'United States', lat: 40.7, lon: -74 },
  { id: 'mx', name: 'Mexico', lat: 19.43, lon: -99.13 },
  { id: 'sv', name: 'El Salvador', lat: 13.69, lon: -89.19 },
  { id: 'pe', name: 'Peru', lat: -12.05, lon: -76.2 },
  { id: 'ng', name: 'Nigeria', lat: 7, lon: 4 },
  { id: 'za', name: 'South Africa', lat: -26.2, lon: 28.05 },
  { id: 'ke', name: 'Kenya', lat: -1.29, lon: 36.82 },
  { id: 'jo', name: 'Jordan', lat: 31.95, lon: 35.93 },
  { id: 'ae', name: 'United Arab Emirates', lat: 24.6, lon: 54.9 },
]

// Each student's university town, and the place on the globe their card is joined to.
export const spoken: Record<StudentQuote['id'], { place: string; town: string }> = {
  deborah: { place: 'us', town: 'New York, United States' },
  faris: { place: 'ae', town: 'Dubai, United Arab Emirates' },
  bassam: { place: 'ae', town: 'Abu Dhabi, United Arab Emirates' },
}

// A voice on the globe: a published quote, who said it and the place it is joined to. A voice with no published
// portrait shows its initial.
export interface GlobeVoice {
  id: string
  name: string
  school: string
  quote: string
  portrait: string | null
  place: string
  town: string
}

const published = (id: StudentQuote['id']): GlobeVoice => {
  const { name, school, quote, portrait } = quotes.find((entry) => entry.id === id)!
  return { id, name, school, quote, portrait, ...spoken[id] }
}

// The home page's three, and Alexandra from the 2025 Impact Report's post, word for word, the one other published
// learner quote that names its place. West to east, as the globe shows them.
export const voices: GlobeVoice[] = [
  published('deborah'),
  {
    id: 'alexandra',
    name: 'Alexandra',
    school: 'UTP learner and Threadbare intern',
    quote: "I didn't think I could be a designer because I didn't know how to draw, but this course showed me I could learn.",
    portrait: null,
    place: 'pe',
    town: 'Lima, Peru',
  },
  published('faris'),
  published('bassam'),
]

// What the globe is told about the section it sits in, in the section's own pixels.
export interface GlobeGeometry {
  width: number
  height: number
  // The grid's cell and first line: the globe's squares are a quarter of a cell and sit on the same lines.
  cell: number
  x0: number
  cx: number
  cy: number
  radius: number
}

// A card standing in front of the globe, and the place it is joined to.
export interface GlobeCard {
  place: string
  left: number
  top: number
  right: number
  bottom: number
  // A card that isn't showing covers nothing and takes no line.
  hidden?: boolean
}

// The land's colours, from the lit side to the shaded one (Learn's yellow to a deep orange), and the sea's.
export const landTones = ['#fdc700', '#fea802', '#ff8904', '#ff7902', '#ff6900', '#fc5f00', '#f85500', '#f54a00']
export const seaTones = ['#e3f2ff', '#d5ebff', '#c5e2ff', '#b5d8fc']
export const markerInk = '#0f172b'
