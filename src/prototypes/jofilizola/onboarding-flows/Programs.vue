<!-- @studio-id qp4022txqq263x6g -->
<!-- @studio-state 2d476vvdfyh9qnt1 From the learner card -->
<!-- @studio-state j1qeg83haz8kw6ep From the educator card -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import { PrototypeLink } from '#studio/prototype'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import CodeModal from './_parts/CodeModal.vue'
import Screen from './_parts/Screen.vue'
import { PROGRAMS } from './_parts/data'
import { useOnboarding, usePreset, type State } from './_parts/useOnboarding'

// Programs landing, guest view, persona-filtered. The filter is persona relevance, not personalization: the
// platform knows nothing about the guest yet beyond the card they tapped. Learners see learner programs with tags
// that say what each one is; educators see training first. Questions that refine further wait for Later.
const props = defineProps<{ preset?: Partial<State> }>()
usePreset(props.preset)
const { s } = useOnboarding()

const tab = ref<string>(s.intent === 'teach' ? 'educator' : s.intent === 'learn' ? 'learner' : 'all')
const TABS = [
  { label: 'For learners', value: 'learner' },
  { label: 'For educators', value: 'educator' },
  { label: 'All programs', value: 'all' },
]
const list = computed(() => PROGRAMS.filter((p) => tab.value === 'all' || p.audience === tab.value || (tab.value === 'learner' && p.audience === 'partner')))
const codeOpen = ref(false)

const status = (p: (typeof PROGRAMS)[number]) =>
  p.audience === 'partner' ? 'Join with a code' : p.cohorts.length ? `Next cohort starts ${p.cohorts[0]!.starts}` : 'Join the waitlist'
const CARD = 'group block h-full w-full rounded-2xl text-left no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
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
      <div class="flex flex-col gap-8">
        <header class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div class="flex flex-col gap-3">
            <span class="text-xs font-semibold text-muted uppercase">Learn</span>
            <h1 class="text-2xl text-highlighted md:text-4xl">{{ tab === 'educator' ? 'Bring game making to your learners' : $t('programs') }}</h1>
            <p class="max-w-2xl text-lg text-muted">
              {{ tab === 'educator' ? 'Start with the training: playbooks, lesson plans and other educators running the same programs.' : 'Learn to make games with a cohort, in workshops, or with your school.' }}
            </p>
          </div>
          <UButton size="lg" color="neutral" variant="outline" icon="i-lucide-ticket" :label="$t('i_have_a_code')" class="self-start" @click="codeOpen = true" />
        </header>

        <UTabs v-model="tab" :items="TABS" :content="false" class="self-start" />

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <component :is="p.audience === 'partner' ? 'button' : PrototypeLink" v-for="p in list" :key="p.id" v-bind="p.audience === 'partner' ? { type: 'button' } : { to: 'Program' }" :class="CARD" @click="p.audience === 'partner' ? (codeOpen = true) : (s.programId = p.id)">
            <UCard variant="bordered" class="h-full overflow-hidden transition-colors duration-150 ease-out group-hover:bg-elevated/50 motion-reduce:transition-none" :ui="{ header: 'p-0 sm:p-0', body: 'flex flex-1 flex-col', root: 'flex flex-col' }">
              <template #header>
                <div class="h-44 overflow-hidden bg-elevated">
                  <img :src="p.art" alt="" class="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none" :class="p.pixel ? '[image-rendering:pixelated]' : ''" />
                </div>
              </template>
              <div class="flex flex-1 flex-col gap-2">
                <span class="text-sm font-medium text-muted">{{ p.name }}</span>
                <span class="text-lg font-semibold text-highlighted">{{ p.makes }}</span>
                <span class="flex flex-wrap gap-1.5 pt-1">
                  <UBadge v-for="t in p.tags" :key="t" :color="t === 'For educators' ? 'secondary' : 'neutral'" variant="soft" size="sm" :label="t" />
                </span>
                <span class="mt-auto flex items-center gap-2 pt-4 text-sm font-medium" :class="p.cohorts.length ? 'text-secondary' : 'text-muted'">
                  <UIcon :name="p.audience === 'partner' ? 'i-lucide-ticket' : p.cohorts.length ? 'i-lucide-calendar' : 'i-lucide-bell'" class="size-4" />{{ status(p) }}
                </span>
              </div>
            </UCard>
          </component>
        </div>
      </div>

      <CodeModal v-model:open="codeOpen" />
    </AppSimplePage>
  </Screen>
</template>
