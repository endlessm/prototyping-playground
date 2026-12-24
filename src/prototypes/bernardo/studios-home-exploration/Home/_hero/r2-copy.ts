import type { HeroChoiceId } from '../_kit/tokens'
import { urls } from './content'

// What the second look's heroes say for each choice: one headline, one line and the action beside "Create free
// account" (a ghost button). Written for round 2 from the critique's decisions; listed in Content status.
export interface HeroCopy {
  title: string
  line: string
  second: { label: string; href?: string }
}

export const heroCopy: Record<HeroChoiceId, HeroCopy> = {
  learn: {
    title: 'Make your first game.',
    line: 'Draw a hero, give them a friend and a song, then build a mini-game you can share, all in your browser.',
    second: { label: 'See all lessons' },
  },
  teach: {
    title: 'Bring game making to your learners.',
    line: 'Start with the Educator Training, free and at your own pace. Then run a program from its playbook, session by session.',
    second: { label: 'See the programs' },
  },
  play: {
    title: 'Play games made by makers like you.',
    line: 'Threadbare and Endstar are ours. Learners made the StoryQuests, short story games inside Threadbare.',
    second: { label: 'Play Threadbare', href: urls.threadbare },
  },
  contribute: {
    title: 'Help build a real game.',
    line: 'Take a bounty, join this month’s challenge, or help another maker finish theirs.',
    second: { label: 'See open bounties', href: urls.bounties },
  },
}

// The three requests as plain words, without the sample amount and date (critique F4).
export const requestNotes = {
  bounty: 'Paid, for 18+. Under 18: your name in the credits.',
  challenge: 'The best houses move into Threadbare.',
  help: 'Make a game with someone.',
} as const
