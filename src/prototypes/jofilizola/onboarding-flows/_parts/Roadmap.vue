<script setup lang="ts">
import { computed, ref } from 'vue'
import XpReward from './XpReward.vue'
import { ROADMAP, XP_BANDS } from './content'
import { useOnboarding } from './useOnboarding'

// Threadbare's roadmap, from its GitHub (github.com/endlessm/threadbare, issues and labels, Dec 2026), with
// suggestions sized to the person's XP. Three bands; the person's own band is picked from their XP and they can
// look at the others. Every issue links to GitHub. The grouping of open issues into themes is this prototype's
// proposal; the XP per issue is a sample on the app's levels, by the issue's skill labels.
const { s } = useOnboarding()
const GH = 'https://github.com/endlessm/threadbare/issues/'
const mine = computed(() => XP_BANDS.find((b) => s.xp >= b.min && s.xp <= b.max) ?? XP_BANDS[0]!)
const pick = ref<string | null>(null)
const band = computed(() => XP_BANDS.find((b) => b.id === pick.value) ?? mine.value)
const COLUMNS = ['Now', 'Next', 'Later'] as const
const SAMPLE_XP = [0, 225, 640]
</script>

<template>
  <div class="flex flex-col gap-10">
    <!-- For you, by XP. -->
    <section class="flex flex-col gap-4" aria-labelledby="for-you">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div class="flex flex-col gap-1">
          <h2 id="for-you" class="text-lg text-highlighted">Good for you right now</h2>
          <p class="max-w-xl text-sm text-toned">Picked from Threadbare’s open issues for {{ s.signedIn ? `your ${s.xp} XP` : 'where you are' }}. {{ band.why }}</p>
        </div>
        <div class="flex flex-col items-end gap-1">
          <UTabs :model-value="band.id" :items="XP_BANDS.map((b) => ({ value: b.id, label: b.name }))" :content="false" size="sm" color="neutral" @update:model-value="(v) => (pick = String(v))" />
          <span class="text-xs text-muted">{{ band.range }}<template v-if="band.id === mine.id"> · your level</template></span>
        </div>
      </div>
      <ul class="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
        <li v-for="x in band.issues" :key="x.n">
          <a :href="GH + x.n" target="_blank" rel="noopener" class="group flex h-full flex-col gap-3 rounded-2xl bg-default p-4 no-underline ring-1 ring-default transition-colors duration-150 hover:bg-elevated/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none">
            <span class="flex items-center gap-2 text-xs text-muted">
              <UIcon name="i-lucide-github" class="size-4" />#{{ x.n }}
              <UBadge v-if="x.good" color="secondary" variant="soft" size="sm" label="good first issue" />
              <UIcon name="i-lucide-external-link" class="ms-auto size-4 text-dimmed group-hover:text-highlighted" />
            </span>
            <span class="text-sm leading-snug font-semibold text-highlighted">{{ x.title }}</span>
            <span class="mt-auto flex flex-wrap items-center gap-1.5">
              <XpReward v-for="l in x.labels" :key="l" :subdomain="l" :xp="0" size="xs" />
              <span class="ms-auto text-sm font-semibold whitespace-nowrap text-secondary tabular-nums">+{{ x.xp }} XP</span>
            </span>
          </a>
        </li>
      </ul>
      <div v-if="!s.signedIn" class="flex flex-wrap items-center gap-2 text-xs text-muted">
        <span>Prototype: try it as</span>
        <UButton v-for="v in SAMPLE_XP" :key="v" size="xs" color="neutral" variant="outline" :label="`${v} XP`" @click="(s.xp = v), (pick = null)" />
      </div>
    </section>

    <!-- What's being built. -->
    <section class="flex flex-col gap-4" aria-labelledby="roadmap">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <h2 id="roadmap" class="text-lg text-highlighted">What’s being built</h2>
        <UButton href="https://github.com/endlessm/threadbare/issues" target="_blank" color="neutral" variant="outline" size="sm" icon="i-lucide-github" label="All issues" trailing-icon="i-lucide-external-link" class="no-underline" />
      </div>
      <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div v-for="c in COLUMNS" :key="c" class="flex flex-col gap-3 rounded-2xl bg-elevated/60 p-3">
          <span class="flex items-center gap-2 px-1 pt-1 text-sm font-semibold text-highlighted">
            <span class="size-2.5 rounded-full" :class="c === 'Now' ? 'bg-primary' : c === 'Next' ? 'bg-secondary' : 'bg-inverted/40'" />{{ c }}
          </span>
          <UCard v-for="r in ROADMAP.filter((x) => x.when === c)" :key="r.title" :ui="{ body: 'flex flex-col gap-2 p-4 sm:p-4' }">
            <span class="flex items-center gap-2"><UIcon :name="r.icon" class="size-5 text-muted" /><span class="text-sm font-semibold text-highlighted">{{ r.title }}</span></span>
            <p class="text-xs text-toned">{{ r.body }}</p>
            <span class="flex flex-wrap gap-1">
              <a v-for="n in r.issues" :key="n" :href="GH + n" target="_blank" rel="noopener" class="rounded-md bg-elevated px-1.5 py-0.5 text-xs text-muted no-underline hover:text-highlighted">#{{ n }}</a>
            </span>
          </UCard>
        </div>
      </div>
    </section>
  </div>
</template>
