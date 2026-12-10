<script setup lang="ts">
import { PrototypeLink } from '#studio/prototype'
import Tb from './Tb.vue'
import { ORG, programArt, programs } from './programs'

// The program a learner in an organization is in, as the Keep Going frame (67:21275) draws it: one link around a
// bordered card (app conventions, "Clickable rows and cards"). The app's Program/ProgramTile shows the same program on
// its Programs page, but it sets the name as plain text (Threadbare is always italic here) and has no progress, so
// this card is drawn from UCard instead.
withDefaults(defineProps<{ to: string; horizontal?: boolean }>(), { horizontal: false })

const current = programs.find((p) => p.id === 'explore-threadbare')!
const art = programArt(current)
</script>

<template>
  <PrototypeLink
    :to="to"
    class="group block rounded-2xl no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
  >
    <UCard
      variant="bordered"
      class="overflow-hidden transition-colors group-hover:bg-elevated/50 motion-reduce:transition-none"
      :ui="{ body: ['flex flex-col p-0 sm:p-0', horizontal ? 'sm:flex-row' : ''].join(' ') }"
    >
      <div class="h-28 flex-none overflow-hidden" :class="horizontal ? 'sm:h-auto sm:w-72' : ''">
        <img
          v-if="art"
          :src="art.src"
          alt=""
          :style="{ objectPosition: art.position }"
          class="size-full object-cover [image-rendering:pixelated] transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
        />
      </div>
      <div class="flex flex-1 flex-col gap-1 p-5">
        <span class="text-xs font-semibold tracking-wide text-secondary uppercase">Current program</span>
        <span class="text-xs text-muted">Ms. Cho’s class · {{ ORG }}</span>
        <span class="font-heading text-xl font-semibold text-highlighted"><Tb :text="current.en.name" /></span>
        <span class="flex items-center justify-between gap-3 pt-4">
          <span class="flex flex-col gap-1.5">
            <UProgress :model-value="5" :max="13" size="sm" class="w-48" />
            <span class="text-xs text-muted">5 of 13 independent sessions · 750 XP earned</span>
          </span>
          <UIcon
            name="i-lucide-arrow-right"
            class="size-5 flex-none text-highlighted transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
          />
        </span>
      </div>
    </UCard>
  </PrototypeLink>
</template>
