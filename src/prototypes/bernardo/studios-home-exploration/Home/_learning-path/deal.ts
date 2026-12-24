import { domainList, type DomainId } from '../_kit/tokens'
import { lessons, skills, type Piece } from './pieces'

// The hand dealt by Two ways (Learning path v04), with no markup. Specialize deals three pieces from one domain;
// Branch out deals one piece from each of three domains. Every card can be swapped for the next piece that keeps
// the hand's rule, and dealing again turns the deck.

export type Way = 'specialize' | 'branch'

export const handSize = 3

// A domain's pieces in dealing order: its workshops first, then its short lessons.
export const deckOf = (domain: DomainId): Piece[] => [
  ...skills.filter((piece) => piece.domain === domain),
  ...lessons.filter((piece) => piece.domain === domain),
]

// Every set of three domains, in a fixed order, so dealing again is predictable and every domain gets its turn.
export const mixes: DomainId[][] = (() => {
  const ids = domainList.map((domain) => domain.id)
  const out: DomainId[][] = []
  for (let a = 0; a < ids.length; a++)
    for (let b = a + 1; b < ids.length; b++) for (let c = b + 1; c < ids.length; c++) out.push([ids[a]!, ids[b]!, ids[c]!])
  // Start with a mix that crosses design, art and code.
  const first = out.findIndex((mix) => mix.join() === 'game-design,art,engineering')
  return [...out.slice(first), ...out.slice(0, first)]
})()

// The hand for a way. `turn` counts how often the deck was dealt again.
export function deal(way: Way, domain: DomainId, turn: number): Piece[] {
  if (way === 'specialize') {
    const deck = deckOf(domain)
    const count = Math.min(handSize, deck.length)
    return Array.from({ length: count }, (_, index) => deck[(turn * count + index) % deck.length]!)
  }
  const mix = mixes[turn % mixes.length]!
  return mix.map((id) => {
    const deck = deckOf(id)
    return deck[Math.floor(turn / mixes.length) % deck.length]!
  })
}

// The domain each card must keep when it is swapped.
export const slotDomain = (hand: Piece[], index: number) => hand[index]!.domain!

// The next piece of the same domain that isn't in the hand already, or none.
export function swapFor(hand: Piece[], index: number): Piece | undefined {
  const card = hand[index]!
  const deck = deckOf(card.domain!)
  const start = deck.findIndex((piece) => piece.id === card.id)
  for (let step = 1; step < deck.length; step++) {
    const next = deck[(start + step) % deck.length]!
    if (!hand.some((piece) => piece.id === next.id)) return next
  }
  return undefined
}
