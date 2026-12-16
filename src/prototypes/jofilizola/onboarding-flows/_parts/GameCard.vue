<script setup lang="ts">
import { avatarFor } from './avatars'

// One game card for every list of games (Play's sections, a collection page, all games), so they all look the same:
// a bordered UCard, the cover with a play button, the title, the maker with their avatar, and one line of meta.
// The parent wraps it in its link and gives that link the `group` class.
defineProps<{ title: string; by: string; art: string; meta?: string; badge?: string; badgeIcon?: string; pixel?: boolean; tags?: string[] }>()
</script>

<template>
  <UCard variant="bordered" class="h-full overflow-hidden transition-colors duration-150 ease-out group-hover:bg-elevated/50 motion-reduce:transition-none" :ui="{ header: 'p-0 sm:p-0', body: 'p-4 sm:p-4' }">
    <template #header>
      <div class="relative aspect-[16/9] overflow-hidden bg-elevated">
        <img :src="art" alt="" class="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none" :class="pixel ? '[image-rendering:pixelated]' : ''" />
        <UBadge v-if="badge" color="neutral" variant="outline" size="sm" :icon="badgeIcon" :label="badge" class="absolute start-3 top-3 bg-default" />
        <span class="absolute end-3 bottom-3 flex size-10 items-center justify-center rounded-full bg-default ring ring-default transition-transform duration-150 group-hover:scale-110" aria-hidden="true"><UIcon name="i-lucide-play" class="size-5 text-primary" /></span>
      </div>
    </template>
    <div class="flex items-start gap-3">
      <UAvatar :src="avatarFor(by)" :alt="by" size="sm" class="mt-0.5" />
      <div class="flex min-w-0 flex-col gap-0.5">
        <h3 class="truncate text-base text-highlighted">{{ title }}</h3>
        <span class="truncate text-sm text-muted">{{ by }}</span>
        <span v-if="meta" class="truncate text-xs text-muted">{{ meta }}</span>
        <span v-if="tags?.length" class="flex flex-wrap gap-1.5 pt-1.5">
          <UBadge v-for="t in tags" :key="t" color="neutral" variant="soft" size="sm" :label="t" />
        </span>
      </div>
    </div>
  </UCard>
</template>
