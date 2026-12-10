<!-- @studio-id bb7rs8mcmj27qv64 -->
<script setup lang="ts">
import { PrototypeLink, usePrototypeArtifactHref } from '#studio/prototype'
import { DOC, OPEN, ROLE, type Role } from './_parts/notes'

// The prototype's front page, in the blueprint style of Sharing Task Updates' overview: what goes wrong today, what
// the prototype proposes, and the whole flow in two lanes, one for the learner and one for the facilitator. A page
// about the prototype, not a screen of the app, so it has no app frame. Contrast, all above WCAG AA: white and
// blue-200 on blue-800, blue-900 and blue-700 on white, violet-800 on violet-100 and teal-800 on teal-100.
const href = usePrototypeArtifactHref()
const state = (id: string) => `/prototypes/x2agwd8aqqfte7rs/artifacts/${id}`

const problems = [
  'The facilitator’s button for sending work back is labelled Feedback, the same as for any other feedback.',
  'On a submission it puts the task back in progress and removes the XP the learner got on submit. Nothing says so.',
  'The learner sees a Feedback chip and a New feedback notice. The notification and the email say “New feedback” too, so nobody learns the work went back.',
  'Learners can only submit the task or ask for help. There’s no way to share work in progress and get feedback on it.',
]
const fixes = [
  'On a submission, two outcomes: Send back and Approve. Sending back needs feedback and confirms with “Sent back with your feedback.”',
  'Everywhere else, including work in progress and help requests, Send feedback, which never changes the status.',
  'A new status, Sent back, the same for learners and facilitators, with a banner on the learner’s task that says what to do next.',
  'A notification of its own, “{name} sent back your task”, and an email that says what to do next.',
  'Share progress on the update form, as in Sharing Task Updates, so learners can get feedback before they submit.',
]

type Step = { role: Role; title: string; body: string; links: { label: string; en: string; es: string }[] }
const STEPS: Step[] = [
  {
    role: 'facilitator',
    title: 'Answers work in progress',
    body: 'Lucía shared progress. There’s nothing to approve or send back, so the only button is Send feedback. The status stays In progress. Help requests work the same way.',
    links: [
      { label: 'Review a submission · Work in progress', en: 'h4zh24f3z55ww3b3', es: 'tvexjftz8082rbpx' },
      { label: 'Review a submission · Help request', en: 'd7a733hwdgecgcx1', es: 'g495j6tqy4c704ry' },
    ],
  },
  {
    role: 'learner',
    title: 'Gets the feedback',
    body: 'A notification, “Rosa Méndez gave feedback on your task”, then New feedback on the task. The feedback sits on the update it answers.',
    links: [
      { label: 'Notification · Feedback only', en: '3n48azvq187amn2g', es: '7cqay7x6an7h2pb2' },
      { label: 'Your task · Work in progress', en: 'f611gfr3ar72h5d0', es: 'kvdbsc2x3ahr9nj1' },
      { label: 'Your task · New feedback', en: 't6f6c10ywwazay73', es: 'xr9bx3zvcwen03tb' },
    ],
  },
  {
    role: 'learner',
    title: 'Submits for completion',
    body: 'Add an update, then Submit for completion. The status becomes Submitted for completion and the learner gets the XP (an open question).',
    links: [{ label: 'Your task · Work in progress', en: 'f611gfr3ar72h5d0', es: 'kvdbsc2x3ahr9nj1' }],
  },
  {
    role: 'facilitator',
    title: 'Approves or sends back',
    body: 'A submission gets Send back or Approve. Send back needs feedback: try it with the field empty.',
    links: [{ label: 'Review a submission · Submission', en: 'ert0x0jeccx9j4fn', es: 'qf491vtkb3s4f9n7' }],
  },
  {
    role: 'learner',
    title: 'Sees it was sent back',
    body: 'A notification of its own, then a Sent back banner that says who sent it back, what to do and what happened to the XP, with Submit again.',
    links: [
      { label: 'Notification · Sent back', en: 'dv9qj897y1269g67', es: 'dbvgx46dapn75ga5' },
      { label: 'Your task · Sent back', en: '22mpnew293e9x368', es: 'ndksje2kf9swk9ma' },
    ],
  },
  {
    role: 'facilitator',
    title: 'Waits for the new submission',
    body: 'The status is Sent back. The facilitator can still send feedback while the learner works.',
    links: [{ label: 'Review a submission · After sending back', en: '9qwbmffdm3y36ane', es: 'hk1xmvca8wdxhj5v' }],
  },
]
const TODAY_LINKS = [
  { label: 'Review a submission · Today', en: 'jj5m4jhxy62r5602', es: 'mztj8a3xqsz977az' },
  { label: 'Your task · Today', en: 'rtfmaxj4vvjdgm8g', es: '1w6fmertwp395b37' },
  { label: 'Notification · Today', en: '2a0y263zzwn4kvpn', es: 'srxmzk28qsebhfxh' },
]
const STATUSES = [
  { label: 'In progress', es: 'En progreso', who: 'While the learner works and shares progress' },
  { label: 'Help requested', es: 'Ayuda pedida', who: 'The learner asked for help' },
  { label: 'Submitted for completion', es: 'Enviada como completada', who: 'Waiting for the facilitator' },
  { label: 'Sent back', es: 'Devuelta (draft)', who: 'Waiting for the learner to submit again' },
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
        <h1 class="text-4xl font-semibold text-white lg:text-5xl">Sending work back</h1>
        <p class="max-w-3xl text-lg text-blue-200">
          A facilitator answers a learner’s task updates. Today sending a submission back looks like ordinary feedback, to
          both of them. This prototype names each answer for what it does, from feedback on work in progress to sending a
          submission back.
        </p>
        <div class="flex flex-wrap gap-2 pt-2">
          <UButton :to="href('Review a submission')" color="neutral" size="lg" class="bg-white text-blue-900 no-underline hover:bg-blue-50" label="Start with the facilitator" trailing-icon="i-lucide-arrow-right" />
          <UButton :to="href('Your task')" color="neutral" variant="outline" size="lg" class="bg-transparent text-white ring-blue-300 no-underline hover:bg-blue-700" label="Go to the learner" />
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
          <p class="max-w-3xl text-sm text-blue-200">Two people, two lanes. Each step links to its screen in English and in Spanish.</p>
        </div>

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
          <p class="text-sm text-blue-700">Feedback that doesn’t change the status shows as New feedback (Nuevo feedback).</p>
        </UCard>
        <UCard as="section" variant="outline" class="bg-white ring-blue-100" :ui="{ body: 'flex flex-col gap-3' }" aria-labelledby="today">
          <h2 id="today" class="text-lg font-semibold text-blue-900">Today, for comparison</h2>
          <p class="text-sm text-blue-700">
            Prod’s Feedback and Approve on the same submission, the learner’s Feedback chip, and the notification and email
            every piece of feedback sends today.
          </p>
          <ul class="flex flex-col gap-1">
            <li v-for="l in TODAY_LINKS" :key="l.en" class="flex flex-wrap items-baseline gap-x-2 text-sm">
              <span class="text-blue-900">{{ l.label }}</span>
              <PrototypeLink :to="state(l.en)" class="font-medium text-blue-700 underline-offset-2 hover:underline">English</PrototypeLink>
              <PrototypeLink :to="state(l.es)" class="font-medium text-blue-700 underline-offset-2 hover:underline">Spanish</PrototypeLink>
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
          On each screen, the flask button at the bottom says what the state shows, what the app does today and what’s
          still open. The copy comes from the
          <ULink :to="DOC" target="_blank" class="font-medium text-white underline underline-offset-2">Copy and translations review</ULink>.
          Rivera 2027 and Core: Threadbare are sample places.
        </span>
      </p>
    </div>
  </div>
</template>
