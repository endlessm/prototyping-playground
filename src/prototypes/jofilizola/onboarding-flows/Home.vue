<!-- @studio-id ak9wbhce95ez05t9 -->
<!-- @studio-state 8ac0f1mx7s5b70db Guest -->
<!-- @studio-state 5bpxa4bfrs07btkm Direct sign up -->
<!-- @studio-state tjxerav75ztzqzg7 Checklist in progress -->
<!-- @studio-state eht7mq8pd4k9c878 In a program -->
<!-- @studio-state jwa8kn56jz1677b6 After a program -->
<!-- @studio-state jezcznn899q56w7k Recommendation -->
<script setup lang="ts">
import { usePrototypeArtifactHref } from '#studio/prototype'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import Feed from './_parts/Feed.vue'
import Rail from './_parts/Rail.vue'
import Screen from './_parts/Screen.vue'
import WhatsNext from './_parts/WhatsNext.vue'
import coreThreadbare from './_parts/art/core-threadbare.jpg'
import { useOnboarding, usePreset, type State } from './_parts/useOnboarding'

// Home, after the Figma Login frames (section 3036:4024): Guest, Direct sign up, Authenticated (checklist) and
// Activated (inside an ongoing cohort), plus the After-program vacuum and its recommendation. Only the What's Next slot
// changes between them; the feed and the rail stay. The page is the app's AppSimplePage inside its own frame.
const props = defineProps<{ preset?: Partial<State> }>()
usePreset(props.preset)
const href = usePrototypeArtifactHref()
const { s } = useOnboarding()
</script>

<script lang="ts">
import { frame } from './_parts/useOnboarding'

const COHORT = { signedIn: true, flow: 'open' as const, programId: 'core-threadbare', cohortName: 'January cohort' }
const ALL = ['account', 'conduct', 'intro', 'live', 'task']
const GUEST = {}
const DIRECT = { signedIn: true }
const CHECKLIST = { ...COHORT, done: ['account', 'conduct'] }
const ACTIVE = { ...COHORT, done: ALL, celebrated: true, avatar: null }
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
      <!-- The Game banner, for guests only. Play never hits a wall, so the banner's one action is Play. -->
      <template v-if="!s.signedIn" #hero>
        <section class="relative flex min-h-64 flex-col justify-end overflow-hidden rounded-2xl bg-inverted p-6 md:p-8">
          <img :src="coreThreadbare" alt="" class="absolute inset-0 size-full object-cover object-bottom opacity-40 [image-rendering:pixelated]" />
          <div class="relative flex max-w-md flex-col gap-3">
            <UBadge color="secondary" variant="solid" label="Play now · no account needed" class="self-start" />
            <h1 class="text-3xl leading-tight text-inverted md:text-4xl">Annoy the sheep. Then make your own quest.</h1>
            <p class="text-base text-inverted">Threadbare is an open-source adventure made by learners like you. Play it right here in your browser.</p>
            <div class="flex flex-wrap gap-2 pt-1">
              <UButton :to="href('Game')" size="lg" icon="i-lucide-play" label="Play Threadbare" class="no-underline" @click="(s.gameId = 'threadbare'), (s.gameTab = 'comments')" />
              <UButton :to="href('Games')" size="lg" color="neutral" variant="outline" :label="$t('explore_games')" class="no-underline" />
            </div>
          </div>
        </section>
      </template>

      <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div class="flex min-w-0 flex-col gap-8 lg:col-span-8">
          <WhatsNext />
          <Feed />
        </div>
        <aside class="lg:col-span-4" aria-label="Events and bounties"><Rail /></aside>
      </div>
    </AppSimplePage>
  </Screen>
</template>
