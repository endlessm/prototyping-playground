// Shared changes as their pull requests summarize them (see "Update summaries.md"): what the updates
// button offers, and the changelog of what already came in.
export const incoming = [
  {
    kind: 'New version',
    title: 'Home v03: code field first',
    summary: 'Tried the code field before the cohort list, so joining takes one step less.',
    who: 'Ana',
    where: 'Your Program discovery',
    when: '10 min ago',
  },
  {
    kind: 'New prototype',
    title: 'Badges Exploration',
    summary: 'How learners see the badges they earned: an empty shelf and a full one.',
    who: 'Ana',
    where: 'Ana’s prototypes',
    when: '2 h ago',
  },
  {
    kind: 'Component version',
    title: 'Studio sidebar v2',
    summary: 'Groups the sidebar links under Teach, Learn and Play.',
    who: 'Ana',
    where: 'Endless Studios',
    when: 'Yesterday',
  },
  {
    kind: 'New prototype',
    title: 'Cohort Calendar',
    summary: 'A month of a cohort’s sessions, with the next one highlighted.',
    who: 'Ana',
    where: 'Ana’s prototypes',
    when: 'Yesterday',
  },
  {
    kind: 'Studio update',
    title: 'Check for updates',
    summary: 'Adds this button. The app restarts to finish.',
    who: 'Studio',
    where: 'The app',
    when: 'Dec 9',
  },
] as const

// Already in this app before the check, newest first.
export const earlier = [
  {
    kind: 'Changes',
    title: 'Shorter join step',
    summary: 'The join flow drops the confirmation screen; Join a cohort goes straight to the code.',
    who: 'Jo',
    where: 'Program Discovery',
    when: 'Dec 9',
  },
  {
    kind: 'New prototype',
    title: 'Studios Home Exploration',
    summary: 'The Studios home today, on desktop and phone, as a canvas to explore from.',
    who: 'Bernardo',
    where: 'Your prototypes',
    when: 'Dec 8',
  },
  {
    kind: 'New prototype',
    title: 'Learner First Run',
    summary: 'A learner’s first minutes after joining a cohort, from the welcome to the first task.',
    who: 'Jo',
    where: 'Jo’s prototypes',
    when: 'Dec 4',
  },
] as const

export type Update = (typeof incoming)[number] | (typeof earlier)[number]
