<script setup lang="ts">
import { PrototypeLink } from '#studio/prototype'
import { INTENTS } from './data'
import { useOnboarding } from './useOnboarding'

// "What brings you here?" (guest intent component). A card tap creates entry context as a guest, before the wall,
// and navigates (the MVP behaviour): learners to the programs for learners, educators to training, contributors to the
// contribution page. When they later commit and hit the wall, intent is already known. Each card is one link.
const { s } = useOnboarding()
</script>

<template>
  <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
    <PrototypeLink
      v-for="card in INTENTS"
      :key="card.id"
      :to="card.to"
      class="group block rounded-2xl no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      @click="s.intent = card.id"
    >
      <UCard variant="bordered" class="h-full overflow-hidden transition-colors duration-150 ease-out group-hover:bg-elevated/50 motion-reduce:transition-none" :ui="{ header: 'p-0 sm:p-0', body: 'p-4 sm:p-4' }">
        <template #header>
          <img :src="card.art" alt="" class="h-24 w-full object-cover object-bottom [image-rendering:pixelated]" />
        </template>
        <div class="flex items-start gap-3">
          <span class="flex flex-1 flex-col gap-1">
            <span class="font-heading text-lg leading-6 font-semibold text-highlighted">{{ card.title }}</span>
            <span class="text-sm text-muted">{{ card.body }}</span>
          </span>
          <UIcon name="i-lucide-arrow-right" class="mt-1 size-5 flex-none text-primary transition-transform duration-150 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
        </div>
      </UCard>
    </PrototypeLink>
  </div>
</template>
