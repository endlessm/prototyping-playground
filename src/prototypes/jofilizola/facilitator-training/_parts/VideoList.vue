<script setup lang="ts">
import Titled from './Titled.vue'
import { PLAYLIST, T, type Lang, type VideoRow } from './training'

// One section's videos. Watching a video opens its player under the row and marks it complete, as the guide does;
// the checkbox undoes or sets that by hand.
const props = defineProps<{ videos: VideoRow[]; lang: Lang; done: Set<string>; playing: string | null }>()
const emit = defineEmits<{ toggle: [id: string, value: boolean]; play: [id: string] }>()
const t = (k: keyof (typeof T)['en']) => T[props.lang][k] as string
</script>

<template>
  <ul class="flex flex-col divide-y divide-default">
    <li v-for="v in videos" :key="v.id" class="py-3 first:pt-0 last:pb-0">
      <div class="flex flex-wrap items-center gap-x-3 gap-y-2">
        <UCheckbox
          :model-value="done.has(v.id)"
          :aria-label="`${t('markDone')}: ${v.title}`"
          @update:model-value="emit('toggle', v.id, $event === true)"
        />
        <span class="min-w-0 flex-1 text-sm font-medium" :class="done.has(v.id) ? 'text-muted' : 'text-highlighted'">
          <Titled :text="v.title" />
        </span>
        <span class="text-xs tabular-nums text-muted">{{ v.dur }}</span>
        <div class="flex gap-2">
          <UButton
            size="sm"
            color="neutral"
            :variant="playing === v.id ? 'solid' : 'outline'"
            :icon="playing === v.id ? 'i-lucide-x' : 'i-lucide-play'"
            :label="playing === v.id ? t('close') : done.has(v.id) ? t('rewatch') : t('watch')"
            @click="emit('play', v.id)"
          />
          <UButton
            size="sm"
            color="secondary"
            variant="soft"
            trailing-icon="i-lucide-external-link"
            :label="t('reflect')"
            :to="v.reflect"
            target="_blank"
            class="no-underline"
          />
        </div>
      </div>
      <div v-if="playing === v.id" class="mt-3 aspect-video w-full overflow-hidden rounded-xl bg-inverted">
        <iframe
          class="size-full"
          :src="`https://www.youtube.com/embed/${v.id}?rel=0&list=${PLAYLIST[lang]}`"
          :title="v.title"
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
          allowfullscreen
        />
      </div>
    </li>
  </ul>
</template>
