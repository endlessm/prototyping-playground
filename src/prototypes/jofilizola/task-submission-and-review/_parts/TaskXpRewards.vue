<script setup lang="ts">
import { computed } from 'vue'
import SkillToken from './SkillToken.vue'
import { domainStyle, rewardXp, type Reward } from './data'

// After the app's TaskXpRewards and TaskXpRewardCard (components/Task on dev at e09a4a7df), not yet in this system's
// copy, so an approximation: one card per subdomain in its domain's colour, with the app's token and the skills behind
// an info popover. A real heading with the total as a figure, the domain named above the subdomain, and the XP set as
// the card's figure. The domain colour is applied the app's way, by pointing the primary variables at the palette.
const props = defineProps<{ rewards: Reward[]; columns?: 1 | 2 }>()
const total = computed(() => props.rewards.reduce((sum, r) => sum + rewardXp(r), 0))
</script>

<template>
  <section class="flex flex-col gap-3" aria-labelledby="rewards-heading">
    <div class="flex items-baseline justify-between gap-3">
      <h3 id="rewards-heading" class="text-lg text-highlighted">Rewards</h3>
      <p class="inline-flex items-center gap-1 text-sm font-semibold whitespace-nowrap text-highlighted tabular-nums">
        <UIcon name="i-lucide-sparkles" class="size-4 text-primary" />{{ total }} XP total
      </p>
    </div>
    <div class="grid gap-3" :class="columns === 1 ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'">
      <UPopover v-for="r in rewards" :key="r.subdomain" mode="hover" :content="{ side: 'bottom', align: 'start' }">
        <div class="flex items-center gap-3 rounded-xl bg-(--ui-color-primary-50) p-2.5 pe-3" :style="domainStyle(r.domain)">
          <SkillToken :subdomain="r.subdomain" size="sm" />
          <div class="flex min-w-0 flex-1 flex-col">
            <p class="text-xs font-medium text-(--ui-color-primary-700)">{{ r.domain }}</p>
            <p class="text-sm leading-snug font-semibold text-highlighted">{{ r.name }}</p>
          </div>
          <div class="flex flex-none items-center gap-1">
            <p class="text-base font-bold whitespace-nowrap text-(--ui-color-primary-800) tabular-nums">+{{ rewardXp(r) }} XP</p>
            <UIcon name="i-lucide-info" class="size-4 text-(--ui-color-primary-500)" />
          </div>
        </div>
        <template #content>
          <div class="flex min-w-60 flex-col gap-2 p-3">
            <p class="text-xs font-semibold text-muted">{{ r.name }}</p>
            <div v-for="s in r.skills" :key="s.skill" class="flex justify-between gap-8">
              <p class="text-sm text-default">{{ s.skill }}</p>
              <p class="text-sm text-muted tabular-nums">+{{ s.xp }} XP</p>
            </div>
          </div>
        </template>
      </UPopover>
    </div>
  </section>
</template>
