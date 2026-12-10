<!-- @studio-id 58hmk1gzqkjyct8w -->
<script setup lang="ts">
import { PrototypeLink, usePrototypeArtifactHref } from '#studio/prototype'
import { DOC, SIDE } from './_parts/notes'

// The prototype's front page, in the blueprint style of Sharing Task Updates' overview: what goes wrong today, what the
// prototype proposes, the proposed sign-up order, then every problem with links to its Before, After and Spanish
// states, in the colours the lab button uses. A page about the prototype, not a screen of the app, so it has no app
// frame. Contrast, all above WCAG AA: white and blue-200 on blue-800, blue-900 and blue-700 on white, slate-800 on
// slate-100 and teal-800 on teal-100.
const href = usePrototypeArtifactHref()
const state = (id: string) => `/prototypes/tdhck9tr4v3z7gvr/artifacts/${id}`

const problems = [
  'No sign-up page links to log-in, and log-in pages, errors and emails say sign in, server or developer text.',
  'Several pages are dead ends: no way forward, no way back, or an error with the raw message as its heading.',
  'Codes get lost: signed out, mistyped in a sign-up link, or applied with no message at all.',
  'Teens can’t fix a wrong date of birth, and nothing says the date is permanent.',
  'Every error in the account service is in English, even for a Spanish reader.',
]
const fixes = [
  'Already have an account? Log in on every sign-up page, and log in everywhere.',
  'A new order: choose how to sign up first, then enter the date of birth.',
  'Change date of birth for adults and teens, and a line saying the date can’t change later.',
  'A way forward on every page, plain errors that say what to do, and access codes that are kept or explained.',
  'Every After in English and Spanish, with the doc’s copy word for word where it has it.',
]

// The proposed sign-up, in order. Steps marked moved are where the new order differs from today.
const FLOW = [
  { title: 'How to sign up', note: 'Moved first', en: 'w2ppd06q44q96m0j', es: 'q3wde2smc376v90x' },
  { title: 'Date of birth', note: 'Moved second', en: 'mqjj4y4q92x2zrgx', es: 'vb70fpskfwrm24sr' },
  { title: 'Confirm your age (adults)', en: '4bgwy04gqy3whc97', es: 'hcmy9bag9xwzpk41' },
  { title: 'To help keep you safe (teens)', en: 'n5nrbebhyvch3bzm', es: '9frbcgckywg902pq' },
  { title: 'Terms of Use', en: 'abs8x9kebxkxdhsg', es: 'b3533tkc623wvssn' },
  { title: 'Email and password', en: '8phk3psptz74q7j1', es: 'wfqzrh443kbmnndx' },
  { title: 'Verify your email', en: '53eaj10jt4rr3xq1', es: '42pvxwgq5q2qrbbq' },
  { title: 'Your profile and username', en: 'k9m1sgn0rsvs1w83', es: 'x5k4j4fvtpdyzt2k' },
  { title: 'Welcome email', en: 'vpwn03w4dw1qnk7d', es: 'jgaxfba9z32yjqsw' },
]

type Row = { label: string; before?: string; after: string; es: string }
type Problem = { view: string; problem: string; fix: string; rows: Row[] }
const PROBLEMS: Problem[] = [
  {
    view: 'No link to log in',
    problem: 'No sign-up page links to log-in.',
    fix: 'Already have an account? Log in on both pages, and how to sign up comes first.',
    rows: [
      { label: 'How to sign up', before: '734baks4p3pked6h', after: 'w2ppd06q44q96m0j', es: 'q3wde2smc376v90x' },
      { label: 'Date of birth', before: 'ftjcwcag7w6fqfqc', after: 'mqjj4y4q92x2zrgx', es: 'vb70fpskfwrm24sr' },
    ],
  },
  {
    view: 'Date of birth',
    problem: 'Teens can’t correct their date of birth, and no screen says it’s permanent.',
    fix: 'Says the date can’t change later, and Change date of birth for adults and teens.',
    rows: [
      { label: 'Adult', before: '3g1jv6hh0c53x5hx', after: '4bgwy04gqy3whc97', es: 'hcmy9bag9xwzpk41' },
      { label: 'Teen', before: '4aab3g0wv60d36s5', after: 'n5nrbebhyvch3bzm', es: '9frbcgckywg902pq' },
    ],
  },
  {
    view: 'Too young',
    problem: 'The page talks down to a child and isn’t true everywhere. Log-in says “You are too young to use this server”.',
    fix: 'One plain page for sign-up and log-in that says why.',
    rows: [
      { label: 'Sign-up', before: 'fr0sqq232mj86wnt', after: 'pf1qtace0wmbxc4c', es: '50dgv1a5t6e4btd7' },
      { label: 'Log-in', before: 'ehma28eg8gtjqhyg', after: 'jq7z1d04qae45ne5', es: '4bpms10r89rghh5a' },
    ],
  },
  {
    view: 'Dead ends',
    problem: 'Four pages with no way forward or back.',
    fix: 'Each gets a next step: Start again, Log in, a way back or Try again.',
    rows: [
      { label: 'Verify page', before: 'dfxdc7q9xsw7y9ed', after: '53eaj10jt4rr3xq1', es: '42pvxwgq5q2qrbbq' },
      { label: 'Password reset', before: 'jpmsj4ysd8yk407p', after: 'znv2n5v9523f5yfd', es: 'znzj5nwmb79fay71' },
      { label: 'Error page', before: 'x8cc2ref77q7bsdq', after: 'yphwkc9ym2rd065j', es: 'seyvgec4veft1y8h' },
      { label: 'Age check down', before: 'exw1qmp9csb33qr2', after: '5nke75nbmrbwpd23', es: 'a9rf0tqzay1m351z' },
    ],
  },
  {
    view: 'Username',
    problem: 'The username shown isn’t the final one.',
    fix: 'Shows the final username, and says why teens can’t change it yet.',
    rows: [
      { label: 'Adult', before: '5byc7j57jsermjkd', after: 'k9m1sgn0rsvs1w83', es: 'x5k4j4fvtpdyzt2k' },
      { label: 'Teen', before: '5p1t5h13sx992bys', after: 'wqy9mb7va6ewyqr2', es: 'vehva308m9zbmn9a' },
    ],
  },
  {
    view: 'Codes',
    problem: 'Access codes get lost when signed out, block sign-up when mistyped, and apply with no message.',
    fix: 'The code is kept through log-in, a mistyped one is explained, and a toast says what happened.',
    rows: [
      { label: 'I have a code, signed out', before: '6sn40a93f9mk9x56', after: 'v3gf2d24h9j1dt62', es: 'b8xtwgqc5pg0je7s' },
      { label: 'Mistyped code in a sign-up link', before: 'waj26949ppy9dr20', after: 'enhgp2w13zdqe0t9', es: 'qnvtsr2gn72f9ac8' },
      { label: 'Code link, signed in · joined', before: 'ys4aq9a6rr3cddye', after: '89fzg8tnc8n50x3g', es: 'rt281xyxwws5eqq7' },
      { label: 'Code link, signed in · didn’t work', after: 'xdqjhfsgsfzvc1b2', es: 'pgfatfskg4dd88mq' },
    ],
  },
  {
    view: 'Email step',
    problem: 'The page doesn’t say a code will be sent, and its fields have no labels.',
    fix: 'Says a code is coming, with labels on every field.',
    rows: [{ label: 'Email and password', before: 'ppmcvghptt7wfz8k', after: '8phk3psptz74q7j1', es: 'wfqzrh443kbmnndx' }],
  },
  {
    view: 'Verification link',
    problem: 'The link only works in the browser where sign-up started.',
    fix: 'The email says so, and the phone gets a page that explains it.',
    rows: [
      { label: 'Email', before: '0757anpwwqx2k6qa', after: 'mgxaaqprz2y3yvdn', es: 'edb5aedj2k86615y' },
      { label: 'On the phone', before: 'x2k5dg82v70hsy6y', after: 'e4q0hj80hh5zekrv', es: '499f83m9w6q9c3m3' },
    ],
  },
  {
    view: 'Welcome email',
    problem: 'It arrives once the person is logged in, and tells them to sign in.',
    fix: 'Says what the Workshop is and how to log in next time.',
    rows: [{ label: 'Welcome email', before: 'nybdnv7r6b8pfnxh', after: 'vpwn03w4dw1qnk7d', es: 'jgaxfba9z32yjqsw' }],
  },
  {
    view: 'Terms',
    problem: 'Sign-up says “continue signing in”, and there’s no privacy policy link.',
    fix: 'One line for sign-up and one for log-in, a privacy policy line, and Sign up another way.',
    rows: [
      { label: 'Sign-up', before: '4za3bzw37qrpmwgh', after: 'abs8x9kebxkxdhsg', es: 'b3533tkc623wvssn' },
      { label: 'Log-in', after: 'rjxev7zgxpj5dktr', es: '8pex3vnt7ekx53ae' },
    ],
  },
  {
    view: 'Developer text',
    problem: 'User disabled, End-User aborted interaction, Invalid date, Invalid input and OTP must be exactly 6 digits reach the screen.',
    fix: 'Each says what happened and what to do, in plain words.',
    rows: [
      { label: 'User disabled', before: '87aac9cxaj3s77qt', after: 'qr2xmgc73t8a7sf9', es: 'ghvevg8qrc5hran5' },
      { label: 'End-User aborted interaction', before: 'qea3wzg5yn8q699c', after: 'kjmhh02fvq67dbdb', es: '8r1z8nd01hn6qhqh' },
      { label: 'Invalid date', before: 'd7tsbqbgnwrmq00z', after: 'g2z8593p3ttd4zxv', es: '2z0qbfx5ytsnzknr' },
      { label: 'Invalid input', before: '158m6wdcy6m0p6ch', after: 'wzckmaxyfyr87na2', es: '191mdpcyzjq6m670' },
      { label: 'OTP must be exactly 6 digits', before: 'mq9bq3aq4m4tqmkk', after: 'mayw03c62rvk2s6q', es: 'wtbakbtfffyf7p6k' },
    ],
  },
]

const OPEN = [
  'Legal: minors accept the Terms of Use alone, with no trusted adult. This needs a legal check and isn’t fixed here.',
  'The new order lets people pick Google, Microsoft or GitHub before the age check. The account service must still check the age before it creates the account.',
  'Change date of birth: does it go back to the date page with the date filled in?',
  'Could the verification link work on any device, instead of explaining that it doesn’t?',
  'The access code’s name is still open in the doc: access code the first time on a screen, then code.',
]
</script>

<script lang="ts">
export const system = { user: null }
</script>

<template>
  <div class="min-h-screen bg-blue-800">
    <div class="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-12 md:px-8 md:py-16">
      <header class="flex flex-col gap-4">
        <div class="flex flex-wrap items-center gap-2">
          <UBadge color="neutral" variant="solid" label="Work in progress" class="bg-blue-300 text-blue-900" />
          <span class="text-sm font-medium text-blue-200">Sign-up and account</span>
        </div>
        <h1 class="text-4xl font-semibold text-white lg:text-5xl">Sign-up flow problems</h1>
        <p class="max-w-3xl text-lg text-blue-200">
          Sign-up and log-in live in the account service, apart from the Workshop. Its pages have dead ends, lose access
          codes and show developer text, in English only. This prototype shows each problem as it is today, next to the
          fix, in English and Spanish.
        </p>
        <div class="flex flex-wrap gap-2 pt-2">
          <UButton :to="href('No link to log in')" color="neutral" size="lg" class="bg-white text-blue-900 no-underline hover:bg-blue-50" label="Start with the first problem" trailing-icon="i-lucide-arrow-right" />
          <UButton :to="state('w2ppd06q44q96m0j')" color="neutral" variant="outline" size="lg" class="bg-transparent text-white ring-blue-300 no-underline hover:bg-blue-700" label="See the proposed sign-up" />
        </div>
      </header>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        <UCard variant="outline" class="bg-white ring-blue-100" :ui="{ body: 'flex flex-col gap-3' }">
          <h2 class="text-lg font-semibold text-blue-900">The problem today</h2>
          <ul class="flex flex-col gap-2">
            <li v-for="p in problems" :key="p" class="flex items-start gap-3 text-sm text-blue-700">
              <UIcon name="i-lucide-circle-alert" class="mt-0.5 size-5 flex-none text-blue-600" aria-hidden="true" />{{ p }}
            </li>
          </ul>
        </UCard>
        <UCard variant="outline" class="bg-white ring-blue-100" :ui="{ body: 'flex flex-col gap-3' }">
          <h2 class="text-lg font-semibold text-blue-900">What the prototype proposes</h2>
          <ul class="flex flex-col gap-2">
            <li v-for="f in fixes" :key="f" class="flex items-start gap-3 text-sm text-blue-700">
              <UIcon name="i-lucide-check" class="mt-0.5 size-5 flex-none text-blue-600" aria-hidden="true" />{{ f }}
            </li>
          </ul>
        </UCard>
      </div>

      <section class="flex flex-col gap-4" aria-labelledby="flow">
        <div class="flex flex-col gap-2">
          <h2 id="flow" class="text-2xl font-semibold text-white">The proposed sign-up, in order</h2>
          <p class="max-w-3xl text-sm text-blue-200">
            Today the date of birth comes first. The proposal asks how to sign up first, then the date of birth. Each step
            links to its After state.
          </p>
        </div>
        <ol class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="(s, i) in FLOW" :key="s.title" class="flex flex-col gap-2 rounded-xl bg-white p-4 ring-2" :class="SIDE.After.ring">
            <div class="flex flex-wrap items-center gap-2">
              <span class="flex size-6 flex-none items-center justify-center rounded-full text-xs font-semibold" :class="SIDE.After.button">{{ i + 1 }}</span>
              <span v-if="s.note" class="rounded-full px-2 py-0.5 text-xs font-semibold" :class="SIDE.After.chip">{{ s.note }}</span>
            </div>
            <h3 class="font-semibold text-blue-900">{{ s.title }}</h3>
            <p class="flex gap-x-3 text-sm">
              <PrototypeLink :to="state(s.en)" class="font-medium underline-offset-2 hover:underline" :class="SIDE.After.text">English</PrototypeLink>
              <PrototypeLink :to="state(s.es)" class="font-medium underline-offset-2 hover:underline" :class="SIDE.After.text">Spanish</PrototypeLink>
            </p>
          </li>
        </ol>
      </section>

      <section class="flex flex-col gap-4" aria-labelledby="problems">
        <div class="flex flex-col gap-2">
          <h2 id="problems" class="text-2xl font-semibold text-white">Problem by problem</h2>
          <p class="max-w-3xl text-sm text-blue-200">
            One view per problem. Every screen has a lab button in its top left corner, in the colour of its side.
          </p>
        </div>

        <!-- The legend, in the lab button's colours. -->
        <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div v-for="k in (['Before', 'After'] as const)" :key="k" class="flex items-start gap-3 rounded-xl p-4" :class="SIDE[k].chip">
            <span class="flex size-9 flex-none items-center justify-center rounded-full" :class="SIDE[k].button">
              <UIcon :name="SIDE[k].icon" class="size-5" aria-hidden="true" />
            </span>
            <div class="flex flex-col gap-0.5">
              <p class="font-semibold">{{ SIDE[k].label }}</p>
              <p class="text-sm">{{ SIDE[k].who }}</p>
            </div>
          </div>
        </div>

        <ol class="grid grid-cols-1 gap-3 md:grid-cols-2">
          <li v-for="(p, i) in PROBLEMS" :key="p.view" class="flex flex-col gap-3 rounded-xl bg-white p-4">
            <div class="flex items-center gap-2">
              <span class="flex size-6 flex-none items-center justify-center rounded-full bg-blue-800 text-xs font-semibold text-white">{{ i + 1 }}</span>
              <h3 class="font-semibold text-blue-900">
                <PrototypeLink :to="href(p.view)" class="underline-offset-2 hover:underline">{{ p.view }}</PrototypeLink>
              </h3>
            </div>
            <dl class="flex flex-col gap-2 text-sm">
              <div class="flex items-start gap-2">
                <dt class="flex-none rounded-full px-2 py-0.5 text-xs font-semibold" :class="SIDE.Before.chip">Today</dt>
                <dd class="text-blue-700">{{ p.problem }}</dd>
              </div>
              <div class="flex items-start gap-2">
                <dt class="flex-none rounded-full px-2 py-0.5 text-xs font-semibold" :class="SIDE.After.chip">Fix</dt>
                <dd class="text-blue-700">{{ p.fix }}</dd>
              </div>
            </dl>
            <ul class="flex flex-col gap-1 border-t border-blue-100 pt-3">
              <li v-for="r in p.rows" :key="r.after" class="flex flex-wrap items-baseline gap-x-3 text-sm">
                <span class="text-blue-900">{{ r.label }}</span>
                <PrototypeLink v-if="r.before" :to="state(r.before)" class="font-medium underline-offset-2 hover:underline" :class="SIDE.Before.text">Before</PrototypeLink>
                <PrototypeLink :to="state(r.after)" class="font-medium underline-offset-2 hover:underline" :class="SIDE.After.text">After</PrototypeLink>
                <PrototypeLink :to="state(r.es)" class="font-medium underline-offset-2 hover:underline" :class="SIDE.After.text">Spanish</PrototypeLink>
              </li>
            </ul>
          </li>
        </ol>
      </section>

      <UCard as="section" variant="outline" class="bg-white ring-blue-100" :ui="{ body: 'flex flex-col gap-3' }" aria-labelledby="open">
        <h2 id="open" class="text-lg font-semibold text-blue-900">Still open</h2>
        <ul class="list-disc space-y-1 ps-5 text-sm text-blue-700">
          <li v-for="q in OPEN" :key="q">{{ q }}</li>
        </ul>
      </UCard>

      <p class="flex items-start gap-2 text-sm text-blue-200">
        <UIcon name="i-lucide-info" class="mt-0.5 size-4 flex-none" aria-hidden="true" />
        <span>
          On each screen, the lab button in the top left corner says whether it’s today or the fix, what prod does today
          and what’s still open. The copy comes from the
          <ULink :to="DOC" target="_blank" class="font-medium text-white underline underline-offset-2">Copy and translations review</ULink>.
          Ana García, BraveBadger426 and Threadbare are sample names.
        </span>
      </p>
    </div>
  </div>
</template>
