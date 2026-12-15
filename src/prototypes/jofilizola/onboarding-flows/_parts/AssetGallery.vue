<script setup lang="ts">
import { computed, ref } from 'vue'
import { avatarFor } from './avatars'
import { ASSET_KINDS, ASSETS, STATUS_COLOR, type AssetKind } from './gallery'

// The asset gallery: what makers made in the Tailor tools, ready for anyone to use in their own game. Filter by kind;
// each tile shows the piece big on a soft tint (no dark overlay), who made it, the tool, its badge (Library, Curated,
// Canon), reactions and how many games use it. Used on the game page and on Make.
const props = withDefaults(defineProps<{ limit?: number; title?: string; line?: string }>(), {
  limit: 12,
  title: 'Made by the community',
  line: 'Characters, tiles, sounds and stories anyone can use in their own game.',
})
const kind = ref<AssetKind | 'All'>('All')
const shown = computed(() => ASSETS.filter((a) => kind.value === 'All' || a.kind === kind.value).slice(0, props.limit))
const BARS = [6, 10, 16, 9, 14, 20, 12, 7, 15, 18, 11, 8, 13, 17, 10, 6, 12, 16, 9, 5]
const PLURAL: Record<string, string> = { All: 'All', Character: 'Characters', Enemy: 'Enemies', Tiles: 'Tiles', Prop: 'Props', Sound: 'Sounds', Story: 'Stories' }
const liked = ref<Record<string, boolean>>({})
</script>

<template>
  <section class="flex flex-col gap-4" aria-labelledby="asset-gallery">
    <div class="flex flex-wrap items-end justify-between gap-3">
      <div class="flex flex-col gap-1">
        <h2 id="asset-gallery" class="text-lg text-highlighted">{{ title }}</h2>
        <p class="text-sm text-muted">{{ line }}</p>
      </div>
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Filter by kind">
        <UButton
          v-for="k in ['All', ...ASSET_KINDS]"
          :key="k"
          size="sm"
          color="neutral"
          :variant="kind === k ? 'solid' : 'outline'"
          :label="PLURAL[k]"
          :aria-pressed="kind === k"
          @click="kind = k as AssetKind | 'All'"
        />
      </div>
    </div>

    <ul class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
      <li v-for="a in shown" :key="a.id" class="group flex flex-col overflow-hidden rounded-xl bg-default ring-1 ring-default transition-shadow duration-150 ease-out hover:shadow-md hover:ring-accented motion-reduce:transition-none">
        <div class="relative flex aspect-square items-center justify-center overflow-hidden" :class="a.tint">
          <img v-if="a.art" :src="a.art" alt="" class="size-[78%] object-contain transition-transform duration-300 ease-out [image-rendering:pixelated] group-hover:scale-110 motion-reduce:transition-none" />
          <div v-else-if="a.kind === 'Sound'" class="flex h-1/3 w-4/5 items-center gap-0.5" aria-hidden="true">
            <span v-for="(h, i) in BARS" :key="i" class="flex-1 rounded-full bg-violet-400 transition-transform duration-300 group-hover:scale-y-125" :style="{ height: `${h * 4}%` }" />
          </div>
          <p v-else class="px-4 text-center text-sm text-toned italic">{{ a.line }}</p>
          <UBadge :color="STATUS_COLOR[a.status]" :variant="a.status === 'Library' ? 'outline' : 'solid'" size="sm" :label="a.status" :icon="a.status === 'Canon' ? 'i-lucide-crown' : a.status === 'Curated' ? 'i-lucide-sparkles' : undefined" class="absolute start-2 top-2" :class="a.status === 'Library' ? 'bg-default' : ''" />
          <UButton
            size="xs"
            color="neutral"
            variant="outline"
            :icon="a.kind === 'Sound' ? 'i-lucide-play' : 'i-lucide-download'"
            :aria-label="a.kind === 'Sound' ? `Play ${a.title}` : `Use ${a.title} in your game`"
            class="absolute end-2 top-2 bg-default opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
          />
        </div>
        <div class="flex flex-1 flex-col gap-2 p-3">
          <div class="flex flex-col gap-0.5">
            <h3 class="truncate text-sm font-semibold text-highlighted">{{ a.title }}</h3>
            <span class="flex items-center gap-1.5 text-xs text-muted">
              <UAvatar :src="avatarFor(a.by)" :alt="a.by" size="3xs" />
              <span class="truncate">{{ a.by }}</span>
            </span>
          </div>
          <div class="mt-auto flex items-center justify-between gap-2 text-xs text-muted">
            <span class="truncate">{{ a.tool }}</span>
            <button
              type="button"
              class="flex flex-none items-center gap-1 rounded-md px-1 py-0.5 tabular-nums transition-colors hover:text-highlighted focus-visible:outline-2 focus-visible:outline-primary"
              :aria-pressed="!!liked[a.id]"
              :aria-label="`Love ${a.title}`"
              @click="liked[a.id] = !liked[a.id]"
            >
              <UIcon :key="String(liked[a.id])" name="i-lucide-heart" class="heart size-3.5" :class="liked[a.id] ? 'text-rose-500' : 'text-dimmed'" />
              {{ a.reactions + (liked[a.id] ? 1 : 0) }}
            </button>
          </div>
          <span class="text-xs text-dimmed">{{ a.uses === 0 ? 'New this week' : `Used in ${a.uses} ${a.uses === 1 ? 'game' : 'games'}` }}</span>
        </div>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.heart {
  animation: heart 360ms cubic-bezier(0.34, 1.56, 0.64, 1);
}
@keyframes heart {
  0% {
    transform: scale(0.4);
  }
  60% {
    transform: scale(1.4);
  }
  100% {
    transform: scale(1);
  }
}
@media (prefers-reduced-motion: reduce) {
  .heart {
    animation: none;
  }
}
</style>
