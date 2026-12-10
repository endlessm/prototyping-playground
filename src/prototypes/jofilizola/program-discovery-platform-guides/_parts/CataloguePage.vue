<script setup lang="ts">
import { computed, ref } from 'vue'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import CatalogCard from './CatalogCard.vue'
import EducatorAccountModal from './EducatorAccountModal.vue'
import KeepGoingCard from './KeepGoingCard.vue'
import QuickFilters from './QuickFilters.vue'
import TeachPrompt from './TeachPrompt.vue'
import { cataloguePrograms, ORG, programs, type Audience } from './programs'
import { useQuickFilters } from './useQuickFilters'

// Proposed: the Programs catalogue from the Figma redesign (Programs — Guest, 65:5785, and Keep Going, 67:21275), inside
// the app's frame (shell) and AppSimplePage: the quick filters and card E. Educators get a view switch (all, what they
// can run, training), tabs over one list; an independent learner sees a Teach prompt; a learner in an organization
// sees the program they're in first, as "Keep going". Guests see option D instead (GuestEditorial.vue). Only
// Core: Threadbare has an About page in this prototype, so every card opens it.
const props = defineProps<{ audience: Audience; aboutPath: string }>()

const educatorTabs = [
  { label: 'All programs', value: 'all' },
  { label: 'Programs I can run', value: 'run' },
  { label: 'Training', value: 'training' },
]
const tab = ref('all')
const teachOpen = ref(false)

const source = computed(() =>
  cataloguePrograms.filter((p) => {
    // Training is for educators: learners don't see it, guests might be educators.
    if (p.kind === 'training' && (props.audience === 'independent' || props.audience === 'org')) return false
    if (props.audience === 'educator' && tab.value === 'run' && (p.access !== 'open' || p.upcoming)) return false
    if (props.audience === 'educator' && tab.value === 'training' && p.kind !== 'training') return false
    return true
  }),
)
const f = useQuickFilters(source)
const runnable = programs.filter((p) => p.access === 'open' && !p.upcoming).length

const eyebrow = 'text-xs font-semibold tracking-wide text-muted uppercase'
</script>

<template>
  <AppSimplePage>
    <div class="flex flex-col gap-10">
      <header class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div class="flex flex-col gap-3">
          <span :class="eyebrow">Learn</span>
          <h1 class="text-4xl font-semibold text-highlighted">{{ $t('programs') }}</h1>
          <p class="max-w-2xl text-lg text-toned">
            <template v-if="audience === 'educator'">Find a program to run with your learners, or training to prepare for it.</template>
            <template v-else>Learn to make games with a group, at your own pace, or one workshop at a time.</template>
          </p>
        </div>
        <UButton v-if="audience !== 'educator'" size="lg" color="neutral" variant="outline" icon="i-lucide-ticket" :label="$t('i_have_a_code')" class="self-start md:self-auto" />
      </header>

      <!-- A learner in an organization: the program they're in, as the Keep Going frame draws it. -->
      <section v-if="audience === 'org'" class="flex flex-col gap-4" aria-labelledby="keep-going">
        <div class="flex flex-col gap-2">
          <span :class="eyebrow">Your path</span>
          <h2 id="keep-going" class="text-3xl font-semibold text-highlighted">Keep going</h2>
        </div>
        <KeepGoingCard :to="aboutPath" />
      </section>

      <!-- Independent learner: the Teach prompt. -->
      <TeachPrompt
        v-if="audience === 'independent'"
        eyebrow="For educators"
        title="Want to teach these programs?"
        text="Educators run programs with their own learners, with training and lesson plans included."
        label="Become an educator"
        @open="teachOpen = true"
      />

      <!-- Educator: which programs they can run with their organization. -->
      <UCard v-if="audience === 'educator'" variant="outline" :ui="{ body: 'flex flex-col gap-4 md:flex-row md:items-center md:justify-between' }">
        <div class="flex max-w-2xl flex-col gap-2">
          <span :class="eyebrow">{{ ORG }}</span>
          <h2 class="text-xl font-semibold text-highlighted">You can run {{ runnable }} programs</h2>
          <p class="text-sm text-toned">Programs open to everyone are included. Custom programs need a partnership with Endless Access.</p>
        </div>
        <UButton size="lg" color="neutral" variant="outline" label="Request a partnership" class="flex-none self-start md:self-center" />
      </UCard>

      <section class="flex flex-col gap-6" aria-labelledby="all-programs">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div class="flex flex-col gap-2">
            <span :class="eyebrow">Catalogue</span>
            <h2 id="all-programs" class="text-3xl font-semibold text-highlighted">All programs</h2>
          </div>
          <UTabs v-if="audience === 'educator'" v-model="tab" :items="educatorTabs" :content="false" color="neutral" aria-label="Which programs" />
        </div>
        <QuickFilters :filters="f" />
        <div v-if="f.visible.value.length" class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <CatalogCard v-for="p in f.visible.value" :key="p.id" :program="p" :to="aboutPath" />
        </div>
        <UCard v-else variant="soft" :ui="{ body: 'flex flex-col items-center gap-2 py-6' }">
          <p class="text-center text-sm text-muted">{{ $t('no_programs_match_your_search') }}.</p>
          <UButton color="neutral" variant="link" size="sm" label="Clear all" @click="f.clear()" />
        </UCard>
      </section>
    </div>

    <EducatorAccountModal v-model:open="teachOpen" :signed-in="audience !== 'guest'" />
  </AppSimplePage>
</template>
