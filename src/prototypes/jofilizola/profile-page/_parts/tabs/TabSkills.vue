<script setup lang="ts">
import { computed } from 'vue'
import SkillToken from '../SkillToken.vue'
import { domains, subdomains, type DomainKey } from '../data'
import { useProfile } from '../useProfile'

// The Skills tab (Figma 4833:15156) as the app builds it: TopSkillsCard's gradient through the top domains' 300
// colours, then each domain's SkillSubdomainItem rows, a level per 1,000 XP. TopSkillsCard and SkillSubdomainItem
// aren't copied yet, so these are approximations. Each domain applies its palette the way the app's getDomainStyle
// does, by pointing --ui-primary at it, so the UProgress inside takes the domain's colour (App conventions, "Skill
// domains"). Labels are the app's user_skills strings (Skills and recognition, "Choosing labels").
const p = useProfile()
const xp = (key: string) => p.persona.skills[key] ?? 0
const top = computed(() => [...subdomains].sort((a, b) => xp(b.key) - xp(a.key)).slice(0, 3).filter((s) => xp(s.key) > 0))
const COLOR: Record<DomainKey, string> = { game_design: 'cyan', art: 'purple', go_to_market: 'green', engineering: 'orange', management_and_production: 'rose' }
const gradient = computed(() => {
  const colors = top.value.map((s) => COLOR[s.domain])
  if (colors.length === 1) return `var(--color-${colors[0]}-300)`
  return `linear-gradient(to right, ${colors.map((c, i) => `var(--color-${c}-300) ${(i / (colors.length - 1)) * 100}%`).join(', ')})`
})
const domainStyle = (d: DomainKey) => ({ '--ui-primary': `var(--color-${COLOR[d]}-600)` })
const byDomain = computed(() => (Object.keys(domains) as DomainKey[]).map((d) => ({ key: d, skills: subdomains.filter((s) => s.domain === d) })))
</script>

<template>
  <div class="flex flex-col gap-8">
    <section v-if="top.length" class="flex flex-col gap-3">
      <h2 class="text-lg font-semibold text-highlighted">Top skills</h2>
      <div class="grid grid-cols-1 gap-3 rounded-2xl p-4 @xl:grid-cols-3" :style="{ background: gradient }">
        <div v-for="s in top" :key="s.key" class="flex flex-col items-center gap-1 rounded-xl bg-default p-5 text-center">
          <SkillToken :subdomain="s.key" :level="Math.floor(xp(s.key) / 1000)" size="lg" />
          <span class="mt-1 text-xs text-muted">{{ $t(`user_skills.domain.${s.domain}`) }}</span>
          <span class="text-sm font-semibold text-highlighted">{{ $t(`user_skills.subdomain.${s.key}`) }}</span>
        </div>
      </div>
    </section>

    <div class="grid grid-cols-1 gap-6 @2xl:grid-cols-2">
      <section v-for="d in byDomain" :key="d.key" class="flex flex-col gap-3" :style="domainStyle(d.key)">
        <h2 class="text-base font-semibold text-highlighted">{{ $t(`user_skills.domain.${d.key}`) }}</h2>
        <UCard :ui="{ body: 'p-0 sm:p-0' }">
          <div v-for="(s, i) in d.skills" :key="s.key">
            <USeparator v-if="i > 0" />
            <div class="flex flex-row gap-4 p-6 pt-4">
              <SkillToken class="flex-none self-end" :subdomain="s.key" :level="Math.floor(xp(s.key) / 1000)" size="md" />
              <div class="flex min-w-0 flex-auto flex-col gap-1.5 self-end">
                <h3 class="text-sm font-semibold text-highlighted">{{ $t(`user_skills.subdomain.${s.key}`) }}</h3>
                <UProgress :model-value="xp(s.key) % 1000" :max="1000" size="sm" aria-hidden="true" />
                <span class="text-xs font-medium text-muted tabular-nums">{{ $t('user_skills.progress', { xp: xp(s.key) % 1000, increment: 1000 }) }}</span>
              </div>
            </div>
          </div>
        </UCard>
      </section>
    </div>
  </div>
</template>
