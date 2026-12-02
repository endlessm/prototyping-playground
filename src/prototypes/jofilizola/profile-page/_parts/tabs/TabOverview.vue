<script setup lang="ts">
import { computed } from 'vue'
import BadgeCard from '../BadgeCard.vue'
import CertificateCard from '../CertificateCard.vue'
import MilestoneCard from '../MilestoneCard.vue'
import PersonaNote from '../PersonaNote.vue'
import SkillToken from '../SkillToken.vue'
import WorkCard from '../WorkCard.vue'
import { domains, gameRoleIcon, levelOrder, levels, educatorStageOrder, educatorStages, subdomains, type HeldCred } from '../data'
import { useProfile } from '../useProfile'

// Overview (Figma 4823:5260): a note on the persona, then (for the owner) the "profile evolution" ladder, top skills,
// latest certificates, latest badges and a taste of the portfolio.
const emit = defineEmits<{ go: [tab: string] }>()
const p = useProfile()
const person = p.persona
const xp = (k: string) => person.skills[k] ?? 0
const top = computed(() => [...subdomains].sort((a, b) => xp(b.key) - xp(a.key)).slice(0, 3).filter((s) => xp(s.key) > 0))
// Latest Certificates, by the Figma rules (Certificate Cards, 5460:36279): the latest program certificate with the
// latest two microcredentials beside it; with no certificate, an extra row of microcredentials; a microcredential not
// completed shows nearest to done first. Educators lead with their facilitator path.
const latestCert = computed(() => {
  const groups = p.certGroups.value
  return (person.track === 'educator' ? groups.find((g) => g.cert.kind === 'Facilitator path') : undefined) ?? groups[0]
})
const latestCreds = computed<HeldCred[]>(() => {
  const own = latestCert.value?.creds ?? []
  const rest = p.sortCreds(p.visibleCreds.value.filter((c) => !own.includes(c)))
  return [...own, ...rest].slice(0, latestCert.value ? 2 : 4)
})
const latestBadges = computed(() => person.badges.filter((b) => !b.locked).slice(0, 3))
const work = computed(() => p.work.filter((w) => p.isSelf.value || !w.privateToCohort).slice(0, 2))

const ladder = computed(() =>
  person.track === 'educator'
    ? educatorStageOrder.map((k) => educatorStages[k])
    : levelOrder.slice(0, 6).map((k) => levels[k]),
)
const at = computed(() => ladder.value.findIndex((s) => s.key === person.stage))
</script>

<template>
  <div class="flex flex-col gap-8">
    <PersonaNote />

    <UCard v-if="p.isSelf.value" as="section" :ui="{ body: 'flex flex-col gap-4' }">
      <div class="flex flex-wrap items-baseline justify-between gap-2">
        <h2 class="text-lg font-semibold text-highlighted">Your path</h2>
        <span class="text-xs text-muted">Only you see this</span>
      </div>
      <ol class="grid grid-cols-3 gap-2 sm:grid-cols-6" :class="{ 'sm:grid-cols-4': person.track === 'educator' }">
        <li v-for="(s, i) in ladder" :key="s.key" class="flex flex-col items-center gap-1.5 text-center">
          <span
            class="flex size-9 items-center justify-center rounded-full text-inverted"
            :class="i <= at ? s.fill : 'bg-accented text-dimmed'"
            :style="i === at ? { outline: `2px solid ${s.ring}`, outlineOffset: '3px' } : {}"
          >
            <UIcon :name="s.icon" class="size-4" />
          </span>
          <span class="text-xs leading-tight" :class="i === at ? 'font-semibold text-highlighted' : 'text-muted'">{{ s.label }}</span>
        </li>
      </ol>
      <div v-if="person.nextStep" class="flex flex-col gap-2 rounded-xl bg-elevated p-3">
        <div class="flex items-center justify-between gap-2 text-sm">
          <span class="text-sm"><span class="font-semibold text-highlighted">Next: {{ person.nextStep.label }}.</span> <span class="text-toned">{{ person.nextStep.detail }}</span></span>
        </div>
        <div class="flex items-center gap-3">
          <UProgress :model-value="Math.round(person.nextStep.progress * 100)" color="secondary" size="sm" class="flex-1" aria-hidden="true" />
          <span class="text-xs text-toned tabular-nums">{{ Math.round(person.nextStep.progress * 100) }}%</span>
        </div>
      </div>
    </UCard>

    <section v-if="top.length" class="flex flex-col gap-3">
      <div class="flex items-center justify-between"><h2 class="text-lg font-semibold text-highlighted">Top skills</h2><UButton variant="link" color="neutral" label="All skills" @click="emit('go', 'skills')" /></div>
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div v-for="s in top" :key="s.key" class="flex items-end gap-3">
          <SkillToken :subdomain="s.key" :level="Math.floor(xp(s.key) / 1000)" size="sm" />
          <div class="flex flex-col"><span class="text-xs text-muted">{{ domains[s.domain].label }}</span><span class="text-sm font-semibold text-highlighted">{{ s.label }}</span></div>
        </div>
      </div>
    </section>

    <section v-if="latestCert || latestCreds.length" class="flex flex-col gap-3">
      <div class="flex items-center justify-between"><h2 class="text-lg font-semibold text-highlighted">Latest certificates</h2><UButton variant="link" color="neutral" label="All certificates" @click="emit('go', 'credentials')" /></div>
      <div class="grid grid-cols-1 gap-6 @3xl:grid-cols-2">
        <CertificateCard v-if="latestCert" :cert="latestCert.cert" />
        <div class="flex flex-col gap-6" :class="{ '@3xl:col-span-2 @3xl:grid @3xl:grid-cols-2': !latestCert }">
          <MilestoneCard v-for="h in latestCreds" :key="h.id" :held="h" />
        </div>
      </div>
    </section>

    <section v-if="person.cohorts?.length" class="flex flex-col gap-3">
      <div class="flex items-center justify-between"><h2 class="text-lg font-semibold text-highlighted">Teaching now</h2><UButton variant="link" color="neutral" label="Teaching" @click="emit('go', 'teaching')" /></div>
      <div class="flex flex-wrap gap-2">
        <UBadge
          v-for="c in person.cohorts.filter((x) => x.status !== 'Finished')"
          :key="c.name"
          color="neutral"
          variant="outline"
          size="lg"
          :icon="c.role === 'Learning' ? 'i-lucide-book-open' : 'i-lucide-presentation'"
          :label="`${c.name} · ${c.role === 'Learning' ? 'learning' : c.role}`"
        />
      </div>
    </section>

    <section v-if="latestBadges.length" class="flex flex-col gap-3">
      <div class="flex items-center justify-between"><h2 class="text-lg font-semibold text-highlighted">Latest badges</h2><UButton variant="link" color="neutral" label="All badges" @click="emit('go', 'badges')" /></div>
      <div class="grid grid-cols-1 gap-6 @lg:grid-cols-2 @3xl:grid-cols-3">
        <BadgeCard v-for="(b, i) in latestBadges" :key="i" :badge="b" :size="120" />
      </div>
    </section>

    <section v-if="person.games.length" class="flex flex-col gap-3">
      <div class="flex items-center justify-between"><h2 class="text-lg font-semibold text-highlighted">Games</h2><UButton variant="link" color="neutral" label="All games" @click="emit('go', 'games')" /></div>
      <div class="flex flex-wrap gap-x-4 gap-y-2">
        <div v-for="g in person.games" :key="g.name" class="flex flex-wrap items-center gap-1.5">
          <UBadge color="neutral" variant="outline" size="lg" :avatar="{ src: g.image, alt: '' }" :label="g.name" />
          <UBadge v-for="r in g.roles" :key="r" color="neutral" variant="soft" :icon="gameRoleIcon[r]" :label="r" />
        </div>
      </div>
    </section>

    <section v-if="work.length" class="flex flex-col gap-3">
      <div class="flex items-center justify-between"><h2 class="text-lg font-semibold text-highlighted">From the portfolio</h2><UButton variant="link" color="neutral" label="Portfolio" @click="emit('go', 'portfolio')" /></div>
      <div class="grid grid-cols-1 gap-3 @2xl:grid-cols-2">
        <WorkCard v-for="w in work" :key="w.title" :work="w" compact />
      </div>
    </section>
  </div>
</template>
