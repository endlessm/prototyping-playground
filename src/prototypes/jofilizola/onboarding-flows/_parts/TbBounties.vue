<script setup lang="ts">
import { DOMAIN_TINT, TB_BOUNTIES } from './content'

// Threadbare bounties that pay in recognition, not money: a spotlight at Loom Lounge, credits, an invitation to play
// the next build or to an Endless event, a feature in the Storybook. Open to learners of any age, on Threadbare's
// own issues. The paid bounties live on the contributions site, for adults. Proposed: who picks and judges them is
// open.
const GH = 'https://github.com/endlessm/threadbare/issues/'
</script>

<template>
  <div class="flex flex-col gap-6">
    <div class="relative overflow-hidden rounded-2xl bg-stone-900 p-6 md:p-8">
      <div class="absolute -top-20 -right-10 size-72 rounded-full bg-secondary/30 blur-3xl" aria-hidden="true" />
      <div class="relative flex max-w-2xl flex-col gap-2">
        <UBadge color="secondary" variant="solid" label="Proposed" class="self-start" />
        <h2 class="text-lg text-white">Bounties that pay in the spotlight</h2>
        <p class="text-base text-stone-300">Make a piece of Threadbare and win a moment: your work shown live at Loom Lounge, your name in the credits, or an invitation to an event with us. Open to everyone, at any age.</p>
      </div>
    </div>
    <ul class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      <li v-for="b in TB_BOUNTIES" :key="b.issue">
        <UCard variant="bordered" class="h-full" :ui="{ body: 'flex h-full flex-col gap-4' }">
          <div class="flex items-center gap-3 rounded-xl p-3" :class="DOMAIN_TINT[b.domain].soft">
            <span class="flex size-10 flex-none items-center justify-center rounded-lg text-white" :class="DOMAIN_TINT[b.domain].dot"><UIcon :name="b.rewardIcon" class="size-5" /></span>
            <span class="text-sm leading-snug font-semibold" :class="DOMAIN_TINT[b.domain].ink">{{ b.reward }}</span>
          </div>
          <div class="flex flex-col gap-1">
            <span class="font-heading text-base font-semibold text-highlighted">{{ b.title }}</span>
            <p class="text-sm text-toned">{{ b.body }}</p>
          </div>
          <div class="mt-auto flex items-center justify-between gap-2">
            <span class="flex items-center gap-1.5 text-xs text-muted"><UIcon name="i-lucide-clock" class="size-3.5" />{{ b.left }} · <a :href="GH + b.issue" target="_blank" rel="noopener" class="text-muted no-underline hover:text-highlighted">#{{ b.issue }}</a></span>
            <UButton :href="GH + b.issue" target="_blank" size="sm" label="Take it on" trailing-icon="i-lucide-external-link" class="no-underline" />
          </div>
        </UCard>
      </li>
    </ul>
    <p class="text-sm text-muted">Over 18 and want to be paid? <ULink href="https://contributions.endlessstudios.com/" target="_blank" class="font-medium text-secondary">See paid bounties on the contributions site</ULink>.</p>
  </div>
</template>
