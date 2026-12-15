// Sample threads on Home v03, shared by the comment explorations.
export const threads = [
  {
    n: 1,
    who: 'Jo',
    initials: 'JF',
    target: 'Heading "Find your cohort"',
    text: 'Can the title be shorter? It wraps on a phone.',
    replies: 1,
    when: '2 h ago',
    x: '-12px',
    y: '14px',
  },
  {
    n: 2,
    who: 'Ana',
    initials: 'AL',
    target: 'Button "Join"',
    text: 'Join wraps to two lines at 360 px.',
    replies: 0,
    when: '40 min ago',
    x: '86px',
    y: '206px',
  },
  {
    n: 3,
    who: 'Jo',
    initials: 'JF',
    target: 'Input "Access code"',
    text: 'Love the code field first. Keep it.',
    replies: 2,
    when: 'Yesterday',
    x: '62%',
    y: '78px',
    resolved: true,
  },
] as const

export type Thread = (typeof threads)[number]
