<script setup lang="ts">
import BadgeIcon from './BadgeIcon.vue'
import { badgeFamilies, type HeldBadge } from './data'

// The Figma Badge Card (Components page, 5082:19251): the badge art at 145px, its name, what earned it and the date.
// "Not Completed" is a shade darker with a progress bar and a count instead of the date.
defineProps<{ badge: HeldBadge; size?: number }>()
const name = (b: HeldBadge) => b.title ?? `${badgeFamilies[b.family].label}${b.level ? ` · Level ${b.level}` : ''}`
</script>

<template>
  <UCard variant="soft" class="relative" :class="{ 'bg-accented': badge.locked }" :ui="{ body: 'flex flex-col items-center gap-6 p-6 text-center sm:p-6' }">
    <slot name="corner" />
    <BadgeIcon :badge="badge" :size="size ?? 145" />
    <div class="flex w-full flex-col items-center gap-2">
      <span class="text-base font-semibold text-highlighted">{{ name(badge) }}</span>
      <span class="text-sm text-default">{{ badge.detail }}</span>
      <div v-if="badge.progress" class="flex w-full items-center gap-2">
        <UProgress :model-value="badge.progress[0]" :max="badge.progress[1]" color="secondary" size="sm" class="flex-1" aria-hidden="true" />
        <span class="text-xs text-toned">{{ badge.progress[0] }}/{{ badge.progress[1] }}</span>
      </div>
      <span v-else-if="badge.date" class="text-xs text-toned">Achieved in {{ badge.date }}</span>
    </div>
  </UCard>
</template>
