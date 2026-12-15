<!-- The next events and the enrollment code, the two things the current home keeps in its right column. -->
<script setup lang="ts">
import { events } from './world'

defineProps<{ row?: boolean }>()
</script>

<template>
  <UCard variant="bordered">
    <div class="flex items-center justify-between gap-4">
      <h2 class="font-heading text-lg font-semibold text-highlighted">Upcoming events</h2>
      <UButton size="xs" color="neutral" variant="outline" icon="i-lucide-key-round">
        {{ $t('i_have_a_code') }}
      </UButton>
    </div>
    <ul class="mt-4 gap-3" :class="row ? 'grid grid-cols-3' : 'flex flex-col'">
      <li v-for="event in events" :key="event.title" class="flex items-center gap-3">
        <div class="flex size-11 shrink-0 flex-col items-center justify-center rounded-lg bg-elevated">
          <span class="text-[10px] font-semibold uppercase leading-none text-muted">{{ event.month }}</span>
          <span class="font-heading text-base font-semibold leading-tight text-highlighted">{{ event.day }}</span>
        </div>
        <div class="min-w-0">
          <p class="truncate text-sm font-medium text-default">{{ event.title }}</p>
          <p class="text-xs text-muted">{{ event.time }}</p>
        </div>
      </li>
    </ul>
  </UCard>
</template>
