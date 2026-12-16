<script setup lang="ts">
import { PrototypeLink } from '#studio/prototype'
import cat from './art/community/cat.png'
import fence from './art/community/fence.png'
import grass from './art/community/grass-tiles.png'
import musician from './art/community/musician.png'
import { TAILOR_TOOLS } from './content'
import { CHALLENGE, JAMS, VILLAGE } from './gallery'

// Threadbare's challenges and jams (Joana, 15 Dec 2026: "I want challenges and jams in the home for Threadbare").
// From the Figma board: the in-game prompt "build a house for the village" pulls players into making, and jams are
// the monthly heartbeat (Community Goal 1, Rhythm). The challenge card draws a corner of the shared village with real
// Threadbare sprites; jams are bordered cards with an entry as the cover. Used on Home and on the game page.
withDefaults(defineProps<{ title?: string }>(), { title: 'Threadbare challenges and jams' })
const patchWorkshop = TAILOR_TOOLS.find((t) => t.id === 'patchworkshop')!.url
const STATUS = { Open: 'Join now', Soon: 'Starting soon', Elsewhere: 'Outside the Workshop' } as const
</script>

<template>
  <section class="flex flex-col gap-4" aria-labelledby="challenges">
    <div class="flex flex-wrap items-end justify-between gap-3">
      <div class="flex flex-col gap-1">
        <h2 id="challenges" class="text-lg text-highlighted">{{ title }}</h2>
        <p class="text-sm text-muted">Make something small this month. The best makes move into the game.</p>
      </div>
      <PrototypeLink to="Collaborate" class="no-underline"><UButton as="span" color="neutral" variant="ghost" label="All jams" trailing-icon="i-lucide-arrow-right" /></PrototypeLink>
    </div>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-5">
      <!-- This month's challenge. -->
      <UCard variant="bordered" class="overflow-hidden lg:col-span-3" :ui="{ body: 'grid p-0 sm:p-0 sm:grid-cols-2' }">
        <div class="village relative min-h-48 overflow-hidden bg-lime-100" :style="{ backgroundImage: `url(${grass})` }" aria-hidden="true">
          <img :src="fence" alt="" class="absolute bottom-6 left-4 w-40 [image-rendering:pixelated]" />
          <img :src="musician" alt="" class="bob absolute bottom-10 left-1/2 w-24 -translate-x-1/2 [image-rendering:pixelated]" />
          <img :src="cat" alt="" class="absolute right-6 bottom-8 w-14 [image-rendering:pixelated]" />
          <span class="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-default px-2.5 py-1 text-xs font-medium text-highlighted ring-1 ring-default">
            <UIcon name="i-lucide-house" class="size-3.5 text-primary" />{{ VILLAGE.built.toLocaleString() }} houses in the village
          </span>
        </div>
        <div class="flex flex-col gap-3 p-5">
          <div class="flex flex-wrap items-center gap-2">
            <UBadge color="primary" variant="soft" size="sm" icon="i-lucide-trophy" label="Monthly challenge" />
            <span class="text-xs text-muted">{{ CHALLENGE.ends }}</span>
          </div>
          <h3 class="text-base text-highlighted">{{ CHALLENGE.title }}</h3>
          <p class="text-sm text-muted">{{ CHALLENGE.line }}</p>
          <span class="text-xs text-muted">{{ CHALLENGE.entries }} entries · {{ VILLAGE.thisWeek }} new houses this week</span>
          <div class="mt-auto flex flex-wrap gap-2 pt-1">
            <UButton :href="patchWorkshop" target="_blank" size="sm" label="Start in Patch Workshop" trailing-icon="i-lucide-arrow-up-right" class="no-underline" />
            <PrototypeLink to="Game" class="no-underline"><UButton as="span" size="sm" color="neutral" variant="outline" label="See the houses" /></PrototypeLink>
          </div>
        </div>
      </UCard>

      <!-- Jams. -->
      <ul class="flex flex-col gap-3 lg:col-span-2">
        <li v-for="j in JAMS" :key="j.id">
          <UCard variant="bordered" :ui="{ body: 'flex items-center gap-4 p-3 sm:p-3' }">
            <img :src="j.art" alt="" class="size-16 flex-none rounded-lg object-cover" />
            <div class="flex min-w-0 flex-1 flex-col gap-0.5">
              <div class="flex items-center gap-2">
                <h3 class="truncate text-base text-highlighted">{{ j.name }}</h3>
                <UBadge v-if="j.status === 'Open'" color="success" variant="soft" size="sm" label="Open" />
              </div>
              <span class="truncate text-sm text-muted">{{ j.theme }}</span>
              <span class="text-xs text-muted">{{ j.when }}<template v-if="j.teams"> · {{ j.teams }} teams</template></span>
            </div>
            <UButton v-if="j.url" :href="j.url" target="_blank" size="sm" color="neutral" variant="ghost" icon="i-lucide-arrow-up-right" :aria-label="`${j.name}, ${STATUS[j.status]}`" class="no-underline" />
            <PrototypeLink v-else to="Collaborate" class="no-underline"><UButton as="span" size="sm" color="neutral" :variant="j.status === 'Open' ? 'outline' : 'ghost'" :label="j.status === 'Open' ? 'Join' : 'Remind me'" /></PrototypeLink>
          </UCard>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.village {
  background-size: 256px auto;
  image-rendering: pixelated;
}
.bob {
  animation: bob 1.6s ease-in-out infinite;
}
@keyframes bob {
  0%,
  100% {
    transform: translate(-50%, 0);
  }
  50% {
    transform: translate(-50%, -3px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .bob {
    animation: none;
  }
}
</style>
