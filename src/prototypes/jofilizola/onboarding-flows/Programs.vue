<!-- @studio-id qp4022txqq263x6g -->
<!-- @studio-state 2d476vvdfyh9qnt1 From the learner card -->
<!-- @studio-state j1qeg83haz8kw6ep From the educator card -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import { PrototypeLink, usePrototypeNavigate } from '#studio/prototype'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import CodeModal from './_parts/CodeModal.vue'
import Screen from './_parts/Screen.vue'
import CatalogCard from './_parts/finder/CatalogCard.vue'
import QuickFilters from './_parts/finder/QuickFilters.vue'
import Tb from './_parts/finder/Tb.vue'
import { cataloguePrograms, programArt, programs, type Program } from './_parts/finder/programs'
import { useQuickFilters } from './_parts/finder/useQuickFilters'
import { useOnboarding, usePreset, type State } from './_parts/useOnboarding'

// Programs: the finder from Program Discovery (platform guides), option D, the guest editorial page built from the
// Figma redesign "Programs — Guest" (65:5785): a path of four programs, then the whole catalogue with the quick
// filters (from the program guides). It's "Programs", not "My Programs" (Joana, 15 Dec 2026). Every card opens that
// program's page, where people join or sign up; a program you join with a code (Explorers) opens the code dialog.
// Arriving from the educator card, the training comes first.
const props = defineProps<{ preset?: Partial<State> }>()
usePreset(props.preset)
const navigate = usePrototypeNavigate()
const { s } = useOnboarding()
const codeOpen = ref(false)
const educator = computed(() => s.intent === 'teach')

const byId = (id: string) => programs.find((p) => p.id === id)!
const f = useQuickFilters(cataloguePrograms)
const shown = computed(() => {
  const list = f.visible.value
  return educator.value ? [...list.filter((p) => p.kind === 'training'), ...list.filter((p) => p.kind !== 'training')] : list
})
const steps = [
  { n: '01', id: 'explore-threadbare', ask: 'New to game making?', meta: '13 independent sessions' },
  { n: '02', id: 'explore-godot', ask: 'Ready for a real engine?', meta: '10 sessions · Project' },
  { n: '03', id: 'core-threadbare', ask: 'Want to build with a team?', meta: '18 sessions · Intermediate' },
  { n: '04', id: 'more-threadbare', ask: 'Already built a StoryQuest?', meta: 'Game backlog · Advanced' },
].map((x) => ({ ...x, program: byId(x.id), art: programArt(byId(x.id)) }))

const CODE_ONLY = ['explorers-mastery-track']
function open(p: Program | { id: string }) {
  if (CODE_ONLY.includes(p.id)) {
    codeOpen.value = true
    return
  }
  s.programId = p.id
}
const training = byId('endless-access-facilitators')
</script>

<script lang="ts">
import { frame } from './_parts/useOnboarding'

const LEARNER = { intent: 'learn' as const }
const EDUCATOR = { intent: 'teach' as const }

export const system = frame()

export const states = [
  { title: 'From the learner card', props: { preset: LEARNER }, system: frame(LEARNER) },
  { title: 'From the educator card', props: { preset: EDUCATOR }, system: frame(EDUCATOR) },
]
</script>

<template>
  <Screen>
    <AppSimplePage>
      <div class="flex flex-col gap-12 pb-8">
        <section class="flex flex-col items-start gap-4" aria-labelledby="p-hero">
          <h1 id="p-hero" class="max-w-4xl text-3xl md:text-4xl text-highlighted">
            <template v-if="educator">Bring game making <br class="hidden md:block" />to your learners.</template>
            <template v-else>Go from playing games <br class="hidden md:block" />to making them.</template>
          </h1>
          <p class="max-w-2xl text-base text-muted">
            <template v-if="educator">Start with the training: a playbook for every session, lesson plans, and other educators running the same programs.</template>
            <template v-else>Free programs in Godot and Endstar, with a team and an open-source world to build in. In English and Spanish, with ASU microcredentials.</template>
          </p>
          <div class="flex flex-wrap items-center gap-3">
            <UButton v-if="educator" size="lg" label="See the training" trailing-icon="i-lucide-arrow-right" @click="open(training), navigate('Program')" />
            <UButton v-else size="lg" label="Find my starting point" to="#p-path" class="no-underline" />
            <UButton size="lg" color="neutral" variant="outline" icon="i-lucide-ticket" :label="$t('i_have_a_code')" @click="codeOpen = true" />
          </div>
        </section>

        <!-- Educators: the training, first. -->
        <PrototypeLink v-if="educator" to="Program" class="group block rounded-2xl no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary" @click="open(training)">
          <UCard variant="bordered" class="overflow-hidden transition-colors group-hover:bg-elevated/50 motion-reduce:transition-none" :ui="{ body: 'flex flex-col gap-6 p-0 sm:p-0 md:flex-row' }">
            <img v-if="programArt(training)" :src="programArt(training)!.src" alt="" class="h-48 w-full object-cover md:h-auto md:w-80" />
            <div class="flex flex-1 flex-col gap-2 p-5">
              <UBadge color="secondary" variant="soft" label="For educators" class="self-start" />
              <h2 class="text-lg text-highlighted">{{ training.en.name }}</h2>
              <p class="text-sm text-muted">{{ training.en.tagline }}</p>
              <span class="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-semibold text-secondary">January training starts Jan 14<UIcon name="i-lucide-arrow-right" class="size-4" /></span>
            </div>
          </UCard>
        </PrototypeLink>

        <section v-else class="flex scroll-mt-6 flex-col gap-6" aria-labelledby="p-path">
          <div class="flex flex-col gap-2">
            <h2 id="p-path" class="scroll-mt-6 text-lg text-highlighted">Start where you are</h2>
            <p class="max-w-2xl text-sm text-muted">Four free programs, one after the other. Each one stands on its own, so skip ahead if you're ready.</p>
          </div>
          <ol class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <li v-for="x in steps" :key="x.n">
              <PrototypeLink to="Program" class="group block h-full rounded-2xl no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary" @click="open(x.program)">
                <UCard variant="bordered" class="h-full overflow-hidden transition-colors group-hover:bg-elevated/50 motion-reduce:transition-none" :ui="{ body: 'flex h-full flex-col p-0 sm:p-0' }">
                  <div class="h-28 flex-none overflow-hidden">
                    <img v-if="x.art" :src="x.art.src" alt="" :style="{ objectPosition: x.art.position }" class="size-full object-cover [image-rendering:pixelated] transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none" />
                  </div>
                  <div class="flex flex-1 flex-col gap-1 p-4">
                    <span class="text-xs font-medium text-secondary">Step {{ x.n }}</span>
                    <span class="text-xs text-muted">{{ x.ask }}</span>
                    <span class="font-heading text-base font-semibold text-highlighted"><Tb :text="x.program.en.name" /></span>
                    <span class="mt-auto flex items-center justify-between gap-3 pt-4">
                      <span class="text-xs text-muted">{{ x.meta }}</span>
                      <UIcon name="i-lucide-arrow-right" class="size-5 flex-none text-highlighted transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
                    </span>
                  </div>
                </UCard>
              </PrototypeLink>
            </li>
          </ol>
        </section>

        <section class="flex flex-col gap-6" aria-labelledby="p-all">
          <div class="flex flex-col gap-2">
            <h2 id="p-all" class="text-lg text-highlighted">All programs</h2>
          </div>
          <QuickFilters :filters="f" />
          <div v-if="shown.length" class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <CatalogCard v-for="p in shown" :key="p.id" :program="p" :to="CODE_ONLY.includes(p.id) ? undefined : 'Program'" @open="open(p)" />
          </div>
          <UCard v-else variant="soft" :ui="{ body: 'flex flex-col items-center gap-2 py-6' }">
            <p class="text-center text-sm text-muted">{{ $t('no_programs_match_your_search') }}.</p>
            <UButton color="neutral" variant="link" size="sm" label="Clear all" @click="f.clear()" />
          </UCard>
        </section>
      </div>

      <CodeModal v-model:open="codeOpen" />
    </AppSimplePage>
  </Screen>
</template>
