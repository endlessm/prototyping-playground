<script setup lang="ts">
import type { Update } from '../_data/updates'
import Avatar from './Avatar.vue'

// One shared change, as its pull request summarizes it (see "Update summaries.md").
defineProps<{ update: Update; when?: boolean }>()

const tone: Record<string, 'success' | 'secondary' | 'warning' | 'neutral'> = {
  'New prototype': 'success',
  'New version': 'secondary',
  'Component version': 'secondary',
  Changes: 'warning',
  'Studio update': 'neutral',
}
</script>

<template>
  <div data-update-item class="flex flex-col gap-1.5 rounded-xl border border-default bg-default p-3">
    <span class="flex items-center justify-between gap-2">
      <UBadge :label="update.kind" :color="tone[update.kind] ?? 'neutral'" variant="soft" size="sm" />
      <span v-if="when" class="text-xs text-muted">{{ update.when }}</span>
    </span>
    <span data-update-title class="text-sm font-semibold text-highlighted">{{ update.title }}</span>
    <span class="text-sm text-toned">{{ update.summary }}</span>
    <span class="flex items-center gap-1.5 text-xs text-muted">
      <Avatar :who="update.who" small />
      {{ update.who }} · {{ update.where }}
    </span>
  </div>
</template>
