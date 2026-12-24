// The second look's colours and measures. The colours come from the origami set: each paper has the flat sheet the
// pieces are folded from (`sheet`), a pale one to lay things on (`paper`), the shade its folds turn (`fold`) and a
// dark one that reads as text on white and on `paper` (`ink`, WCAG AA).
export type PaperId = 'tangerine' | 'cobalt' | 'berry' | 'leaf' | 'plum' | 'lagoon' | 'butter' | 'chalk'

export interface Paper {
  paper: string
  fold: string
  sheet: string
  ink: string
}

export const papers: Record<PaperId, Paper> = {
  tangerine: { paper: '#ffe4cb', fold: '#fbc797', sheet: '#f58a1f', ink: '#8f3600' },
  cobalt: { paper: '#dbe7ff', fold: '#b3cbfb', sheet: '#2156d1', ink: '#1a439f' },
  berry: { paper: '#ffdfe8', fold: '#fbb6ca', sheet: '#d3205f', ink: '#9c1145' },
  leaf: { paper: '#daf1de', fold: '#aedcb8', sheet: '#1f7f3c', ink: '#145a29' },
  plum: { paper: '#eae1fc', fold: '#cdb8f5', sheet: '#6a32b0', ink: '#54228c' },
  lagoon: { paper: '#d5f2f3', fold: '#a3dfe2', sheet: '#1597a0', ink: '#0b5960' },
  butter: { paper: '#fff2c7', fold: '#f9dc86', sheet: '#f5c02c', ink: '#6b4a00' },
  chalk: { paper: '#f5f5f3', fold: '#e2e2de', sheet: '#c9c9c4', ink: '#3b3e48' },
}

// The skill domains and the hero's choices, each on one paper.
export const domainPaper = {
  'game-design': papers.lagoon,
  art: papers.plum,
  'go-to-market': papers.leaf,
  engineering: papers.tangerine,
  'management-production': papers.berry,
} as const

export const choicePaper = {
  learn: papers.tangerine,
  teach: papers.cobalt,
  play: papers.berry,
  contribute: papers.leaf,
} as const

export const ink = '#17181c'
export const text = '#434754'
export const muted = '#626777'
export const rule = '#17181c1f'

// One easing for the page: quick to answer, soft to land. Never a bounce.
export const ease = 'cubic-bezier(0.22, 1, 0.36, 1)'
