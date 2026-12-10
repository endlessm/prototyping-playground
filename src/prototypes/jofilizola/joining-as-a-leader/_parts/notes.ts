// Prototype notes, shown in the flask button's popover. Not part of the design.
import type { RoleKey } from './copy'

// What the app shows today after the same code (prod, 8 December 2026; Dashboard/JoinConfirmationModal.vue).
export const TODAY: Record<RoleKey, string> = {
  learner: 'Joined · Start Learning.',
  member: 'An empty card with Joined · Start Learning, which opens a page that doesn’t exist.',
  gameMember: 'Joined · Start Learning.',
  facilitator: 'The learner card: Joined, the program’s learner description, Explore More Programs and Start Learning, which opens the learner page.',
  programManager: 'The learner card with a Manage cohorts button: Joined, the learner description and Explore More Programs.',
  programAdmin: 'The same card as a program manager: Joined, the learner description, Explore More Programs and Manage cohorts.',
  institutionAdmin: 'An empty card with Joined · Start Learning, which opens a page that doesn’t exist.',
  gameLeader: 'The learner card: Joined · Explore More Games · Start Learning.',
  gameMentor: 'The learner card: Joined · Explore More Games · Start Learning.',
}

// Where the card's main button goes in the app. Here it closes the card.
export const GOES_TO: Record<RoleKey, string> = {
  learner: 'the program page, in the cohort',
  member: 'Programs, showing the institution’s programs',
  gameMember: 'the game page',
  facilitator: 'the cohort page',
  programManager: 'New cohort, in this program',
  programAdmin: 'the program’s Manage page',
  institutionAdmin: 'the institution’s Manage page',
  gameLeader: 'the game’s Manage page',
  gameMentor: 'the game’s Manage page',
}

export const OPEN: Partial<Record<RoleKey, string[]>> = {
  member: ['The doc names the role Institution member, with Member only under an Institution role label. Which Spanish label institution members get (Estudiante or Integrante) is still open.'],
  programManager: [
    'English: Program manager or Manager. Recommended: Program manager; Manager only under a Program role label.',
    'Spanish: today Gestor, which is masculine. Drafted here as Responsable de programa.',
  ],
  gameLeader: ['The doc has no body text for game roles yet.'],
  gameMentor: [
    'Spanish: Mentor is open. Mentor/a breaks the no-slash rule, so the sentences say Haces mentoría en… and the label keeps Mentor de juego.',
    'The doc has no body text for game roles yet.',
  ],
}
