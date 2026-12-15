<!-- A member's game as one line of a list: small art, who makes it, then progress or plays. -->
<script setup lang="ts">
import type { Game } from './world'

defineProps<{ game: Game }>()
</script>

<template>
  <li class="flex items-center gap-3 px-4 py-3">
    <img :src="game.art" alt="" class="size-11 shrink-0 rounded-lg object-cover" />
    <div class="min-w-0 flex-1">
      <p class="flex items-center gap-2 truncate text-sm font-semibold text-highlighted">
        {{ game.title }}
        <UBadge v-if="game.mine" color="primary" variant="soft" size="sm">Yours</UBadge>
      </p>
      <p class="truncate text-xs text-muted">{{ game.by.name }} · {{ game.program }}</p>
    </div>
    <div v-if="game.percent" class="flex w-20 shrink-0 flex-col items-end gap-1">
      <span class="text-xs text-muted">{{ game.percent }}%</span>
      <UProgress :model-value="game.percent" size="xs" />
    </div>
    <UButton v-else size="xs" color="neutral" variant="outline" icon="i-lucide-play" class="shrink-0">
      {{ game.plays }}
    </UButton>
  </li>
</template>
