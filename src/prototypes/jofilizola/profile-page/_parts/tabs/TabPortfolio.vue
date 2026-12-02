<script setup lang="ts">
import { computed, ref } from 'vue'
import WorkCard from '../WorkCard.vue'
import { libraryKinds, type WorkKind } from '../data'
import { useProfile } from '../useProfile'

// Portfolio as its own tab: pull requests and every other kind of project (StoryQuests, LoreQuests, pixel art, sound,
// playtests, issues, games). Submitting to the community library happens per project, on the project's own card, and
// only for what the library takes. Work private to a cohort shows only to its owner.
const p = useProfile()
const items = computed(() => p.work.filter((w) => p.isSelf.value || !w.privateToCohort))
const kinds = computed(() => ['All', ...new Set(items.value.map((w) => w.kind))] as ('All' | WorkKind)[])
const kind = ref<string>('All')
const shown = computed(() => (kind.value === 'All' ? items.value : items.value.filter((w) => w.kind === kind.value)))
const hiddenCount = computed(() => p.work.length - items.value.length)
const toSubmit = computed(() => p.work.filter((w) => p.canSubmit(w)).length)
</script>

<template>
  <div class="flex flex-col gap-5">
    <!-- Filters the same list in place, so it's a UTabs, not page navigation. -->
    <UTabs v-model="kind" :items="kinds.map((k) => ({ label: k, value: k }))" :content="false" size="sm" color="neutral" class="self-start" :ui="{ list: 'flex-wrap' }" aria-label="Kind of work" />

    <p v-if="p.isSelf.value && toSubmit" class="flex items-start gap-2 text-sm text-toned">
      <UIcon name="i-lucide-library" class="mt-0.5 size-4 flex-none" />
      {{ toSubmit }} {{ toSubmit === 1 ? 'project' : 'projects' }} can go to the community library ({{ libraryKinds.join(', ').toLowerCase() }}). Submit each one from its card.
    </p>

    <div class="flex flex-col gap-4">
      <WorkCard v-for="w in shown" :key="w.title" :work="w" />
    </div>
    <UCard v-if="!shown.length" variant="soft" :ui="{ body: 'py-6 text-center' }"><p class="text-sm text-toned">Nothing to show here yet.</p></UCard>
    <p v-if="!p.isSelf.value && hiddenCount" class="text-sm text-muted">{{ hiddenCount }} more items are visible only inside their cohort.</p>
  </div>
</template>
