// Words and sample data the card layout shares: the parts of Home you can pick, the states in its
// State map, and how Claude names and grows its alternates of the Access code.
export type Part = 'title' | 'code' | 'cohorts'
export type ScreenState = 'home' | 'loading' | 'error' | 'joined'
export type CodeBase = 'current' | 'boxes' | 'card' | 'big'
export type CodeTweak = 'hint' | 'tint' | 'playful'
export type AltNode = {
  id: string
  name: string
  base: CodeBase
  tweaks: CodeTweak[]
  round: number
  parent?: string
  making?: boolean
  used?: boolean
}

export const partLabels: Record<Part, string> = { title: 'Heading', code: 'Access code', cohorts: 'Open cohorts' }

const baseNames: Record<CodeBase, string> = { current: 'Current', boxes: 'Code boxes', card: 'Code card', big: 'Big and simple' }
const tweakNames: Record<CodeTweak, string> = { hint: 'with a hint', tint: 'tinted', playful: 'playful' }

export const currentNode = (): AltNode => ({ id: 'current', name: 'Current', base: 'current', tweaks: [], round: 0 })

export const firstRound = (): AltNode[] =>
  (['boxes', 'card', 'big'] as const).map((base) => ({ id: base, name: baseNames[base], base, tweaks: [], round: 1, parent: 'current' }))

// An alternate of an alternate keeps its parent's layout and adds one tweak it doesn't have yet.
export const moreLike = (parent: AltNode): AltNode[] =>
  (['hint', 'tint', 'playful'] as const)
    .filter((tweak) => !parent.tweaks.includes(tweak))
    .map((tweak) => ({
      id: `${parent.id}-${tweak}`,
      name: `${parent.name}, ${tweakNames[tweak]}`,
      base: parent.base,
      tweaks: [...parent.tweaks, tweak],
      round: parent.round + 1,
      parent: parent.id,
    }))

// More alternates grow from the newest round only, one round at a time, so the tree stays readable.
export function canGrow(nodes: AltNode[], id: string) {
  const parent = nodes.find((n) => n.id === id)
  const last = Math.max(...nodes.map((n) => n.round))
  return !!parent && parent.id !== 'current' && parent.round === last && !nodes.some((n) => n.making) && moreLike(parent).length > 0
}
