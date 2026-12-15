// The people in this prototype's sample, with the colour their avatar carries everywhere.
export const people = {
  You: { initials: 'BC', name: 'Bernardo', color: '#2563eb' },
  Bernardo: { initials: 'BC', name: 'Bernardo', color: '#2563eb' },
  Ana: { initials: 'AL', name: 'Ana', color: '#e11d48' },
  Jo: { initials: 'JF', name: 'Jo', color: '#d97706' },
  Studio: { initials: 'EP', name: 'Studio', color: '#171717' },
} as const

export type Person = keyof typeof people
