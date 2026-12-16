<script setup lang="ts">
import { computed } from 'vue'
import { PrototypeLink } from '#studio/prototype'
import Tb from './Tb.vue'
import asuLogo from './asu-logo.png'
import { guideOf, programArt, programStatusOf, type Program } from './programs'
import { programStatusColor } from './status'

// Copied from Program Discovery (platform guides); here a card without `to` is a button (a program you join with a
// code). The catalogue card, from the Figma redesign (Programs — Guest, 65:5785): the program's name, then what you'll make,
// the time, its tags and the credential, with the ASU mark when it earns an ASU microcredential. A bordered UCard in a
// grid (Card, "Bordered"), one link around its content (app conventions, "Clickable rows and cards"), with a Threadbare
// scene on top.
const props = defineProps<{ program: Program; to?: string }>()
const emit = defineEmits<{ open: [] }>()
const p = computed(() => props.program)
const g = computed(() => guideOf(props.program))
const art = computed(() => programArt(props.program))
const status = computed(() => programStatusOf(props.program))

/** Card E's tags, as set per program in the Figma redesign, as soft badges. */
type Tag = 'godot' | 'endstar' | 'various' | 'ai' | 'educators'
const tagLabel: Record<Tag, string> = {
  godot: 'Godot',
  endstar: 'Endstar',
  various: 'Various tools',
  ai: 'AI tools',
  educators: 'For educators',
}
const tagsById: Record<string, Tag[]> = {
  'explore-threadbare': ['various'],
  'explore-godot': ['godot', 'various'],
  'explorers-mastery-track': ['ai', 'endstar'],
  'explore-fairytales': ['ai'],
  'core-threadbare': ['godot', 'various'],
  'more-threadbare': ['godot', 'various'],
  'endless-access-facilitators': ['godot', 'various', 'educators'],
  fellowship: ['ai'],
}
const tags = computed(() => tagsById[p.value.id] ?? [])
/** Card E's time line, in the Figma redesign's words where it gives them. */
const metaById: Record<string, string> = {
  'explore-threadbare': '13 independent sessions',
  'explore-godot': '10 hours',
  'explorers-mastery-track': 'One programme phase · Live cohort',
  'core-threadbare': '18 sessions · Live cohort or Self-paced',
  'more-threadbare': '6 milestones · 12+ h · Mentor guided',
  'endless-access-facilitators': 'A playbook per program · Self-paced',
}

const earns = computed(() => {
  const c = g.value.credentials
  if (c.includes('ASU microcredential') && c.includes('Certificate of Completion')) return 'Certificate + ASU microcredential'
  if (c.includes('ASU microcredential')) return 'ASU microcredential'
  if (c.includes('Certificate of Completion')) return 'Certificate of Completion'
  return 'XP for every task'
})
const time = computed(() => (g.value.hours === '—' || g.value.hours === 'Self-paced' ? g.value.sessions : `${g.value.sessions} · ${g.value.hours}`))
const cardMeta = computed(() => metaById[p.value.id] ?? `${time.value} · ${p.value.formats.join(' or ')}`)
</script>

<template>
  <component
    :is="to ? PrototypeLink : 'button'"
    v-bind="to ? { to } : { type: 'button' }"
    class="group block h-full w-full rounded-2xl text-left no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
    @click="emit('open')"
  >
    <UCard
      variant="bordered"
      class="h-full overflow-hidden transition-colors group-hover:bg-elevated/50 motion-reduce:transition-none"
      :ui="{ body: 'flex h-full flex-col p-0 sm:p-0' }"
    >
      <div class="relative aspect-[16/9] flex-none overflow-hidden bg-elevated">
        <img
          v-if="art"
          :src="art.src"
          alt=""
          class="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
          :class="art.pixel ? '[image-rendering:pixelated]' : ''"
          :style="{ objectPosition: art.position }"
        />
        <UIcon v-else :name="program.icon" class="absolute inset-0 m-auto size-10 text-dimmed" />
      </div>
      <div class="flex flex-1 flex-col gap-1 p-4">
        <div class="flex items-start justify-between gap-3">
          <p class="text-sm text-muted"><Tb :text="program.en.name" /></p>
          <UBadge v-if="status !== 'inprogress'" :color="programStatusColor(status)" variant="soft" size="sm" label="In development" class="flex-none" />
          <UBadge v-else-if="program.sample" color="neutral" variant="outline" size="sm" label="Sample details" class="flex-none" />
        </div>
        <h3 class="text-base text-highlighted"><Tb :text="g.makes" /></h3>
        <p class="pb-2 text-xs text-muted">{{ cardMeta }}</p>
        <ul v-if="tags.length" class="flex flex-wrap gap-1.5">
          <li v-for="tag in tags" :key="tag">
            <UBadge color="neutral" :variant="tag === 'educators' ? 'outline' : 'soft'" size="sm" :label="tagLabel[tag]" />
          </li>
        </ul>
        <div class="mt-auto flex items-center gap-2 border-t border-default pt-3">
          <template v-if="g.asu">
            <img :src="asuLogo" alt="Arizona State University" class="h-7 w-12 flex-none object-contain" />
            <span class="flex min-w-0 flex-1 flex-col">
              <span class="text-sm font-medium text-highlighted">ASU microcredential</span>
              <span class="truncate text-sm text-muted">{{ g.asu }}</span>
            </span>
          </template>
          <template v-else>
            <UIcon name="i-lucide-award" class="size-5 flex-none text-primary" />
            <span class="min-w-0 flex-1 text-sm font-medium text-highlighted">{{ earns }}</span>
          </template>
        </div>
      </div>
    </UCard>
  </component>
</template>
