import type { KitActionSpec } from '../_kit/actions'
import { createAccount } from '../_kit/actions'
import type { HeroChoiceId } from '../_kit/tokens'
import { urls } from './content'

// Create free account beside a primary that leaves the page.
const accountSecondary: KitActionSpec = { ...createAccount, kind: 'secondary' }

// What the hero says for each choice: a two-part title (the second part is highlighted), one line, the actions and a
// short line of facts. Every hero version uses the same words.
export interface ChoiceCopy {
  title: string
  highlight: string
  line: string
  actions: KitActionSpec[]
  meta: string
}

// Who runs the Workshop and who the free account is for, under the actions of every choice. Proposed wording from
// the public pages (FAQ sources in `_faq/answers.ts`) and the system's Programs; listed in Content status.
export const whoLine =
  'Your account is free. Learners use it to join an Endless Access program with their educator’s code; educators use it to run one.'

export const choiceCopy: Record<HeroChoiceId, ChoiceCopy> = {
  learn: {
    title: 'Learn by making.',
    highlight: 'One small thing at a time.',
    line: 'Short video lessons, each with a tool that runs in your browser. Seven of them make a mini-game of your own inside Threadbare, our game.',
    actions: [{ label: 'Start the first lesson', kind: 'primary' }, { label: 'See all lessons', kind: 'link' }],
    meta: 'Ages 13+',
  },
  teach: {
    title: 'Bring game making',
    highlight: 'to your learners.',
    line: 'Start with the Educator Training, free and at your own pace. Then a playbook for every program, session by session.',
    actions: [{ label: 'Start the training', kind: 'primary' }, { label: 'See the programs', kind: 'link' }],
    meta: 'Educator Training: 4 parts and a certificate',
  },
  play: {
    title: 'Play games made',
    highlight: 'by makers like you.',
    line: 'Threadbare and Endstar are our games. Learners built the StoryQuests, short story games inside Threadbare.',
    actions: [{ label: 'Play Threadbare', kind: 'primary', href: urls.threadbare }, accountSecondary],
    meta: 'Threadbare runs in your browser · Endstar installs on your computer',
  },
  contribute: {
    title: 'This game needs you.',
    highlight: 'Make a missing piece.',
    line: 'Threadbare, our game, has pieces missing. Take a bounty, join this month’s challenge, or help someone finish theirs.',
    actions: [{ label: 'See open bounties', kind: 'primary', href: urls.bounties }, accountSecondary],
    meta: 'Paid bounties are for 18+ · Everyone gets their name in the credits',
  },
}
