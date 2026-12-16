<!-- @studio-id ak9wbhce95ez05t9 -->
<!-- @studio-state 8ac0f1mx7s5b70db Guest -->
<!-- @studio-state 5bpxa4bfrs07btkm Direct sign up -->
<!-- @studio-state tjxerav75ztzqzg7 Checklist in progress -->
<!-- @studio-state eht7mq8pd4k9c878 In a program -->
<!-- @studio-state jwa8kn56jz1677b6 After a program -->
<!-- @studio-state jezcznn899q56w7k Recommendation -->
<script setup lang="ts">
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import Feed from './_parts/Feed.vue'
import Hero from './_parts/Hero.vue'
import Rail from './_parts/Rail.vue'
import Screen from './_parts/Screen.vue'
import ForYou from './_parts/ForYou.vue'
import WhatsNext from './_parts/WhatsNext.vue'
import { useOnboarding, usePreset, type State } from './_parts/useOnboarding'

// Home, rebuilt from Joana's notes (15 Dec 2026) on the Figma Login frames' states (section 3036:4024). Less stuff,
// one clear first step for who you are: the hero's "I want to" switcher sets who (play, learn, teach, make) and its
// one first step; one section under it follows the same choice (ForYou); then New & noteworthy with a short column
// beside it. "What brings you here?" and Start something now are gone (they repeated the switcher). Signed in, What's next takes the intent cards' place. One type scale throughout: section titles
// text-lg, card titles text-base, body text-sm muted, meta text-xs. Cards are plain UCards at their own padding.
const props = defineProps<{ preset?: Partial<State> }>()
usePreset(props.preset)
const { s } = useOnboarding()
</script>

<script lang="ts">
import { frame } from './_parts/useOnboarding'

const COHORT = { signedIn: true, flow: 'open' as const, programId: 'core-threadbare', cohortName: 'January cohort' }
const ALL = ['account', 'conduct', 'intro', 'live', 'task']
const GUEST = {}
const DIRECT = { signedIn: true }
const CHECKLIST = { ...COHORT, done: ['account', 'conduct'] }
const ACTIVE = { ...COHORT, done: ALL, celebrated: true, avatar: null, taskStatus: 'approved' as const }
const AFTER = { ...COHORT, done: ALL, celebrated: true, phase: 'complete' as const }
const REC = { ...COHORT, done: ALL, celebrated: true, phase: 'complete' as const, experience: 'no' as const }

export const system = frame()

export const states = [
  { title: 'Guest', props: { preset: GUEST }, system: frame(GUEST) },
  { title: 'Direct sign up', props: { preset: DIRECT }, system: frame(DIRECT) },
  { title: 'Checklist in progress', props: { preset: CHECKLIST }, system: frame(CHECKLIST) },
  { title: 'In a program', props: { preset: ACTIVE }, system: frame(ACTIVE) },
  { title: 'After a program', props: { preset: AFTER }, system: frame(AFTER) },
  { title: 'Recommendation', props: { preset: REC }, system: frame(REC) },
]
</script>

<template>
  <Screen>
    <AppSimplePage>
      <!-- The generic hero, full width, flush under the top bar. -->
      <template v-if="!s.signedIn" #header>
        <Hero />
      </template>

      <div class="flex flex-col gap-10 pb-8">
        <ForYou v-if="!s.signedIn" />
        <div v-else class="max-w-4xl"><WhatsNext /></div>

        <!-- The community, with the column of things to join beside it. -->
        <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div class="flex min-w-0 flex-col gap-6 lg:col-span-8"><Feed /></div>
          <aside class="flex flex-col gap-6 lg:col-span-4" aria-label="Events, bounties, teams and tools"><Rail /></aside>
        </div>
      </div>
    </AppSimplePage>
  </Screen>
</template>
