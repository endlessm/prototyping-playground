// A small creature of our own, 16 by 16 pixels, for the heroes that draw it. Not a Threadbare sprite.
// o outline, b body, s shade, h highlight, w eye white, e pupil, m mouth, n and A the tall antenna, k and B the short one.
export const grid = [
  '...AA...........',
  '....n.....BB....',
  '....n.....k.....',
  '.....ooooooo....',
  '....obbbbbbbo...',
  '...obhhbbbbbo...',
  '..obhbbbbbbbbo..',
  '..obbwwbbwwbbo..',
  '..obbwebbwebbo..',
  '..obbbbbbbbbbo..',
  '..obbbbbbmbbbo..',
  '..osbbmmmbbbso..',
  '...ossbbbbsso...',
  '....oooooooo....',
]

// Two frames of feet for the walk, and the shadow on the ground.
export const feet = {
  a: '....ff....ff....',
  b: '.....ff..ff.....',
}
export const shadowRow = '...gGGGGGGGGg...'

export type PaletteId = 'tangerine' | 'cobalt' | 'berry' | 'leaf'

export interface Palette {
  id: PaletteId
  name: string
  body: string
  shade: string
  light: string
  cheek: string
  // The canvas behind it once it stands in a level.
  sky: string
  ground: string
}

// Four of the page's papers, each with a darker shade and a lighter highlight, and a sky and ground of other papers
// for the level, so the creature stands out from it.
export const palettes: Palette[] = [
  { id: 'tangerine', name: 'Tangerine', body: '#f58a1f', shade: '#c95f0e', light: '#ffc98f', cheek: '#ff7a9c', sky: '#dbe7ff', ground: '#aedcb8' },
  { id: 'cobalt', name: 'Cobalt', body: '#2f62d8', shade: '#1a439f', light: '#9cbaf7', cheek: '#ff8fb1', sky: '#fff2c7', ground: '#fbc797' },
  { id: 'berry', name: 'Berry', body: '#d3205f', shade: '#9c1145', light: '#f79bbb', cheek: '#ffc0d3', sky: '#d5f2f3', ground: '#aedcb8' },
  { id: 'leaf', name: 'Leaf', body: '#26904a', shade: '#145a29', light: '#93d9a5', cheek: '#ffb38a', sky: '#dbe7ff', ground: '#f9dc86' },
]

export const paletteById = Object.fromEntries(palettes.map((p) => [p.id, p])) as Record<PaletteId, Palette>

export const ink = '#17181c'
export const tip = '#f5c02c'

// The steps of drawing it, in Pixel Stitch. A sample for the hero, not a real lesson's steps.
export const steps = [
  'Draw the outline',
  'Fill it in',
  'Add a shadow',
  'Add a highlight',
  'Give it eyes',
  'Add a crooked grin',
  'A tall antenna',
  'A short antenna',
  'Feet to stand on',
  'Make it blink',
  'Make it walk',
  'Put it in a level',
] as const

// The step (1 to 12) from which each part shows, or takes its own colour.
export const at = {
  outline: 1,
  fill: 2,
  shade: 3,
  light: 4,
  eyes: 5,
  smile: 6,
  antennae: 7,
  antenna2: 8,
  feet: 9,
  blink: 10,
  walk: 11,
  level: 12,
} as const
