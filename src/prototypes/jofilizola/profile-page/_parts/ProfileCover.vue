<script setup lang="ts">
import { computed } from 'vue'
import BadgeIcon from './BadgeIcon.vue'
import { useProfile } from './useProfile'

// The profile cover (Figma "Custom Cover", 5023:9779), in AppDetailPage's cover slot: Edit cover at the top left; up
// to three featured badges at the bottom right, with a + slot for the owner while one is free. Visitors see only
// filled slots. The cover takes the card radius, as a container.
const p = useProfile()
const featured = computed(() => p.featured.value.map((i) => p.persona.badges[i]).filter(Boolean))
const minimal = computed(() => !p.isSelf.value && p.isPrivate.value)
</script>

<template>
  <div class="relative h-40 overflow-hidden rounded-2xl bg-accented sm:h-56">
    <img v-if="p.cover.value && !minimal" :src="p.cover.value" alt="" class="absolute inset-0 size-full object-cover" />
    <UButton v-if="p.isSelf.value" color="neutral" variant="outline" size="sm" icon="i-lucide-image" label="Edit cover" class="absolute start-3 top-3" @click="p.studio.value = 'cover'" />
    <div v-if="!minimal" class="absolute end-3 bottom-3 flex items-center gap-2">
      <UTooltip v-if="p.isSelf.value && featured.length < 3 && p.persona.badges.some((b) => !b.locked)" text="Pin a badge from the Badges tab">
        <!-- An empty badge slot: round like the badge art it will hold, so it isn't a UButton with its radius changed. -->
        <button type="button" class="flex size-14 items-center justify-center rounded-full border border-dashed border-accented bg-default text-toned focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary" aria-label="Feature a badge on your cover">
          <UIcon name="i-lucide-plus" class="size-5" />
        </button>
      </UTooltip>
      <BadgeIcon v-for="(b, i) in featured" :key="i" :badge="b" :size="56" />
    </div>
  </div>
</template>
