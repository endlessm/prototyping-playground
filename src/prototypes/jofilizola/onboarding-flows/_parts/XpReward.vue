<script setup lang="ts">
import { computed } from 'vue'
import { DOMAIN_TINT, SUBDOMAIN, SUBDOMAIN_ICON } from './content'

// One XP reward, after the app's TaskXpRewardCard (not in this system's copy, so an approximation, as in Task
// Submission and Review): the subdomain's icon on its domain's colour, the domain over the subdomain, and the XP.
// `size="xs"` is the task card's inline chip ("+ N XP" with a token).
const props = withDefaults(defineProps<{ subdomain: string; xp: number; size?: 'xs' | 'md' }>(), { size: 'md' })
const domain = computed(() => SUBDOMAIN[props.subdomain] ?? 'Game Design')
const tint = computed(() => DOMAIN_TINT[domain.value])
</script>

<template>
  <span v-if="size === 'xs'" class="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-xs font-medium" :class="[tint.soft, tint.ink]" :title="xp ? `${subdomain} · +${xp} XP` : subdomain">
    <UIcon :name="SUBDOMAIN_ICON[subdomain] ?? 'i-lucide-sparkles'" class="size-3.5" />{{ subdomain }}
  </span>
  <div v-else class="flex items-center gap-3 rounded-xl p-2.5 pe-3" :class="tint.soft">
    <span class="flex size-10 flex-none items-center justify-center rounded-lg text-white" :class="tint.dot"><UIcon :name="SUBDOMAIN_ICON[subdomain] ?? 'i-lucide-sparkles'" class="size-5" /></span>
    <span class="flex min-w-0 flex-1 flex-col">
      <span class="text-xs font-medium" :class="tint.ink">{{ domain }}</span>
      <span class="text-sm leading-snug font-semibold text-highlighted">{{ subdomain }}</span>
    </span>
    <span class="text-base font-bold whitespace-nowrap tabular-nums" :class="tint.ink">+{{ xp }} XP</span>
  </div>
</template>
