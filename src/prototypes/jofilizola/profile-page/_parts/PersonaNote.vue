<script setup lang="ts">
import { useProfile } from './useProfile'

// A prototype note, not part of the product: who this profile stands for among the Endless Studios personas
// (context/personas.md), how well it fits, what the profile shows, and what is still in progress.
const p = useProfile()
const n = p.persona.note
const FIT = { Close: 'success', Partial: 'warning', 'In progress': 'neutral' } as const
</script>

<template>
  <UCard variant="soft" as="aside" aria-label="About this persona" :ui="{ body: 'flex flex-col gap-3 text-sm' }">
    <div class="flex flex-wrap items-center gap-2">
      <UIcon name="i-lucide-user-round-search" class="size-4 text-muted" />
      <h2 class="text-sm font-semibold text-highlighted">About this persona</h2>
      <UBadge color="neutral" variant="outline" size="sm" label="Prototype note" />
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <span class="text-sm text-toned">Stands for</span>
      <span class="text-sm font-semibold text-highlighted">{{ n.persona ?? 'No persona yet' }}</span>
      <UBadge :color="FIT[n.fit] ?? 'neutral'" variant="soft" :label="n.fit === 'In progress' ? 'In progress' : `${n.fit} fit`" />
      <span class="text-sm text-muted">· {{ p.persona.age }}</span>
    </div>
    <p class="text-sm text-default">{{ n.why }}</p>
    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div class="flex flex-col gap-1.5">
        <h3 class="text-xs font-semibold uppercase text-muted">What this profile shows</h3>
        <ul class="flex flex-col gap-1">
          <li v-for="s in n.showcases" :key="s" class="flex gap-2 text-sm text-default"><UIcon name="i-lucide-check" class="mt-0.5 size-4 flex-none text-success" />{{ s }}</li>
        </ul>
      </div>
      <div v-if="n.inProgress?.length" class="flex flex-col gap-1.5">
        <h3 class="text-xs font-semibold uppercase text-muted">In progress</h3>
        <ul class="flex flex-col gap-1">
          <li v-for="s in n.inProgress" :key="s" class="flex gap-2 text-sm text-toned"><UIcon name="i-lucide-construction" class="mt-0.5 size-4 flex-none text-warning" />{{ s }}</li>
        </ul>
      </div>
    </div>
  </UCard>
</template>
