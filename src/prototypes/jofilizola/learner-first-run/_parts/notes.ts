// Prototype notes, shown in the lab button's popover. Not part of the design.
// Problem: the doc's "Learners: flow problems". Today and Proposed: the doc's "Learners: proposed first run" row, with
// what prod does (prod branch, 9 December 2026). Drafted: what the doc doesn't give. Open: questions that stay open.
export type ViewKey = 'welcome' | 'interests' | 'teens' | 'dashboard'

// The lab button's two sides, in the colours Sign-up Flow Problems uses: slate for today, teal for the proposal.
export const SIDE = {
  Today: {
    label: 'Today',
    who: 'Today’s screen and copy, as in prod. Prod copy is in English only.',
    icon: 'i-lucide-history',
    button: 'bg-slate-700 text-white hover:bg-slate-800 active:bg-slate-800 focus-visible:outline-slate-700',
    chip: 'bg-slate-100 text-slate-800',
    text: 'text-slate-700',
  },
  Proposed: {
    label: 'Proposed',
    who: 'The proposed first run, with minimal changes to today. Each Proposed state has a Spanish one too.',
    icon: 'i-lucide-sparkles',
    button: 'bg-teal-700 text-white hover:bg-teal-800 active:bg-teal-800 focus-visible:outline-teal-700',
    chip: 'bg-teal-100 text-teal-800',
    text: 'text-teal-700',
  },
} as const

type Note = { step: string; problem: string; today: string; proposed: string; drafted?: string; open?: string[] }

export const NOTES: Record<ViewKey, Note> = {
  welcome: {
    step: '1. Welcome',
    problem: 'The interests pop-up opens with no introduction, on whatever page the learner lands on, before the dashboard.',
    today:
      'Interests pop-up, no intro: it opens straight on “What do you want to Learn?” (UserInfo/interestsQuestionsModal.vue).',
    proposed:
      'A first step in the same pop-up. Title: Welcome to the Workshop! Text: Here you join programs, make games with others and get feedback on your work. First, tell us what you’re into.',
    drafted:
      'The step keeps the pop-up’s own Skip and Next. The Proposed pop-up is built from Nuxt UI, as the app’s newer modals are: a UModal with the title and text in its header, the answers as a UCheckboxGroup of cards, and Skip and the main button in the footer. All Spanish is drafted here. For a teen, Skip still ends on the teen step (3).',
  },
  interests: {
    step: '2. Interests',
    problem: 'The last button says Next but saves and closes, and a failed save says nothing.',
    today:
      'What do you want to Learn? · What are your Game Interests? · Next on both steps. Next on the last step saves and closes (Save only on the profile page).',
    proposed: 'What do you want to learn? · What kinds of games do you like? · the last button says Save interests.',
    drafted:
      'The games hint is the strings table’s “Pick one or more types of games you’d like to make.” The topics hint only gains a full stop, to match it. Spanish: ¿Qué tipos de juegos te gustan? and Guardar intereses; ¿Qué quieres aprender? and both hints are the Spanish today, with a full stop.',
    open: [
            'The save error (“We couldn’t save your interests. Try again from your profile.”) is in the strings table, not shown here.',
      'Interest names are sample: the real lists come from the server.',
    ],
  },
  teens: {
    step: '3. Teens only',
    problem:
      'Teens get no in-app explanation of their limits. The only explanation is the sign-up safety notice; the first time a teen meets it again is a locked button.',
    today: 'Nothing. The pop-up closes onto the dashboard.',
    proposed:
      'A new last step for teens: Some features are limited for now. To change your username or profile picture, or join a game’s Discord, you’ll need permission from a trusted adult. We’ll show you how when you get there.',
    drafted: 'The button, Continue (Continuar), from the Buttons rule, and the shield icon in the gating colour. A UModal like the other steps, with the title kept for screen readers. Adults never see this step.',
    open: [
      'The doc’s open question recommends “a parent or other trusted adult” on first mention; the first-run row says “a trusted adult”, which is kept.',
      'The trusted-adult pop-up itself (kid_challenge.*) is rewritten in the strings table, not here.',
    ],
  },
  dashboard: {
    step: '4. Dashboard',
    problem: 'The welcome card doesn’t say what to do: “This is just the start of a trip…” names no action.',
    today:
      'Welcome to the Endless Studios Platform! · This is just the start of a trip filled with unique learning and game making experiences. · Explore programs · I have an access code.',
    proposed:
      'Welcome to the Workshop! · Join a program to start making games with others. Find one that fits you, or enter a code if you have one. · Explore programs · Enter a code.',
    drafted:
      'Spanish: Ingresar un código follows the app’s “ingresa el código”. The Access code card beside it is rebuilt as a UCard, put in sentence case and gets the same Enter a code button (today Access Code and I have a code); its Spanish loses “tu” and gains a comma.',
    open: [
      'The hero carousel and the sidebar keep today’s title case (Embark on a Game-Making Adventure…, Learn More): they aren’t part of this proposal.',
      'The feed under the card is left out of this prototype.',
      'The profile card says Set up your profile, which opens the profile editor (today Edit Profile, a link to the profile page). The strings table also proposes Go to your profile once it’s set up; when the card switches is open.',
    ],
  },
}

export const DOC = 'https://claude.ai/artifact/NkQtxRB4y7qY7JW1YA4gDY'
