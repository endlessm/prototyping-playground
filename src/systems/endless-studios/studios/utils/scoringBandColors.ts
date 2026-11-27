// Positional colors for performance bands. The lowest band is always
// amber and the highest always emerald, at any band count; bands
// between them draw from MIDDLES in order. At three bands this
// reproduces the design's scheme (Approaching amber, Meeting
// cornflower, Exceeding emerald). Complete literal class strings so
// Tailwind's scanner emits the CSS at build time — never assemble
// class names from data.
const LOWEST = {
  chip: 'text-amber-500 bg-amber-500/15',
  bar: 'bg-amber-500',
  color: 'var(--color-amber-500)',
}
const HIGHEST = {
  chip: 'text-emerald-600 bg-emerald-600/15',
  bar: 'bg-emerald-600',
  color: 'var(--color-emerald-600)',
}
const MIDDLES = [
  {
    chip: 'text-cornflower-500 bg-cornflower-500/15',
    bar: 'bg-cornflower-500',
    color: 'var(--color-cornflower-500)',
  },
  {
    chip: 'text-teal-500 bg-teal-500/15',
    bar: 'bg-teal-500',
    color: 'var(--color-teal-500)',
  },
  {
    chip: 'text-sky-500 bg-sky-500/15',
    bar: 'bg-sky-500',
    color: 'var(--color-sky-500)',
  },
  {
    chip: 'text-violet-500 bg-violet-500/15',
    bar: 'bg-violet-500',
    color: 'var(--color-violet-500)',
  },
  {
    chip: 'text-purple-500 bg-purple-500/15',
    bar: 'bg-purple-500',
    color: 'var(--color-purple-500)',
  },
]

/** The most bands one scoring configuration may hold.
 *
 *  A product rule, not a palette limit. `Scoring.interactor.ts` refuses a
 *  payload with more, so a form that offered an eighth row would offer a save
 *  the server rejects. The palette has to stretch to cover it, which
 *  `scoring-band-colors.test.ts` pins.
 */
export const MAX_BANDS = 7

function bandPalette(rank: number, count: number) {
  if (rank <= 0) return LOWEST
  if (rank >= count - 1) return HIGHEST
  return MIDDLES[rank - 1] ?? HIGHEST
}

export function bandChipClass(rank: number, count: number): string {
  return bandPalette(rank, count).chip
}

/** The fill of a progress bar, for the indicator slot of UProgress. */
export function bandBarClass(rank: number, count: number): string {
  return bandPalette(rank, count).bar
}

export function bandColorValue(rank: number, count: number): string {
  return bandPalette(rank, count).color
}
