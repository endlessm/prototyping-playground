<!-- @studio-id gq936b2atmc39cke -->
<!-- @studio-state 665t6mp6mpc1r3jp 1a Restricted school learner -->
<!-- @studio-state axyegwg5fwhpa28x 1b Partner club, closed cohort -->
<!-- @studio-state tz9xw7h07x1gy32k 1c Partner, open cohort, no consent yet -->
<!-- @studio-state 9g91qnzhkw33q0vt 2a Cold arrival, adult -->
<!-- @studio-state 03mwsc37yywnyek0 First win done, young learner -->
<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import UserAvatar from '~/components/Generic/UserAvatar.vue'
import Celebration from './_parts/Celebration.vue'
import Checklist from './_parts/Checklist.vue'
import ConductModal from './_parts/ConductModal.vue'
import ConsentModal from './_parts/ConsentModal.vue'
import GatedButton from './_parts/GatedButton.vue'
import IntroModal from './_parts/IntroModal.vue'
import Screen from './_parts/Screen.vue'
import TaskModal from './_parts/TaskModal.vue'
import { FLOW_LABEL, SESSIONS, programById } from './_parts/data'
import { useOnboarding, usePreset, type State } from './_parts/useOnboarding'

// The cohort page, where Flows 1 and 2 land after the wall: the checklist is primary here, beside the sessions and
// tasks it narrates, and the cohort feed where the intro and the first task appear. Home mirrors the same checklist.
// Consent never blocks anything on this page: the first win happens inside the container. What changes by account
// and cohort type is only where the boundary sits, said in the feed's note; the boundary itself (publishing outward)
// comes after the first win.
const props = defineProps<{ preset?: Partial<State> }>()
usePreset(props.preset)
const { s, gated, complete, tick } = useOnboarding()
const p = computed(() => programById(s.programId))
const restricted = computed(() => s.account === 'restricted')

const conduct = ref(false)
const intro = ref(false)
const task = ref(false)
const celebrate = ref(false)
const consent = ref(false)

function act(id: string) {
  if (id === 'conduct') conduct.value = true
  else if (id === 'intro') intro.value = true
  else if (id === 'task') task.value = true
  // Adding the session to the calendar stands in for joining it, which happens on Jan 12.
  else if (id === 'live') tick('live')
}
function posted(text: string, kind: 'intro' | 'task') {
  s.feed.unshift({ who: s.name, avatar: s.avatar, text, kind })
  tick(kind)
}
watch(complete, (v) => v && !s.celebrated && (celebrate.value = true))

const visibility = computed(() => {
  if (restricted.value) return { icon: 'i-lucide-lock', text: `Only ${s.cohortName} can see this feed. Nothing here leaves ${s.org ?? 'your school'}.` }
  if (s.flow === 'closed') return { icon: 'i-lucide-lock', text: 'This cohort is private: only its members see the feed.' }
  if (gated.value) return { icon: 'i-lucide-shield', text: 'This cohort is open, but your posts stay inside it until a parent says yes.' }
  return { icon: 'i-lucide-globe', text: 'Open cohort: the community can see this feed.' }
})
</script>

<script lang="ts">
import { frame } from './_parts/useOnboarding'

const BASE = { signedIn: true, done: ['account'], programId: 'core-threadbare' }
const RESTRICTED = { ...BASE, flow: 'restricted' as const, account: 'restricted' as const, consent: false, name: 'sun-otter-17', programId: 'explorers', cohortName: 'Ms. Cho’s class', org: 'Maple Ridge Middle School' }
const CLOSED = { ...BASE, flow: 'closed' as const, account: 'youth' as const, consent: false, name: 'BrightFox482', cohortName: 'Brightwater Saturday club', org: 'Brightwater Library' }
const OPEN_YOUTH = { ...BASE, flow: 'open' as const, account: 'youth' as const, consent: false, name: 'BrightFox482', cohortName: 'Brightwater open cohort', org: 'Brightwater Library' }
const ADULT = { ...BASE, flow: 'open' as const, cohortName: 'January cohort' }
const WON = { ...OPEN_YOUTH, done: ['account', 'conduct', 'intro', 'live', 'task'], celebrated: true }

export const system = frame()

export const states = [
  { title: '1a Restricted school learner', props: { preset: RESTRICTED }, system: frame(RESTRICTED) },
  { title: '1b Partner club, closed cohort', props: { preset: CLOSED }, system: frame(CLOSED) },
  { title: '1c Partner, open cohort, no consent yet', props: { preset: OPEN_YOUTH }, system: frame(OPEN_YOUTH) },
  { title: '2a Cold arrival, adult', props: { preset: ADULT }, system: frame(ADULT) },
  { title: 'First win done, young learner', props: { preset: WON }, system: frame(WON) },
]
</script>

<template>
  <Screen>
    <AppSimplePage>
      <template #hero>
        <UCard :ui="{ header: 'p-0 sm:p-0' }">
          <template #header>
            <img :src="p.art" alt="" class="h-36 w-full object-cover" :class="p.pixel ? '[image-rendering:pixelated]' : ''" />
          </template>
          <div class="flex flex-wrap items-end justify-between gap-4">
            <div class="flex flex-col gap-1">
              <span class="text-xs font-semibold text-muted uppercase">{{ s.org ?? 'Endless Access' }}</span>
              <h1 class="text-2xl text-highlighted md:text-4xl">{{ p.name }}</h1>
              <span class="text-base text-muted">{{ s.cohortName }} · {{ restricted ? 'Mondays in class' : 'Tue & Thu · 4pm' }}</span>
            </div>
            <UBadge color="neutral" variant="soft" :icon="s.flow === 'open' ? 'i-lucide-globe' : 'i-lucide-lock'" :label="s.flow === 'open' ? 'Open cohort' : 'Closed cohort'" />
          </div>
        </UCard>
      </template>

      <div class="flex flex-col gap-8">
        <div class="flex flex-col gap-8 lg:flex-row lg:items-start">
          <div class="flex min-w-0 flex-1 flex-col gap-8">
            <!-- After the first win: the boundary moment (M2b). Publishing outward is where consent rides the ramp. -->
            <UCard v-if="complete && s.celebrated && !restricted">
              <div class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div class="flex flex-col gap-1">
                  <span class="text-xs font-semibold text-muted uppercase">Next</span>
                  <h2 class="text-2xl text-highlighted">{{ s.portfolioPublished ? 'Your portfolio is live' : 'Show your first task to the world' }}</h2>
                  <p class="text-sm text-muted">{{ s.portfolioPublished ? 'Anyone on Endless Studio can now see your work.' : 'Publish it to your portfolio, outside the cohort.' }}</p>
                </div>
                <GatedButton v-if="!s.portfolioPublished" :gated="gated" label="Publish to my portfolio" icon="i-lucide-globe" size="md" class="flex-none" @click="gated ? (consent = true) : (s.portfolioPublished = true)" />
              </div>
            </UCard>

            <Checklist v-if="!complete || !s.celebrated" @act="act" />

            <section class="flex flex-col gap-3" aria-labelledby="topics">
              <h2 id="topics" class="text-xl text-highlighted">Sessions and tasks</h2>
              <UCard variant="bordered" :ui="{ body: 'p-0 sm:p-0' }">
                <ol class="divide-y divide-default">
                  <li v-for="x in SESSIONS" :key="x.n" class="flex items-center gap-4 px-4 py-3">
                    <span class="flex size-8 flex-none items-center justify-center rounded-full text-sm font-semibold" :class="x.n === 1 ? 'bg-inverted text-inverted' : 'bg-elevated text-muted'">{{ x.n }}</span>
                    <span class="flex min-w-0 flex-1 flex-col">
                      <span class="text-sm font-medium" :class="x.n === 1 ? 'text-highlighted' : 'text-muted'">{{ x.title }}</span>
                      <span class="text-xs text-muted">{{ x.tasks.join(' · ') }}</span>
                    </span>
                    <UButton v-if="x.n === 1 && !s.done.includes('task')" size="sm" label="Start task" @click="task = true" />
                    <UIcon v-else-if="x.n === 1" name="i-lucide-circle-check" class="size-5 text-primary" aria-label="Done" />
                    <UIcon v-else name="i-lucide-lock" class="size-4 text-dimmed" aria-label="Locked" />
                  </li>
                </ol>
              </UCard>
            </section>
          </div>

          <aside class="flex w-full flex-none flex-col gap-3 lg:w-80" aria-labelledby="cohort-feed">
            <h2 id="cohort-feed" class="text-lg text-highlighted">Cohort feed</h2>
            <UAlert color="neutral" variant="subtle" :icon="visibility.icon" :description="visibility.text" />
            <UCard v-for="(f, i) in s.feed" :key="i" variant="bordered" :class="f.who === s.name ? 'border-secondary' : ''" :ui="{ body: 'p-4 sm:p-4' }">
              <article class="flex flex-col gap-2">
                <header class="flex items-center gap-2">
                  <UserAvatar :src="f.avatar" :alt="f.who" size="xs" />
                  <span class="text-sm font-semibold text-highlighted">{{ f.who }}</span>
                  <UBadge color="neutral" variant="soft" size="sm" :label="f.kind === 'intro' ? 'Said hi' : 'First task'" class="ms-auto" />
                </header>
                <p class="text-sm text-default">{{ f.text }}</p>
                <footer class="flex items-center gap-3 text-xs text-muted">
                  <span class="flex items-center gap-1"><UIcon name="i-lucide-heart" class="size-3.5" />{{ f.who === s.name ? 2 : 4 }}</span>
                  <span>Reply</span>
                </footer>
              </article>
            </UCard>
          </aside>
        </div>

        <p class="text-xs text-muted">{{ s.flow ? FLOW_LABEL[s.flow] : '' }}</p>
      </div>

      <ConductModal v-model:open="conduct" @agree="tick('conduct')" />
      <IntroModal v-model:open="intro" @posted="(t) => posted(t, 'intro')" @skipped="tick('intro')" />
      <TaskModal v-model:open="task" :restricted="restricted" @submit="(t) => posted(t, 'task')" />
      <Celebration v-model:open="celebrate" />
      <ConsentModal v-model:open="consent" reason="Publish your portfolio" unlocks="Your portfolio is seen outside your cohort." @granted="(s.consent = true), (s.portfolioPublished = true)" />
    </AppSimplePage>
  </Screen>
</template>
