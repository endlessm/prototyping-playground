import type { HeroChoiceId } from '../_kit/tokens'

// The grid hero's four choices, in its menu's order, with Bernardo's words from the Paper file.
export interface GridChoice {
  id: HeroChoiceId
  label: string
  // How many grid cells the word takes in the menu. The four add up to MENU_CELLS.
  span: number
  // The system palette the choice paints with: actions inside it use `primary` and come out in this colour.
  palette: string
  // The two ends of the choice's gradient, as system palette variables.
  from: string
  to: string
  title: string
  highlight: string
  // One word of the highlight that keeps being retyped (v08): the words it becomes, the first being the highlight's own.
  swap?: { word: string; words: string[] }
  line: string
  primary: string
  secondary?: string
}

export const gridChoices: GridChoice[] = [
  {
    id: 'play',
    label: 'Play',
    span: 3,
    palette: 'rose',
    from: 'var(--color-rose-500)',
    to: 'var(--color-orange-400)',
    title: 'Play games made',
    highlight: 'by makers like you.',
    line: 'Hundreds of games, right in your browser. Find one you love, then see how it was made.',
    primary: 'Play Threadbare',
    secondary: 'See All Games',
  },
  {
    id: 'learn',
    label: 'Learn',
    span: 3,
    palette: 'orange',
    from: 'var(--color-orange-500)',
    to: 'var(--color-yellow-500)',
    title: 'Learn by making.',
    highlight: 'Make something amazing now.',
    swap: {
      word: 'amazing',
      words: [
        'amazing',
        'shiny',
        'awesome',
        'big',
        'weird',
        'tiny',
        'spooky',
        'cozy',
        'epic',
        'silly',
        'brave',
        'magical',
        'wild',
        'funny',
        'playable',
        'yours',
      ],
    },
    line: 'Short video lessons, each with a tool that runs in your browser. Seven of them make a mini-game of your own inside Threadbare, our game.',
    primary: 'Start the first lesson',
    secondary: 'See all lessons',
  },
  {
    id: 'teach',
    label: 'Teach',
    span: 3,
    palette: 'blue',
    from: 'var(--color-blue-500)',
    to: 'var(--color-purple-500)',
    title: 'Bring game making',
    highlight: 'to your Learners.',
    line: 'Learn to run a program at your own pace, then follow the playbook, session by session.',
    primary: 'Start the training',
    secondary: 'Programs for Schools',
  },
  {
    id: 'contribute',
    label: 'Contribute',
    span: 4,
    palette: 'green',
    from: 'var(--color-green-600)',
    to: 'var(--color-teal-500)',
    title: 'Help make real games.',
    highlight: 'Better made together.',
    line: 'Find an artist for your quest, a coder for your idea, or a team for the next jam. Or be the help someone seeks.',
    primary: 'Start Contributing',
  },
]

const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]

// Points the system's `primary` role at the choice's palette, the way the app paints a skill domain (its
// `getDomainStyle`), and names the gradient's two ends for this view's own styles.
export function paint(choice: GridChoice): Record<string, string> {
  const style: Record<string, string> = {
    '--ui-primary': choice.from,
    '--g7-from': choice.from,
    '--g7-to': choice.to,
  }
  for (const shade of shades) style[`--ui-color-primary-${shade}`] = `var(--color-${choice.palette}-${shade})`
  return style
}
