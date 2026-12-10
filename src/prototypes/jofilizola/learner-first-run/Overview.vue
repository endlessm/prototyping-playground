<!-- @studio-id 58fh2v26whk4338p -->
<script setup lang="ts">
import { PrototypeLink } from '#studio/prototype'
import { DOC, NOTES, SIDE, type ViewKey } from './_parts/notes'

// The prototype's front page, in the blueprint style of Joining as a Leader's and Sharing Task Updates' overviews:
// what goes wrong today in a new learner's first run, what the prototype proposes, and the four steps, each with
// today's copy against the proposal, in the colours the screens' lab button uses. From the doc "Copy and translations
// review", English review tab, "Learners: flow problems" and "Learners: proposed first run". A page about the
// prototype, not a screen of the app, so it has no app frame. Contrast, all above WCAG AA: white and blue-200 on
// blue-800, blue-900 and blue-700 on white and on blue-50, slate-800 on slate-100 and teal-800 on teal-100.
const state = (id: string) => `/prototypes/y07pf0ptabaf9y55/artifacts/${id}`

const problems = [
  'The interests pop-up opens with no introduction, on whatever page the learner lands on, before they’ve seen the dashboard.',
  'Its last button says Next but saves and closes, and a failed save says nothing.',
  'Teens get no explanation of their limits in the Workshop. The first time they meet one is a locked button.',
  'The dashboard’s welcome card names no action: “This is just the start of a trip…”.',
  'The profile card’s Edit Profile opens the profile page, not the editor, so a new learner gets no prompt to set it up.',
]
const fixes = [
  'A welcome step first, in the same pop-up, that says what the Workshop is for.',
  'The questions in sentence case, and Save interests on the last one.',
  'For teens, a last step that says what’s limited for now and that a trusted adult can allow it.',
  'The welcome card says to join a program, with Explore programs and Enter a code.',
  'The profile card says Set up your profile and opens the editor.',
  'Today’s screens, layout and order stay. The Proposed pop-up and cards are built from Nuxt UI.',
]

type Link = { label: string; id: string }
const STEPS: { view: ViewKey; today: Link[]; proposed: Link[] }[] = [
  {
    view: 'welcome',
    today: [{ label: 'Today', id: '648bxa15zt9wv1cj' }],
    proposed: [
      { label: 'Adult', id: '03p7z1rc8ga3dbp1' },
      { label: 'Teen', id: 'b38artykgtc7sxh3' },
      { label: 'Adult · Spanish', id: 'magtrt9myqz21nph' },
      { label: 'Teen · Spanish', id: '9632qa3004q19zsc' },
    ],
  },
  {
    view: 'interests',
    today: [
      { label: 'Learn', id: '8ttg3n6bfz98tewm' },
      { label: 'Games', id: '6474rybxv21mqq1z' },
    ],
    proposed: [
      { label: 'Learn', id: 'dmxwpm1kaj61tden' },
      { label: 'Games', id: 'aph023t3qmsz2yz1' },
      { label: 'Learn · Spanish', id: 'cctsw0tswfdgzkrf' },
      { label: 'Games · Spanish', id: 'xd4armqj4sy61dx1' },
    ],
  },
  {
    view: 'teens',
    today: [{ label: 'Teen', id: 'edge342r8gsv1yn9' }],
    proposed: [
      { label: 'Teen', id: 'nm971zfs8kq5b5e3' },
      { label: 'Teen · Spanish', id: 'cqye4n26fvzwdh28' },
    ],
  },
  {
    view: 'dashboard',
    today: [{ label: 'Today', id: 'rdznkqgb1yjqybpb' }],
    proposed: [
      { label: 'English', id: 'bqjjtq0n4kne1q5r' },
      { label: 'Spanish', id: 'zpktgn864rm9mav9' },
    ],
  },
]

const open = [
  'The doc’s open question recommends “a parent or other trusted adult” on first mention; the teen step keeps the first-run row’s “a trusted adult”.',
  'Go to your profile, once the profile is set up: the strings table proposes it, but not when the card switches.',
  'The interests save error is in the strings table, not shown here. Interest names are sample: the real lists come from the server.',
  'The hero carousel and the sidebar keep today’s title case: they aren’t part of this proposal.',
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
          <UBadge color="neutral" variant="solid" label="Proposed" class="bg-blue-300 text-blue-900" />
          <span class="text-sm font-medium text-blue-200">Learner onboarding</span>
        </div>
        <h1 class="text-4xl font-semibold text-white lg:text-5xl">Learner first run</h1>
        <p class="max-w-3xl text-lg text-blue-200">
          What a new learner sees the first time they open the Workshop: the interests pop-up, then the dashboard. Today
          it asks questions before saying where the learner is, and the dashboard doesn’t say what to do next. This
          prototype keeps today’s screens and changes as little as it can.
        </p>
        <div class="flex flex-wrap gap-2 pt-2">
          <UButton :to="state('03p7z1rc8ga3dbp1')" color="neutral" size="lg" class="bg-white text-blue-900 no-underline hover:bg-blue-50" label="Start the proposed first run" trailing-icon="i-lucide-arrow-right" />
          <UButton :to="state('b38artykgtc7sxh3')" color="neutral" variant="outline" size="lg" class="bg-transparent text-white ring-blue-300 no-underline hover:bg-blue-700" label="Start it as a teen" />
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

      <section class="flex flex-col gap-4" aria-labelledby="steps">
        <div class="flex flex-col gap-2">
          <h2 id="steps" class="text-2xl font-semibold text-white">The first run, step by step</h2>
          <p class="max-w-3xl text-sm text-blue-200">
            Each step is a view with a Today state and Proposed states. From any state, the screen can be walked to the
            end: Next, Save interests, Continue for a teen, then the dashboard.
          </p>
        </div>

        <!-- The legend, in the lab button's colours. -->
        <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div v-for="k in (['Today', 'Proposed'] as const)" :key="k" class="flex items-start gap-3 rounded-xl p-4" :class="SIDE[k].chip">
            <span class="flex size-9 flex-none items-center justify-center rounded-full" :class="SIDE[k].button">
              <UIcon :name="SIDE[k].icon" class="size-5" aria-hidden="true" />
            </span>
            <div class="flex flex-col gap-0.5">
              <p class="font-semibold">{{ SIDE[k].label }}</p>
              <p class="text-sm">{{ SIDE[k].who }}</p>
            </div>
          </div>
        </div>

        <ol class="flex flex-col gap-3">
          <li v-for="s in STEPS" :key="s.view" class="flex flex-col gap-4 rounded-xl bg-white p-4 ring-1 ring-blue-100 md:p-5">
            <div class="flex flex-col gap-1">
              <h3 class="font-semibold text-blue-900">{{ NOTES[s.view].step }}</h3>
              <p class="text-sm text-blue-700">{{ NOTES[s.view].problem }}</p>
            </div>
            <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div
                v-for="k in (['Today', 'Proposed'] as const)"
                :key="k"
                class="flex flex-col gap-2 rounded-lg p-3"
                :class="SIDE[k].chip"
              >
                <p class="text-xs font-semibold uppercase">{{ SIDE[k].label }}</p>
                <p class="text-sm">{{ k === 'Today' ? NOTES[s.view].today : NOTES[s.view].proposed }}</p>
                <ul class="flex flex-wrap gap-x-3 gap-y-1 pt-1">
                  <li v-for="l in (k === 'Today' ? s.today : s.proposed)" :key="l.id">
                    <PrototypeLink :to="state(l.id)" class="text-sm font-medium underline underline-offset-2">{{ l.label }}</PrototypeLink>
                  </li>
                </ul>
              </div>
            </div>
          </li>
        </ol>
      </section>

      <UCard as="section" variant="outline" class="bg-white ring-blue-100" :ui="{ body: 'flex flex-col gap-3' }" aria-labelledby="open">
        <h2 id="open" class="text-lg font-semibold text-blue-900">Still open</h2>
        <ul class="list-disc space-y-1 ps-5 text-sm text-blue-700">
          <li v-for="q in open" :key="q">{{ q }}</li>
        </ul>
      </UCard>

      <p class="flex items-start gap-2 text-sm text-blue-200">
        <UIcon name="i-lucide-info" class="mt-0.5 size-4 flex-none" aria-hidden="true" />
        <span>
          On each screen, the lab button in the top right corner says whether it’s Today or Proposed, what the step’s
          problem is and what’s still open. The copy comes from the
          <ULink :to="DOC" target="_blank" class="font-medium text-white underline underline-offset-2">Copy and translations review</ULink>.
          BraveBadger426 and QuietOtter518 are sample learners.
        </span>
      </p>
    </div>
  </div>
</template>
