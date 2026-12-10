<!-- @studio-id sqwbp5mdvhfr7d6w -->
<script setup lang="ts">
import { PrototypeLink, usePrototypeArtifactHref } from '#studio/prototype'
import { RESULT, ROLE_NAME, type RoleKey } from './_parts/copy'
import { TODAY } from './_parts/notes'

// The prototype's front page: what goes wrong today when a leader joins with a code, and what the prototype proposes,
// from the "Leaders land on learner screens" finding in the doc "Copy and translations review" (English review tab,
// 9 December 2026). A page about the prototype, not a screen of the app, so it has no app frame. Its blueprint style
// follows Program Discovery's overview: the system's fonts and components in white and shades of the app's Learn blue.
// Contrast, all above WCAG AA: white and blue-200 on blue-800, blue-900 and blue-700 on white and on blue-50.
const href = usePrototypeArtifactHref()
const DOC = 'https://claude.ai/artifact/NkQtxRB4y7qY7JW1YA4gDY'
const state = (id: string) => `/prototypes/85z91cqbnztfp8bf/artifacts/${id}`

const problems = [
  'Facilitators, game leaders and game mentors get the learner card: Joined, the program’s learner description, Explore more programs and Start learning.',
  'Program managers and program admins get the same learner card, with a Manage cohorts button inside it.',
  'An institution code gives an empty card. Its Start learning opens a page that doesn’t exist.',
  'No leader role gets onboarding, and the dashboard never lists what a leader manages.',
]

const fixes = [
  'A card for each role after a code. Its title names the role and the place, the kind of place sits under it, and one button goes to that place.',
  'Leaders never see Explore more programs or the learner description. Learners keep Start learning.',
  'Close the card and the dashboard behind it lists What you manage: each place the person leads, with their role there.',
]

// State IDs: the card after a code in English and Spanish, and today's card where the Today view has it.
const ROLES: { role: RoleKey; en: string; es: string; today?: string }[] = [
  { role: 'facilitator', en: 'btby59c33yvs5v5y', es: '0jwpsyk1ktbaj6f4', today: 'b8vmmxf8907g2g2v' },
  { role: 'programManager', en: 'kkst0edkjfr1d858', es: 'y10xsng4879tnxz4', today: 'qnxrswqwv86ah28w' },
  { role: 'programAdmin', en: 't4mj2h28n9rnwt0f', es: 'k5na9dd1fnbw54xm' },
  { role: 'institutionAdmin', en: '9h5fbpctnh8rqpw7', es: 'tr6s6x8f7j75z9dq', today: 'g99xgvsz8prgmtb0' },
  { role: 'gameLeader', en: 'tdx3kq6zmhjqvp8e', es: '138q0xcbgasqmjg0' },
  { role: 'gameMentor', en: 'a2q59fwv4p7q0w4z', es: 'qhhsq3xctzqgbn7r', today: 'ktx0gdckf7mg6dpw' },
  { role: 'learner', en: '9g4xvv7gbvqpghge', es: 'b54kmzas5em8v84h' },
  { role: 'member', en: 'd3neztjjs6j72sy6', es: '3dv46mrh6bwf29b3' },
  { role: 'gameMember', en: 'h515zxnt60p7k3ax', es: 'b6abxjhzkpy425ey' },
]

const open = [
  'Spanish for program manager: today Gestor, which is masculine. Drafted here as Responsable de programa.',
  'Spanish for game mentor: Mentor/a breaks the no-slash rule, so sentences say Haces mentoría en… and the label keeps Mentor de juego.',
  'The doc has no body text for the game leader and game mentor cards yet.',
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
          <span class="text-sm font-medium text-blue-200">Joining with an access code</span>
        </div>
        <h1 class="text-4xl font-semibold text-white lg:text-5xl">Joining as a leader</h1>
        <p class="max-w-3xl text-lg text-blue-200">
          Leaders join the Workshop with an access code, like learners. After the code, the Workshop treats them as
          learners: it shows them the learner card, sends them to the learner page and never says what they now manage.
        </p>
        <div class="flex flex-wrap gap-2 pt-2">
          <UButton :to="href('After a code')" color="neutral" size="lg" class="bg-white text-blue-900 no-underline hover:bg-blue-50" label="See the proposed cards" trailing-icon="i-lucide-arrow-right" />
          <UButton :to="href('Today')" color="neutral" variant="outline" size="lg" class="bg-transparent text-white ring-blue-300 no-underline hover:bg-blue-700" label="See today’s card" />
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

      <section class="flex flex-col gap-4" aria-labelledby="roles">
        <div class="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="roles" class="text-2xl font-semibold text-white">Role by role</h2>
          <span class="text-sm text-blue-200">6 leader roles · 3 others for comparison</span>
        </div>
        <UCard variant="outline" class="overflow-x-auto bg-white ring-blue-100" :ui="{ body: 'p-0 sm:p-0' }">
          <table class="w-full min-w-[48rem] text-left text-sm">
            <thead class="bg-blue-50">
              <tr>
                <th scope="col" class="p-4 font-medium text-blue-700">Role</th>
                <th scope="col" class="p-4 font-medium text-blue-700">Today</th>
                <th scope="col" class="p-4 font-medium text-blue-700">Proposed card</th>
                <th scope="col" class="p-4 font-medium text-blue-700"><span class="sr-only">Open in the prototype</span></th>
              </tr>
            </thead>
            <tbody class="divide-y divide-blue-100">
              <tr v-for="r in ROLES" :key="r.role" class="align-top">
                <th scope="row" class="p-4 font-semibold text-blue-900">{{ ROLE_NAME[r.role].en }}</th>
                <td class="max-w-xs p-4 text-blue-700">{{ TODAY[r.role] }}</td>
                <td class="p-4">
                  <p class="font-medium text-blue-900">{{ RESULT[r.role].en.title }}</p>
                  <p class="text-blue-700">Button: {{ RESULT[r.role].en.primary }}</p>
                  <p lang="es" class="mt-2 font-medium text-blue-900">{{ RESULT[r.role].es.title }}</p>
                  <p lang="es" class="text-blue-700">Botón: {{ RESULT[r.role].es.primary }}</p>
                </td>
                <td class="p-4">
                  <div class="flex flex-col items-start gap-1">
                    <PrototypeLink :to="state(r.en)" class="font-medium whitespace-nowrap text-blue-700 underline-offset-2 hover:underline">English</PrototypeLink>
                    <PrototypeLink :to="state(r.es)" class="font-medium whitespace-nowrap text-blue-700 underline-offset-2 hover:underline">Spanish</PrototypeLink>
                    <PrototypeLink v-if="r.today" :to="state(r.today)" class="font-medium whitespace-nowrap text-blue-700 underline-offset-2 hover:underline">Today</PrototypeLink>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </UCard>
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
          On each screen, the flask button at the bottom right says what the app does today and what’s still open for that
          role. The copy comes from the
          <ULink :to="DOC" target="_blank" class="font-medium text-white underline underline-offset-2">Copy and translations review</ULink>.
          Rivera 2027, Colegio Rivera and Lantern Keeper are sample places.
        </span>
      </p>
    </div>
  </div>
</template>
