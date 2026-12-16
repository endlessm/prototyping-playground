<script setup lang="ts">
import { usePrototypeArtifactHref } from '#studio/prototype'
import { MAKE_ENGINES, OTHER_ENGINES, TAILOR, TAILOR_TOOLS } from './content'
import BackstitchCard from './BackstitchCard.vue'
import MediaCard from './MediaCard.vue'
import PixelIcon from './PixelIcon.vue'

// Make: Godot in the browser and Endstar, then Threadbare Tailor (one tool with seven workshops inside, each with a
// pixel icon in Pixel Stitch's style), then the other engines, all of which leave for their own sites. On Home it's
// compact (fewer engine chips); the Make view shows it all. Every link opens in a new tab.
withDefaults(defineProps<{ compact?: boolean }>(), { compact: false })
const href = usePrototypeArtifactHref()
const LINK = 'group block h-full rounded-2xl no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
</script>

<template>
  <section id="make" class="flex scroll-mt-6 flex-col gap-6" aria-labelledby="make-title">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div class="flex flex-col gap-2">
        <component :is="compact ? 'h2' : 'h1'" id="make-title" :class="compact ? 'text-lg text-highlighted' : 'text-3xl text-highlighted md:text-4xl'">Everything to make a game, in your browser</component>
        <p class="max-w-2xl text-base text-muted">Your first game or your fiftieth. Start in Godot, make it with your team in Backstitch, make the pieces with the Tailor tools, or build a world in Endstar.</p>
      </div>
      <UButton v-if="compact" :to="href('Make')" color="neutral" variant="outline" label="All tools" trailing-icon="i-lucide-arrow-right" class="no-underline" />
    </div>

    <!-- The two engines, big. -->
    <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <ULink v-for="e in MAKE_ENGINES" :key="e.name" :href="e.url" target="_blank" raw :class="LINK">
        <MediaCard :art="e.art!" :pixel="e.name.startsWith('Godot')" :mark="e.mark" :logo="e.logo" :icon="e.icon" :kind="e.kind" :badge="e.badge" :title="e.name" :body="e.what" :cta="e.cta" external />
      </ULink>
    </div>

    <!-- Backstitch: Godot with your team. -->
    <BackstitchCard />

    <!-- Threadbare Tailor: one tool, its workshops inside. -->
    <div class="tailor overflow-hidden rounded-2xl ring-1 ring-[#e3d3b8]">
      <div class="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <ULink :href="TAILOR.url" target="_blank" raw :class="LINK" class="rounded-none">
          <div class="relative m-2 h-[calc(100%-1rem)] min-h-56 overflow-hidden rounded-xl">
            <img :src="TAILOR.art" alt="" class="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none" />
          </div>
        </ULink>
        <div class="flex flex-col gap-4 p-5 md:p-6">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div class="flex max-w-md flex-col gap-1">
              <span class="text-sm font-medium text-[#96602f]">One tool · 7 workshops</span>
              <h3 class="text-2xl text-[#3b2a20]"><em>Threadbare</em> Tailor</h3>
              <p class="text-sm text-[#5c4636]">{{ TAILOR.what }}</p>
            </div>
            <UButton :href="TAILOR.url" target="_blank" label="Open Tailor" trailing-icon="i-lucide-external-link" class="no-underline" />
          </div>
          <ul class="grid grid-cols-2 gap-2 sm:grid-cols-3" aria-label="Workshops in Tailor">
            <li v-for="t in TAILOR_TOOLS" :key="t.id">
              <ULink :href="t.url" target="_blank" raw class="group flex h-full items-center gap-3 rounded-xl bg-[#fffaf1] p-2.5 no-underline ring-1 ring-[#eadcc4] transition-[box-shadow,translate] duration-150 ease-out hover:-translate-y-0.5 hover:ring-[#c8874d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none">
                <span class="flex size-11 flex-none items-center justify-center rounded-lg bg-[#f3e6cc]"><PixelIcon :name="t.id" class="size-8" /></span>
                <span class="flex min-w-0 flex-col">
                  <span class="text-sm leading-tight font-semibold text-[#3b2a20]">{{ t.name }}</span>
                  <span class="text-xs text-[#7a604c]">{{ t.kind }}</span>
                </span>
              </ULink>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Every other engine leaves the Workshop. -->
    <div class="flex flex-col gap-3 pt-2">
      <div class="flex flex-col gap-1">
        <h3 class="text-lg text-highlighted">More game-making tools</h3>
        <p class="text-sm text-muted">Free and popular tools on their own sites.</p>
      </div>
      <ul class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <li v-for="o in compact ? OTHER_ENGINES.slice(0, 8) : OTHER_ENGINES" :key="o.name">
          <a :href="o.url" target="_blank" rel="noopener" class="group flex h-full items-center gap-3 rounded-xl bg-default p-3 no-underline ring-1 ring-default transition-colors duration-150 ease-out hover:ring-accented focus-visible:outline-2 focus-visible:outline-primary motion-reduce:transition-none">
            <span class="flex size-11 flex-none items-center justify-center rounded-lg bg-elevated">
              <img v-if="o.mark" :src="o.mark" alt="" class="size-6" />
              <UIcon v-else :name="o.icon" class="size-5 text-toned" />
            </span>
            <span class="flex min-w-0 flex-1 flex-col">
              <span class="truncate text-base font-semibold text-highlighted">{{ o.name }}</span>
              <span class="truncate text-sm text-muted">{{ o.what }}</span>
            </span>
            <UIcon name="i-lucide-arrow-up-right" class="size-4 flex-none text-dimmed transition-colors group-hover:text-highlighted" />
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
/* Tailor's card takes Pixel Stitch's fabric colour, so the tool reads as its own world. */
.tailor {
  background-color: #f8f0e2;
}
</style>
