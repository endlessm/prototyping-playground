<!-- @studio-id ncphvrw0ap1gp5r7 -->
<script setup lang="ts">
import { PrototypeLink, usePrototypeArtifactHref } from '#studio/prototype'
import { DOC, OPEN, ROLE, type Role } from './_parts/notes'

// The prototype's front page, in the blueprint style of Joining as a Leader's and Program Discovery's overviews:
// what goes wrong today, what the prototype proposes, and the whole flow in two lanes, one for the learner and one for
// the facilitator, each in the colour its screens' lab button uses. A page about the prototype, not a screen of the
// app, so it has no app frame. Contrast, all above WCAG AA: white and blue-200 on blue-800, blue-900 and blue-700 on
// white and on blue-50, violet-800 on violet-100 and teal-800 on teal-100.
const href = usePrototypeArtifactHref()
const state = (id: string) => `/prototypes/g03q4f7bpzwtcgs9/artifacts/${id}`

const problems = [
  'Every task update, help requests included, is posted on the cohort’s feed as “Assignment Update: {task}”, with its files. The form never says so, and the learner can’t take it down.',
  'The learner can only submit the task or ask for help. There’s no way to share work in progress and get feedback on it.',
  'The facilitator’s button for sending work back is called Feedback. It also removes the XP the learner got on submit.',
  'The learner sees only a Feedback chip and a “New feedback” notice, so neither side knows the work went back.',
]
const fixes = [
  'Two buttons on the update form: Share progress, for feedback on work in progress, and Submit for completion, when the task is done.',
  'One checkbox on the form posts an update on the cohort’s feed too. It’s off until the learner turns it on, and each update can be taken off the feed or posted later.',
  'The facilitator answers work in progress with feedback. A submission gets Approve or Send back, and sending back needs feedback.',
  'One set of statuses for both sides, a Sent back banner for the learner, and a notification of its own for sent-back work.',
  'The task panel keeps today’s layout: the Updates tab lists updates as Type, Your notes and Status, one opens its details with the feedback under it, and the form replaces the list.',
]

type Step = { role: Role; title: string; body: string; links: { label: string; en: string; es: string }[] }
const STEPS: Step[] = [
  {
    role: 'learner',
    title: 'Shares progress',
    body: 'Writes an update with a question. The checkbox to post it on the cohort’s feed too stays off unless the learner turns it on. The status stays In progress.',
    links: [{ label: 'Send an update · Sharing progress', en: 'r9c6026csq6mm1n3', es: 'nj80mcs4a1gj2vw0' }],
  },
  {
    role: 'facilitator',
    title: 'Sends feedback',
    body: 'Sees the update in To review. Work in progress only gets Send feedback, which never changes the status.',
    links: [{ label: 'Review an update · Work in progress', en: 'k2zjvy0a8k7xt3b0', es: '9vp62dv6kk78319q' }],
  },
  {
    role: 'learner',
    title: 'Gets the feedback',
    body: 'A notification, then New feedback on the task. The feedback sits on the update it answers.',
    links: [
      { label: 'Notification · Feedback only', en: 'h4thst59xbvq1zzf', es: '464y8thxvk32dq01' },
      { label: 'Your updates · New feedback', en: 'p8qq9zh9006q2m8z', es: 'xm41cgj7k3jcb3pp' },
    ],
  },
  {
    role: 'learner',
    title: 'Submits for completion',
    body: 'Adds the finished work and a file. The status becomes Submitted for completion.',
    links: [
      { label: 'Send an update · Submitting for completion', en: '5pw5ybspdkgvhc9k', es: '0tvpts740ttceqjg' },
      { label: 'Your updates · Posted on the feed', en: 'pz0vbh3m9f2jvw4a', es: 'e5ey54z05zn11grx' },
      { label: 'Your updates · Only facilitators', en: 'd6whc40jat6qevxb', es: 'faw6a8xm03ghs4hg' },
    ],
  },
  {
    role: 'facilitator',
    title: 'Approves or sends back',
    body: 'A submission gets Approve or Send back. Send back needs feedback; try it with the field empty.',
    links: [{ label: 'Review an update · Submitted for completion', en: 'pg2xaz45xevt8yjy', es: 'p2e3a5k4g4wcz9c2' }],
  },
  {
    role: 'learner',
    title: 'Sees it was sent back',
    body: 'A notification of its own, then a Sent back banner that says who sent it back and what to do, with Submit again.',
    links: [
      { label: 'Notification · Sent back', en: 'fq2arcrfvzqzxxx8', es: 'fznk48t4f051p57c' },
      { label: 'Your updates · Sent back', en: '5zhce56pxe397ak1', es: 'x1pwx985p8b29904' },
    ],
  },
  {
    role: 'facilitator',
    title: 'Waits for the new submission',
    body: 'The status is Sent back. The facilitator can still send feedback while the learner works.',
    links: [{ label: 'Review an update · After sending back', en: '0mh124d0t4wxabq4', es: '52fq1jh3w8f7908j' }],
  },
  {
    role: 'learner',
    title: 'Task completed',
    body: 'Once approved, the task is Completed and there’s nothing more to send.',
    links: [{ label: 'Your updates · Completed', en: 'qat18cw90680yx90', es: 'a37v7qfjsjef0b39' }],
  },
]
const FEED = [
  { label: 'On the feed · Your post', en: 'pr2cgscjqrfbeyf1', es: 'sa7a6y234sqvpj5m' },
  { label: 'On the feed · Just removed', en: 'hrrf86h0veg0p8a0', es: 'v9dvk4dvx2gqhhc0' },
]
const STATUSES = [
  { label: 'In progress', es: 'En progreso', who: 'While the learner works and shares progress' },
  { label: 'Submitted for completion', es: 'Enviada como completada', who: 'Waiting for the facilitator' },
  { label: 'Sent back', es: 'Devuelta', who: 'Waiting for the learner to submit again' },
  { label: 'Completed', es: 'Completada', who: 'Approved' },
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
          <span class="text-sm font-medium text-blue-200">Tasks and feedback</span>
        </div>
        <h1 class="text-4xl font-semibold text-white lg:text-5xl">Sharing task updates</h1>
        <p class="max-w-3xl text-lg text-blue-200">
          A learner sends updates on a task, and a facilitator answers them. Today every update lands on the cohort’s
          feed without asking, and sending work back looks like ordinary feedback. This prototype shows both sides of the
          exchange.
        </p>
        <div class="flex flex-wrap gap-2 pt-2">
          <UButton :to="href('Send an update')" color="neutral" size="lg" class="bg-white text-blue-900 no-underline hover:bg-blue-50" label="Start with the learner" trailing-icon="i-lucide-arrow-right" />
          <UButton :to="href('Review an update')" color="neutral" variant="outline" size="lg" class="bg-transparent text-white ring-blue-300 no-underline hover:bg-blue-700" label="Go to the facilitator" />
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
          <h2 id="flow" class="text-2xl font-semibold text-white">The flow, screen by screen</h2>
          <p class="max-w-3xl text-sm text-blue-200">
            Two people, two lanes. Every screen in the prototype has a lab button in its top left corner, in the colour of
            whose screen it is.
          </p>
        </div>

        <!-- The lanes' legend, which doubles as the column heads on wide screens. -->
        <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div v-for="r in (['learner', 'facilitator'] as const)" :key="r" class="flex items-start gap-3 rounded-xl p-4" :class="ROLE[r].chip">
            <span class="flex size-9 flex-none items-center justify-center rounded-full" :class="ROLE[r].button">
              <UIcon :name="ROLE[r].icon" class="size-5" aria-hidden="true" />
            </span>
            <div class="flex flex-col gap-0.5">
              <p class="font-semibold">{{ ROLE[r].label }}</p>
              <p class="text-sm">{{ ROLE[r].who }}</p>
            </div>
          </div>
        </div>

        <ol class="grid grid-cols-1 gap-3 md:grid-cols-2">
          <li
            v-for="(s, i) in STEPS"
            :key="s.title"
            class="flex flex-col gap-2 rounded-xl bg-white p-4 ring-2"
            :class="[ROLE[s.role].ring, s.role === 'learner' ? 'md:col-start-1' : 'md:col-start-2']"
          >
            <div class="flex flex-wrap items-center gap-2">
              <span class="flex size-6 flex-none items-center justify-center rounded-full text-xs font-semibold" :class="ROLE[s.role].button">{{ i + 1 }}</span>
              <span class="rounded-full px-2 py-0.5 text-xs font-semibold" :class="ROLE[s.role].chip">{{ ROLE[s.role].label }}</span>
            </div>
            <h3 class="font-semibold text-blue-900">{{ s.title }}</h3>
            <p class="text-sm text-blue-700">{{ s.body }}</p>
            <ul class="flex flex-col gap-1 pt-1">
              <li v-for="l in s.links" :key="l.en" class="flex flex-wrap items-baseline gap-x-2 text-sm">
                <span class="text-blue-900">{{ l.label }}</span>
                <PrototypeLink :to="state(l.en)" class="font-medium underline-offset-2 hover:underline" :class="ROLE[s.role].text">English</PrototypeLink>
                <PrototypeLink :to="state(l.es)" class="font-medium underline-offset-2 hover:underline" :class="ROLE[s.role].text">Spanish</PrototypeLink>
              </li>
            </ul>
          </li>
        </ol>
      </section>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        <UCard as="section" variant="outline" class="bg-white ring-blue-100" :ui="{ body: 'flex flex-col gap-3' }" aria-labelledby="statuses">
          <h2 id="statuses" class="text-lg font-semibold text-blue-900">One set of statuses, for both sides</h2>
          <dl class="flex flex-col gap-2 text-sm">
            <div v-for="st in STATUSES" :key="st.label" class="flex flex-col">
              <dt class="font-medium text-blue-900">{{ st.label }} <span lang="es" class="font-normal text-blue-700">· {{ st.es }}</span></dt>
              <dd class="text-blue-700">{{ st.who }}</dd>
            </div>
          </dl>
        </UCard>
        <UCard as="section" variant="outline" class="bg-white ring-blue-100" :ui="{ body: 'flex flex-col gap-3' }" aria-labelledby="feed">
          <h2 id="feed" class="text-lg font-semibold text-blue-900">On the cohort’s feed</h2>
          <p class="text-sm text-blue-700">
            A posted update shows on the feed as “Task update: {task}”. Its menu has Remove from the feed, which keeps the
            update in the task, where the facilitators still see it.
          </p>
          <ul class="flex flex-col gap-1">
            <li v-for="l in FEED" :key="l.en" class="flex flex-wrap items-baseline gap-x-2 text-sm">
              <span class="text-blue-900">{{ l.label }}</span>
              <PrototypeLink :to="state(l.en)" class="font-medium underline-offset-2 hover:underline" :class="ROLE.learner.text">English</PrototypeLink>
              <PrototypeLink :to="state(l.es)" class="font-medium underline-offset-2 hover:underline" :class="ROLE.learner.text">Spanish</PrototypeLink>
            </li>
          </ul>
        </UCard>
      </div>

      <UCard as="section" variant="outline" class="bg-white ring-blue-100" :ui="{ body: 'flex flex-col gap-3' }" aria-labelledby="open">
        <h2 id="open" class="text-lg font-semibold text-blue-900">Still open</h2>
        <ul class="list-disc space-y-1 ps-5 text-sm text-blue-700">
          <li v-for="q in OPEN" :key="q">{{ q }}</li>
        </ul>
      </UCard>

      <p class="flex items-start gap-2 text-sm text-blue-200">
        <UIcon name="i-lucide-info" class="mt-0.5 size-4 flex-none" aria-hidden="true" />
        <span>
          On each screen, the lab button in the top left corner says whose screen it is, what the app does today and
          what’s still open. The copy comes from the
          <ULink :to="DOC" target="_blank" class="font-medium text-white underline underline-offset-2">Copy and translations review</ULink>.
          Rivera 2027 and Core: Threadbare are sample places.
        </span>
      </p>
    </div>
  </div>
</template>
