export type CurveStage = {
  key: string
  label: string
  sub: string
  today: string[]
  change: string[]
  // Whether the product already leads a learner from this stage to the next one.
  leadsOn?: boolean
}

export const stages: CurveStage[] = [
  {
    key: 'play',
    label: 'Play',
    sub: 'Curiosity',
    today: ['Games play with no account', 'Threadbare in the browser', 'Endstar on a PC or Mac'],
    change: ['A game leads the home', '“Make your own” on every game', 'First lesson before sign-up'],
    leadsOn: false,
  },
  {
    key: 'build',
    label: 'Build',
    sub: 'Tools',
    today: ['Explore: Threadbare, 13 workshops', 'Explore: Godot, Core: Threadbare', 'Pixel Stitch, Melody Loom, Whispering Well'],
    change: ['Start here: three first steps', 'Short lessons, alone, any time', 'Paths to choose'],
    leadsOn: true,
  },
  {
    key: 'share',
    label: 'Share',
    sub: 'Community',
    today: ['A page and a link for every game', 'Playtests and feedback', 'Feed, events, a certificate'],
    change: ['Selected work, and how it was made', 'A friend who plays starts building', 'A group that stays'],
    leadsOn: false,
  },
  {
    key: 'lead',
    label: 'Lead',
    sub: 'Agency',
    today: ['Anyone can create and lead a game', 'Teams open or by application', 'Tasks to hand out and review'],
    change: ['Help wanted, by skill', 'My teams on the home', 'XP for work on a game'],
    leadsOn: false,
  },
  {
    key: 'professional',
    label: 'Professional',
    sub: 'Real work',
    today: ['Threadbare takes pull requests', 'Contribution badges', 'Microcredentials, on ASU’s site'],
    change: ['Endless Clubs in US universities', 'More real games to join', 'Paid work, 18 and over'],
  },
]
