import type { KitActionSpec } from '../_kit/actions'

// Closing CTA's words, shared by its three versions. The title is Bernardo's; the actions are the spec's.
export const title = 'Join a community and'
export const highlight = 'build stories'

// Endless Studios' contact page: general questions, partnerships and support, read by a person.
export const contactUrl = 'https://endlessstudios.com/about/contact'

// Start Today is an account action, so it goes nowhere yet. Talk to Us opens the real contact page.
export const startToday: KitActionSpec = { label: 'Start Today', kind: 'primary' }
export const talkToUs: KitActionSpec = { label: 'Talk to Us', kind: 'secondary', href: contactUrl }

export const actions = [startToday, talkToUs]
