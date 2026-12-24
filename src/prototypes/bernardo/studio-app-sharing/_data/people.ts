// The people in this prototype's sample, with the colour their avatar carries everywhere.
export const people = {
  You: { initials: 'BC', name: 'Bernardo', color: 'bg-cornflower-600' },
  Bernardo: { initials: 'BC', name: 'Bernardo', color: 'bg-cornflower-600' },
  Ana: { initials: 'AL', name: 'Ana', color: 'bg-rose-500' },
  Jo: { initials: 'JF', name: 'Jo', color: 'bg-amber-600' },
  Studio: { initials: 'EP', name: 'Studio', color: 'bg-slate-800' },
} as const

export type Person = keyof typeof people
