import { games, type RequestKind } from './content'

// Open requests for Contribute's moving row (v09). Samples: the games are real, from the hero's own list, and the
// requests and amounts are made up to show what the row would hold.
export interface OpenRequest {
  kind: RequestKind
  title: string
  game: string
  art: string
  // What it pays or what it needs: an amount for a bounty, a skill for help wanted, a date for the challenge.
  tag: string
}

export const kinds: Record<RequestKind, { label: string; icon: string }> = {
  bounty: { label: 'Bounty', icon: 'i-lucide-coins' },
  challenge: { label: 'Monthly Challenge', icon: 'i-lucide-trophy' },
  help: { label: 'Help Wanted', icon: 'i-lucide-hand-helping' },
}

const samples: [RequestKind, string, string, string][] = [
  ['bounty', 'threadbare', 'Three ambient loops for the village', '$50'],
  ['help', 'renya', 'A boss theme that builds', 'Music'],
  ['challenge', 'threadbare', 'Build a house for the village', 'Ends Jan 15'],
  ['help', 'abrigo', 'Pixel art for the winter coat', 'Art'],
  ['bounty', 'threadbare', 'A walking animation for the Elder', '$60'],
  ['help', 'eldrune', 'Playtesters for the rune puzzle', 'QA'],
  ['help', 'nora', 'A writer for the last chapter', 'Writing'],
  ['bounty', 'endstar', 'Translate the tutorial into Spanish', '$40'],
  ['help', 'lino', 'Sound effects for the loom', 'Sound'],
  ['help', 'threadbare', 'Draw a villager for the market', 'Art'],
  ['bounty', 'threadbare', 'Fix the dialogue box on small screens', '$30'],
  ['help', 'renya', 'Level design for the cave', 'Design'],
]

export const openRequests: OpenRequest[] = samples.map(([kind, id, title, tag]) => {
  const game = games.find((one) => one.id === id)!
  return { kind, title, game: game.name, art: game.art, tag }
})
