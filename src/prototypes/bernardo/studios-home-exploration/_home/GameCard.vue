<!-- A member's game as a card: its art, who makes it, then how far along it is or how to play it. -->
<script setup lang="ts">
import type { Game } from './world'

defineProps<{ game: Game }>()
</script>

<template>
  <UCard variant="bordered" class="overflow-hidden" :ui="{ body: 'p-0 sm:p-0' }">
    <div class="relative">
      <img :src="game.art" alt="" class="aspect-[16/10] w-full object-cover" />
      <UBadge v-if="game.mine" color="primary" variant="solid" size="sm" class="absolute left-3 top-3">
        Yours
      </UBadge>
    </div>
    <div class="flex flex-col gap-3 p-4">
      <div>
        <h3 class="truncate font-heading text-base font-semibold text-highlighted">{{ game.title }}</h3>
        <div class="mt-1 flex items-center gap-1.5">
          <UAvatar :src="game.by.face" :alt="game.by.name" size="2xs" />
          <span class="truncate text-sm text-muted">{{ game.by.name }} · {{ game.program }}</span>
        </div>
      </div>
      <div v-if="game.percent" class="flex items-center gap-3">
        <UProgress :model-value="game.percent" size="xs" class="flex-1" />
        <span class="shrink-0 text-xs text-muted">{{ game.step }}</span>
      </div>
      <div v-else class="flex items-center justify-between gap-3">
        <span class="flex items-center gap-1 text-xs text-muted">
          <UIcon name="i-lucide-gamepad-2" class="size-3.5" />{{ game.plays }} plays
        </span>
        <UButton size="xs" color="neutral" variant="outline" icon="i-lucide-play">{{ $t('play') }}</UButton>
      </div>
    </div>
  </UCard>
</template>
