// Prototype notes, shown in the flask button's popover. Not part of the design.
// Problem: the doc's Flow problems line. Today: what prod does (8 December 2026). Drafted: After copy the doc doesn't
// have yet. Open: questions that stay open.
export type ViewKey =
  | 'loginLink'
  | 'dob'
  | 'tooYoung'
  | 'deadEnds'
  | 'username'
  | 'codes'
  | 'emailStep'
  | 'verifyLink'
  | 'welcomeEmail'
  | 'terms'
  | 'devText'

type Note = { problem: string; today: string; drafted?: string; open?: string[] }

/** Each view's name, as in the studio's list. */
export const VIEW_NAME: Record<ViewKey, string> = {
  loginLink: 'No link to log in',
  dob: 'Date of birth',
  tooYoung: 'Too young',
  deadEnds: 'Dead ends',
  username: 'Username',
  codes: 'Codes',
  emailStep: 'Email step',
  verifyLink: 'Verification link',
  welcomeEmail: 'Welcome email',
  terms: 'Terms',
  devText: 'Developer text',
}

// Before and After each have a colour of their own, used only by the prototype's lab button, never by the design.
// Slate and teal stay clear of the app's orange and of the status colours. White on slate-700 and on teal-700 is above
// WCAG AA, and so is slate-800 on slate-100 and teal-800 on teal-100.
export const SIDE = {
  Before: {
    label: 'Before · Today',
    who: 'Today’s screen and copy, as in prod. Prod copy is in English only.',
    icon: 'i-lucide-history',
    button: 'bg-slate-700 text-white hover:bg-slate-800 active:bg-slate-800 focus-visible:outline-slate-700',
    chip: 'bg-slate-100 text-slate-800',
    ring: 'ring-slate-300',
    text: 'text-slate-800',
  },
  After: {
    label: 'After · Proposed',
    who: 'The proposed fix. Each After has a Spanish state too.',
    icon: 'i-lucide-sparkles',
    button: 'bg-teal-700 text-white hover:bg-teal-800 active:bg-teal-800 focus-visible:outline-teal-700',
    chip: 'bg-teal-100 text-teal-800',
    ring: 'ring-teal-300',
    text: 'text-teal-800',
  },
} as const

export const NOTES: Record<ViewKey, Note> = {
  loginLink: {
    problem: 'No sign-up page links to log-in, although the date-of-birth page receives the link.',
    today:
      'auth/signup.hbs and signup/options.hbs end with their Continue button or sign-up options. The route passes the log-in URL to the date-of-birth page, but the template never shows it.',
    drafted:
      'Continue with email (the doc names only Google, Microsoft and GitHub). The proposed order: how to sign up first, then the date of birth. The heading Enter your date of birth (replaces Before we begin… and First, tell us your date of birth.) and the plain Date of birth label.',
    open: [
      'Order: choosing how to sign up first means people pick Google, Microsoft or GitHub before the age check. The account service must still check the age before it creates the account, and keep the provider’s answer while it asks.',
      'Under the date, the doc’s line “You can’t change it later, so check it’s right.” is used word for word.',
    ],
  },
  dob: {
    problem:
      'Teens can’t correct their date of birth. It can be saved only once, and no screen says so. Adults see their age and confirm it; teens go straight to the safety notice, which has no Back button.',
    today:
      'signup/confirm-age.hbs (adults: Back goes to the date) and signup/safety-notice.hbs (teens: OK! and Learn more only).',
    drafted: 'The Spanish. Every English line is the doc’s, word for word.',
    open: [
      'Change date of birth: does it go back to the date page with the date filled in? Until the account exists, nothing is saved, so the date can still change.',
      'Learn more: where it goes isn’t shown here.',
    ],
  },
  tooYoung: {
    problem:
      'The too-young page says Endless Studios is built for teens and adults, which is false where the minimum age is 14 to 16. At log-in, the same case shows “You are too young to use this server” instead of that page.',
    today:
      'Sign-up: auth/age-restricted.hbs with the cat. Log-in: an account with no date of birth gets the birthday prompt (auth/birthday.hbs); a date under the limit shows age_limit_error in its error box and the form stays.',
    drafted: 'Explore as a guest is “Explorar sin cuenta” in Spanish, to avoid the masculine “invitado”.',
    open: [
      'At log-in the heading says Endless Studios (the doc’s age_limit_error). Should it name the Workshop, since the account itself still exists?',
    ],
  },
  deadEnds: {
    problem:
      'The verify page has no way out for a wrong email or one that already has an account. Password reset success has no log-in button. The generic error page shows the raw error as its heading with no link back. When the age check can’t run, the profile step hides its form and offers nothing.',
    today:
      'error.hbs puts err.message in the h1; for an expired or missing sign-up session that is the OIDC code (invalid_request). The blocked profile step is renderSignupBlocked in routes/auth.ts, with a hardcoded English message and status 503.',
    drafted:
      'The email address in the verify line, the reset success line, the whole error page and the blocked step (heading, line, Try again). The 10 minutes is a sample: the template gets the real expiry.',
    open: [
      'Where should Start again go: the email step with the date of birth kept, or the first sign-up page?',
      'The error page can’t tell what went wrong. Should it name the common case (the session expired) or stay general?',
      'Blocked step: the check that fails is the location lookup for the age limit. “We couldn’t check your date of birth” is close enough for a person, but confirm.',
    ],
  },
  username: {
    problem:
      'The username shown isn’t the one you get: numbers are added after the step and the final username is never shown. Teens see a read-only field with no reason.',
    today:
      'The step shows the base (Adjective + Animal, BraveBadger). createSignupUser adds a 3-digit number when the account is created (BraveBadger426) for teens and for adults who keep the suggestion. An adult who edits the name keeps it as typed.',
    drafted: 'Get another is “Ver otro”. The labels First name and Last name and their Spanish.',
    open: [
      'Showing the final username means picking the number before the step and checking it’s free, not at account creation.',
      'Only email sign-ups get the welcome email that holds it (see Welcome email).',
    ],
  },
  codes: {
    problem:
      'I have a code sends signed-out visitors to log in and drops the code. A mistyped code in a sign-up link blocks the whole sign-up instead of continuing without it. Signed-in people who open a code link get no success or error message.',
    today:
      'shared/AccessCode.vue calls $auth.requireLogin() when signed out. A sign-up link’s signup_code is checked in oidc/provider.ts; a bad one throws InvalidRequest and the app’s callback shows “Error logging in” with the raw message. Signed in, the callback applies the stored code and only logs a failure to the console.',
    drafted: 'Everything in the After states: the signed-out code box, the warning on the first sign-up page and both toasts.',
    open: [
      'The app already keeps a pending code (pending-signup-code) across log-in. The signed-out fix can store the typed code there.',
      'The access code’s name is an open question in the doc (access code, enrollment code, código de acceso). Here it is access code the first time on a screen, then code.',
      'The Access code card on the home page: Before is the app’s own strings; After is the doc’s Joining table (Got a code from a facilitator or game leader? Enter it to join. · Enter a code).',
      'Which program the toast names depends on the code: a cohort, a program or a game.',
    ],
  },
  emailStep: {
    problem: 'The email step doesn’t say a code will be sent, and its fields have placeholders but no labels.',
    today: 'signup/email.hbs: aria-labels only, so a sighted person loses the field’s name once they type.',
    drafted:
      'The example address in the email field. The password fields have no placeholder: the copy rules say a placeholder shows an example, never a label.',
  },
  verifyLink: {
    problem: 'The verification link only works in the browser where sign-up started. Teens often read email on their phone.',
    today:
      'The link opens /:uid/verify, which needs the sign-up session cookie. On another device there is none, so the account service shows its error page with the raw error as the heading.',
    drafted:
      'The phone page (heading, line, Start again on this device) and the rest of the email around the doc’s line. The new subject line.',
    open: [
      'Could the link work anywhere, for example by verifying from the link itself and telling the first browser? That would remove the problem instead of explaining it.',
      'The phone page needs the account service to know the link came from a verification email, which it can tell from the path.',
    ],
  },
  welcomeEmail: {
    problem:
      'The welcome email arrives after the person is already logged in, and tells them to sign in. Google, Microsoft and GitHub sign-ups never get it.',
    today: 'signup-welcome.txt, sent only at the end of email sign-up.',
    drafted: 'The Workshop paragraph (replaces “The platform is a space…”), “Next time, log in here:” and the Spanish.',
    open: [
      'Send it to Google, Microsoft and GitHub sign-ups too? Their line would be “You log in with your Google account.”',
    ],
  },
  terms: {
    problem:
      'The terms step says continue signing in during sign-up, and sign-up never links to the privacy policy.',
    today:
      'One partial (terms_page.hbs) and one string (termsPrompt.subtitle) serve sign-up and the log-in prompt after the terms change.',
    drafted:
      'The privacy policy line. Sign up another way (replaces Back): the button goes to How to sign up, so it says so, and it is the way out for someone who doesn’t accept.',
    open: [
      'Legal: minors accept the Terms of Use alone, with no trusted adult. This needs a legal check and is not fixed here.',
      'The privacy policy’s address isn’t known here; the link goes nowhere.',
      'Should the checkbox also cover the privacy policy, or is reading it enough?',
    ],
  },
  devText: {
    problem:
      'Developer text reaches the screen: User disabled, End-User aborted interaction, Invalid date, Invalid input, OTP must be exactly 6 digits.',
    today:
      'User disabled and End-User aborted interaction are OIDC error descriptions (routes/auth.ts) shown by the app’s callback page under “Error logging in”. OTP must be exactly 6 digits is otpValidator’s message (utils/validation.ts). Invalid date and Invalid input are zod defaults shown in the account service’s error box.',
    drafted:
      'Every After here except the disabled account (the doc’s login_callback row): the cancelled log-in, the date, the name fields and the code length.',
    open: [
      'Invalid input: the doc doesn’t say which field shows it. It is shown on the name fields as an example; the fix is a message for each field’s rule.',
      'Cancelled log-in: should the app skip this page and go back to where the person was?',
    ],
  },
}

export const DOC = 'https://claude.ai/artifact/NkQtxRB4y7qY7JW1YA4gDY'
