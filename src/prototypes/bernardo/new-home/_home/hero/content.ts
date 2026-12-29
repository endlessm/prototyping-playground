import endstar from '~/assets/images/endstar-bg.webp'
import lino from './art/sq-lino.webp'
import renya from './art/sq-renya.webp'
import neighborhoods from './art/neighborhoods.webp'
import threadbare from './art/threadbare.webp'

// The words and samples of the Studios Home Exploration's hero (Home/Hero v10), whose Content status lists the sources.
export type ChoiceId = 'play' | 'learn' | 'contribute' | 'teach'

export interface Choice {
  id: ChoiceId
  label: string
  title: string
  highlight: string
  line: string
  primary: { label: string; to?: string; target?: string }
  secondary?: { label: string; to?: string }
}

export const choices: Choice[] = [
  {
    id: 'play',
    label: 'Play',
    title: 'Play games made',
    highlight: 'by makers like you.',
    line: 'Hundreds of games, right in your browser. Find one you love, then see how it was made.',
    primary: { label: 'Play Threadbare', to: 'https://play.threadbare.game/', target: '_blank' },
    secondary: { label: 'See All Games', to: '/games/' },
  },
  {
    id: 'learn',
    label: 'Learn',
    title: 'Learn by making.',
    highlight: 'Make something amazing now.',
    line: 'Short video lessons, each with a tool that runs in your browser. Seven of them make a mini-game of your own.',
    primary: { label: 'Start the first lesson' },
    secondary: { label: 'See all lessons' },
  },
  {
    id: 'contribute',
    label: 'Contribute',
    title: 'Help make real games.',
    highlight: 'Better made together.',
    line: 'Find an artist for your quest, a coder for your idea, or a team for the next jam. Or be the help someone seeks.',
    primary: { label: 'Start Contributing' },
  },
  {
    id: 'teach',
    label: 'Teach',
    title: 'Bring game making',
    highlight: 'to your Learners.',
    line: 'Learn to run a program at your own pace, then follow the playbook, session by session.',
    primary: { label: 'Start the training' },
    secondary: { label: 'Programs for Schools' },
  },
]

export const games = [
  {
    name: 'Threadbare',
    by: 'Our game',
    art: threadbare,
    position: '9% 20%',
    zoom: 1.3,
    href: 'https://play.threadbare.game/',
  },
  {
    name: 'Endstar',
    by: 'Our game',
    art: endstar,
    position: '78% 40%',
    zoom: 1,
    href: 'https://endlessstudios.com/endstar',
  },
  { name: 'El Hilo Que No Tejí', by: 'Made by learners', art: lino, position: 'center', zoom: 1 },
  { name: 'Renya: Beyond Sorrow', by: 'Made by learners', art: renya, position: 'center', zoom: 1 },
]

// Play with the games the company features first. Neighborhoods is E-Line Media's cozy city sim; its art and its date
// (to be announced) come from its Steam page.
const [threadbareGame, endstarGame, ...learnerGames] = games
export const featuredGames = [
  { ...threadbareGame!, by: 'Featured Game' },
  {
    name: 'Neighborhoods',
    by: 'Featured Game · Coming soon',
    art: neighborhoods,
    position: 'center',
    zoom: 1,
    href: 'https://store.steampowered.com/app/3922000/',
  },
  { ...endstarGame!, by: 'Featured Game' },
  ...learnerGames,
]
export const featuredPlay: Pick<Choice, 'primary' | 'secondary'> = {
  primary: { label: 'See All Games', to: '/games/' },
  secondary: undefined,
}

// What Learn says when it shows the 13 skills, each one a one-hour workshop.
export const skillsLine = '13 one-hour workshops, each with something you made at the end.'

export const sessions = [
  { program: 'Explore: Godot', title: 'Pong Mods', count: 'Session 1 of 10', progress: 100, seats: 'AJMSL' },
  { program: 'Core: Threadbare', title: 'Make the Mechanic Yours', count: 'Session 4 of 18', progress: 64, seats: 'KTRN' },
  { program: 'Explore: Threadbare', title: 'Music & Sound', count: 'Art workshop', progress: 28, seats: 'DECAMJ' },
]
