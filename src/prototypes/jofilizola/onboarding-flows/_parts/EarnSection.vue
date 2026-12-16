<script setup lang="ts">
import { usePrototypeArtifactHref } from '#studio/prototype'
import { BOUNTIES } from './data'
import { useOnboarding } from './useOnboarding'

// Earn: the way to the bounties platform, the Endless contributions site, where adults take paid work. Everything
// here leaves for it. Learners of any age earn recognition instead, on Threadbare's own bounties (the game page).
const href = usePrototypeArtifactHref()
const { s } = useOnboarding()
const BOUNTY_SITE = 'https://contributions.endlessstudios.com/'
const LINK = 'group block h-full rounded-2xl no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
</script>

<template>
  <section id="earn" class="relative scroll-mt-6 overflow-hidden rounded-2xl bg-stone-900 p-6 md:p-10" aria-labelledby="earn-title">
    <div class="pointer-events-none absolute -end-24 -top-24 size-80 rounded-full bg-green-500/25 blur-3xl" aria-hidden="true" />
    <div class="pointer-events-none absolute -bottom-32 start-1/3 size-80 rounded-full bg-secondary/25 blur-3xl" aria-hidden="true" />
    <div class="relative grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
      <div class="flex flex-col gap-4">
        <span class="text-sm font-medium text-green-300">Earn</span>
        <h2 id="earn-title" class="text-lg text-white">Get paid to make game pieces</h2>
        <p class="text-base text-stone-300">Sprites, sound, music and code for real games, posted as bounties on the Endless contributions site. For adults, 18 and over.</p>
        <div class="flex flex-wrap gap-2 pt-1">
          <UButton :href="BOUNTY_SITE" target="_blank" size="lg" color="neutral" variant="solid" label="Go to the bounty site" trailing-icon="i-lucide-external-link" class="bg-white text-highlighted no-underline hover:bg-stone-100" />
        </div>
        <ULink :to="href('Game')" class="mt-2 flex items-start gap-2 text-sm font-medium text-stone-200 no-underline hover:text-white" @click="(s.gameId = 'threadbare'), (s.gameTab = 'bounties')">
          <UIcon name="i-lucide-sparkles" class="mt-0.5 size-4 flex-none text-green-300" /><span>Under 18? Earn a spotlight with <em>Threadbare</em>’s bounties →</span>
        </ULink>
      </div>
      <ul class="grid grid-cols-1 gap-3 md:grid-cols-3">
        <li v-for="b in BOUNTIES" :key="b.title">
          <ULink :href="BOUNTY_SITE" target="_blank" raw :class="LINK">
            <div class="flex h-full flex-col gap-2 rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 transition-colors duration-150 ease-out group-hover:bg-white/10 motion-reduce:transition-none">
              <span class="font-heading text-3xl font-semibold text-green-300">{{ b.reward }}</span>
              <span class="text-sm font-semibold text-white">{{ b.title }}</span>
              <span class="text-xs text-stone-300">{{ b.body }}</span>
              <span class="mt-auto flex items-center justify-between gap-2 pt-3 text-xs text-stone-400">
                <span class="flex gap-1"><span v-for="t in b.tags" :key="t" class="rounded-md bg-white/10 px-1.5 py-0.5 text-stone-200">{{ t }}</span></span>
                <span class="flex items-center gap-1"><UIcon name="i-lucide-clock" class="size-3.5" />{{ b.left }}</span>
              </span>
            </div>
          </ULink>
        </li>
      </ul>
    </div>
  </section>
</template>
