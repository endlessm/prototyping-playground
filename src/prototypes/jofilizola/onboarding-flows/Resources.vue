<!-- @studio-id jatjdyyqhp99wz4v -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import { PrototypeLink } from '#studio/prototype'
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import Screen from './_parts/Screen.vue'
import { DOMAIN_TINT, RESOURCES, RESOURCE_KIND_ICON, type Domain, type Resource, type ResourceKind } from './_parts/content'
import { useOnboarding } from './_parts/useOnboarding'

// Resources: one library for building your own learning (Joana, 15 Dec 2026). What's inside the programs (every
// Explore workshop, every Core milestone, the GDD template, the facilitator guides) sits next to the best of the
// open web: videos, guides, free tools and asset libraries. Search, then narrow by kind, skill, level, language and
// where it comes from. Program items open that program; open items open in a new tab. Proposed: the app has no
// library today. The open-web picks are real and free; which belong here, and who keeps them current, is open.
const { s } = useOnboarding()
const q = ref('')
const kind = ref<ResourceKind | 'All'>('All')
const domain = ref<Domain | 'All'>('All')
const level = ref<Resource['level'] | 'All'>('All')
const where = ref<'All' | 'In a program' | 'Open'>('All')
const lang = ref<'All' | 'ES'>('All')

const KINDS = Object.keys(RESOURCE_KIND_ICON) as ResourceKind[]
const DOMAINS = Object.keys(DOMAIN_TINT) as Domain[]
const PROGRAM_ID: Record<string, string> = {
  'Core: Threadbare': 'core-threadbare',
  'Explore: Threadbare': 'explore-threadbare',
  'Explore: Godot': 'explore-godot',
  'Endless Access Facilitators': 'facilitators',
}
const count = (k: ResourceKind) => RESOURCES.filter((r) => r.kind === k).length

const shown = computed(() => {
  const needle = q.value.trim().toLowerCase()
  return RESOURCES.filter(
    (r) =>
      (kind.value === 'All' || r.kind === kind.value) &&
      (domain.value === 'All' || r.domain === domain.value || r.domain === 'All') &&
      (level.value === 'All' || r.level === level.value) &&
      (where.value === 'All' || (where.value === 'Open') === !r.program) &&
      (lang.value === 'All' || r.lang.includes('ES')) &&
      (!needle || `${r.title} ${r.source} ${r.program ?? ''}`.toLowerCase().includes(needle)),
  )
})
const active = computed(() => [kind.value, domain.value, level.value, where.value, lang.value].filter((x) => x !== 'All').length + (q.value ? 1 : 0))
function clear() {
  q.value = ''
  kind.value = 'All'
  domain.value = 'All'
  level.value = 'All'
  where.value = 'All'
  lang.value = 'All'
}
const tint = (r: Resource) => (r.domain === 'All' ? { soft: 'bg-elevated', ink: 'text-toned', dot: 'bg-inverted' } : DOMAIN_TINT[r.domain])
const PATHS = [
  { title: 'Make your first sprite', icon: 'i-lucide-brush', domain: 'Art' as Domain, steps: ['Lospec palettes', 'Piskel or Pixel Stitch', 'Workshop: Aesthetics & Visual Design'] },
  { title: 'Write your first quest', icon: 'i-lucide-feather', domain: 'Game Design' as Domain, steps: ['Whispering Well', 'StoryQuest GDD template', 'Twine'] },
  { title: 'Code your first mechanic', icon: 'i-lucide-code-xml', domain: 'Engineering' as Domain, steps: ['GDQuest: Learn GDScript', 'Godot docs: Your first 2D game', 'Godot in the browser'] },
]
</script>

<script lang="ts">
import { frame } from './_parts/useOnboarding'

export const system = frame()
</script>

<template>
  <Screen>
    <AppSimplePage>
      <div class="flex flex-col gap-10 pb-8">
        <header class="flex flex-col gap-4">
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-sm font-medium text-muted">{{ $t('resources') }}</span>
            <UBadge color="secondary" variant="soft" size="sm" label="Proposed" />
          </div>
          <h1 class="max-w-3xl text-3xl md:text-4xl text-highlighted">Learn anything you need to make your game.</h1>
          <p class="max-w-2xl text-lg text-toned">{{ RESOURCES.length }} free resources: everything from our programs, and the best videos, guides, tools and asset libraries on the web. Mix them into your own path.</p>
          <UInput v-model="q" size="xl" icon="i-lucide-search" placeholder="Try “pixel art”, “GDScript”, “music” or “playtest”" class="w-full max-w-2xl" aria-label="Search resources" />
        </header>

        <!-- Kinds, as big tiles: the quickest way in. -->
        <ul class="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-8">
          <li v-for="k in KINDS" :key="k">
            <button type="button" class="flex w-full flex-col items-start gap-3 rounded-xl p-4 text-left ring-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none" :class="kind === k ? 'bg-inverted text-inverted ring-inverted' : 'bg-default ring-default hover:bg-elevated/50'" :aria-pressed="kind === k" @click="kind = kind === k ? 'All' : k">
              <UIcon :name="RESOURCE_KIND_ICON[k]" class="size-6" />
              <span class="flex flex-col"><span class="text-sm font-semibold">{{ k }}</span><span class="text-xs opacity-70">{{ count(k) }}</span></span>
            </button>
          </li>
        </ul>

        <!-- Starter paths: three ready-made mixes. -->
        <section v-if="!active" class="flex flex-col gap-3" aria-labelledby="paths">
          <h2 id="paths" class="text-lg text-highlighted">Or start with a path</h2>
          <ul class="grid grid-cols-1 gap-3 md:grid-cols-3">
            <li v-for="pa in PATHS" :key="pa.title" class="flex flex-col gap-3 rounded-2xl p-5" :class="DOMAIN_TINT[pa.domain].soft">
              <span class="flex items-center gap-2"><span class="flex size-9 items-center justify-center rounded-lg text-white" :class="DOMAIN_TINT[pa.domain].dot"><UIcon :name="pa.icon" class="size-5" /></span><span class="font-heading text-base font-semibold text-highlighted">{{ pa.title }}</span></span>
              <ol class="flex flex-col gap-1.5">
                <li v-for="(st, i) in pa.steps" :key="st" class="flex items-center gap-2 text-sm text-default"><span class="text-xs font-semibold tabular-nums" :class="DOMAIN_TINT[pa.domain].ink">{{ i + 1 }}</span>{{ st }}</li>
              </ol>
            </li>
          </ul>
        </section>

        <div class="flex flex-col gap-6 lg:flex-row lg:items-start">
          <aside class="flex w-full flex-none flex-col gap-5 lg:sticky lg:top-8 lg:w-60" aria-label="Filters">
            <fieldset class="flex flex-col gap-1">
              <legend class="mb-1.5 text-sm font-semibold text-highlighted">Skill</legend>
              <UButton size="sm" color="neutral" :variant="domain === 'All' ? 'soft' : 'ghost'" label="All skills" class="justify-start" @click="domain = 'All'" />
              <UButton v-for="d in DOMAINS" :key="d" size="sm" color="neutral" :variant="domain === d ? 'soft' : 'ghost'" class="justify-start" :aria-pressed="domain === d" @click="domain = d">
                <span class="size-2.5 rounded-full" :class="DOMAIN_TINT[d].dot" />{{ d }}
              </UButton>
            </fieldset>
            <fieldset class="flex flex-col gap-1.5">
              <legend class="mb-1.5 text-sm font-semibold text-highlighted">Level</legend>
              <USelect v-model="level" :items="['All', 'Beginner', 'Intermediate', 'Advanced']" aria-label="Level" />
            </fieldset>
            <fieldset class="flex flex-col gap-1.5">
              <legend class="mb-1.5 text-sm font-semibold text-highlighted">From</legend>
              <URadioGroup v-model="where" :items="['All', 'In a program', 'Open']" size="sm" />
            </fieldset>
            <UCheckbox :model-value="lang === 'ES'" label="In Spanish too" @update:model-value="(v) => (lang = v ? 'ES' : 'All')" />
            <UButton v-if="active" color="neutral" variant="link" size="sm" icon="i-lucide-x" :label="`Clear ${active} filter${active > 1 ? 's' : ''}`" class="self-start px-0" @click="clear" />
          </aside>

          <section class="flex min-w-0 flex-1 flex-col gap-3" aria-labelledby="results">
            <h2 id="results" class="text-sm text-muted">{{ shown.length }} {{ shown.length === 1 ? 'resource' : 'resources' }}</h2>
            <ul v-if="shown.length" class="grid grid-cols-1 gap-3 md:grid-cols-2 2xl:grid-cols-3">
              <li v-for="r in shown" :key="r.title">
                <component
                  :is="r.program ? PrototypeLink : 'a'"
                  v-bind="r.program ? { to: 'Program' } : { href: r.url, target: '_blank', rel: 'noopener' }"
                  class="group flex h-full flex-col gap-3 rounded-2xl bg-default p-4 no-underline ring-1 ring-default transition-colors duration-150 hover:bg-elevated/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                  @click="r.program && PROGRAM_ID[r.program] && (s.programId = PROGRAM_ID[r.program]!)"
                >
                  <span class="flex items-start gap-3">
                    <span class="flex size-10 flex-none items-center justify-center rounded-lg" :class="[tint(r).soft, tint(r).ink]"><UIcon :name="RESOURCE_KIND_ICON[r.kind]" class="size-5" /></span>
                    <span class="flex min-w-0 flex-1 flex-col gap-0.5">
                      <span class="text-sm leading-snug font-semibold text-highlighted">{{ r.title }}</span>
                      <span class="text-xs text-muted">{{ r.source }}<template v-if="r.minutes"> · {{ r.minutes >= 60 ? `${Math.round(r.minutes / 60)} h` : `${r.minutes} min` }}</template></span>
                    </span>
                    <UIcon :name="r.program ? 'i-lucide-arrow-right' : 'i-lucide-external-link'" class="size-4 flex-none text-dimmed group-hover:text-highlighted" />
                  </span>
                  <span class="mt-auto flex flex-wrap items-center gap-1.5">
                    <UBadge v-if="r.program" color="secondary" variant="soft" size="sm" icon="i-lucide-graduation-cap" :label="r.program" />
                    <UBadge color="neutral" variant="outline" size="sm" :label="r.kind" />
                    <UBadge color="neutral" variant="outline" size="sm" :label="r.level" />
                    <UBadge v-if="r.lang.includes('ES')" color="neutral" variant="outline" size="sm" label="EN · ES" />
                  </span>
                </component>
              </li>
            </ul>
            <UCard v-else variant="soft" :ui="{ body: 'flex flex-col items-center gap-2 py-8' }">
              <p class="text-center text-sm text-muted">Nothing matches yet. Try fewer filters.</p>
              <UButton color="neutral" variant="link" size="sm" label="Clear all" @click="clear" />
            </UCard>
          </section>
        </div>
      </div>
    </AppSimplePage>
  </Screen>
</template>
