<script setup lang="ts">
import { computed } from 'vue'
import BadgeCard from '../BadgeCard.vue'
import BadgeIcon from '../BadgeIcon.vue'
import { badgeFamilies, type BadgeFamily } from '../data'
import { useProfile } from '../useProfile'

// Contribution badges (Threadbare Contribution Badges, draft) and program badges, in the Figma Badge Card. The art is
// the Figma Badges component's six pieces; the families share them until each family gets its own. The owner can pin
// up to three on the cover, as the cover's slots do.
const p = useProfile()
const ORDER: BadgeFamily[] = ['canon', 'curated', 'library', 'remix', 'jamWinner', 'jamParticipant', 'program']
const withIndex = computed(() => p.persona.badges.map((b, i) => ({ b, i })).filter(({ b }) => p.isSelf.value || !b.locked))
const sections = computed(() => [
  { title: 'Contribution badges', items: withIndex.value.filter(({ b }) => b.family !== 'program') },
  { title: 'Program badges', items: withIndex.value.filter(({ b }) => b.family === 'program') },
].map((s) => ({ ...s, items: [...s.items].sort((x, y) => ORDER.indexOf(x.b.family) - ORDER.indexOf(y.b.family)) })))

function toggleFeature(i: number) {
  const f = p.featured.value
  p.featured.value = f.includes(i) ? f.filter((x) => x !== i) : f.length < 3 ? [...f, i] : f
}
</script>

<template>
  <div class="flex flex-col gap-8">
    <section v-for="s in sections" v-show="s.items.length" :key="s.title" class="flex flex-col gap-3">
      <h2 class="text-lg font-semibold text-highlighted">{{ s.title }}</h2>
      <div class="grid grid-cols-1 gap-6 @lg:grid-cols-2 @3xl:grid-cols-3">
        <BadgeCard v-for="{ b, i } in s.items" :key="i" :badge="b">
          <template #corner>
            <UTooltip v-if="p.isSelf.value && !b.locked" :text="p.featured.value.includes(i) ? 'On your cover' : 'Feature on your cover (up to 3)'">
              <UButton
                icon="i-lucide-pin"
                size="xs"
                :color="p.featured.value.includes(i) ? 'secondary' : 'neutral'"
                :variant="p.featured.value.includes(i) ? 'soft' : 'outline'"
                class="absolute end-3 top-3"
                :aria-label="p.featured.value.includes(i) ? 'Remove from cover' : 'Feature on cover'"
                :aria-pressed="p.featured.value.includes(i)"
                @click="toggleFeature(i)"
              />
            </UTooltip>
          </template>
        </BadgeCard>
      </div>
      <p v-if="p.isSelf.value && s.title === 'Contribution badges'" class="text-sm text-muted">
        <template v-for="x in s.items.filter(({ b }) => b.next)" :key="x.i">{{ x.b.title ?? badgeFamilies[x.b.family].label }}: next, {{ x.b.next }}. </template>
      </p>
    </section>
    <UCard v-if="!p.persona.badges.length" variant="soft" :ui="{ body: 'py-6 text-center' }"><p class="text-sm text-toned">No badges yet.</p></UCard>

    <UCard variant="soft">
    <details class="text-sm">
      <summary class="cursor-pointer text-sm font-medium text-highlighted">How contribution badges work</summary>
      <ul class="mt-3 flex flex-col gap-3">
        <li v-for="(f, key) in badgeFamilies" :key="key" class="flex items-start gap-3">
          <BadgeIcon :badge="{ family: key, detail: '' }" :size="36" />
          <span class="text-sm"><span class="font-medium text-highlighted">{{ f.label }}.</span> <span class="text-toned">{{ f.what }}</span><span v-if="f.tiers" class="text-muted"> Levels: {{ f.tiers.join(' → ') }}.</span></span>
        </li>
      </ul>
    </details>
    </UCard>
  </div>
</template>
