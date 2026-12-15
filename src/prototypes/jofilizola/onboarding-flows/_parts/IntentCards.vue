<script setup lang="ts">
import { PrototypeLink } from '#studio/prototype'
import { HOME_INTENTS } from './data'
import { useOnboarding } from './useOnboarding'

// "What brings you here?": four compact cards (play, learn, teach, make), after SchoolAI's Assistants grid (Mobbin):
// a small tinted icon, the choice, one line, and the action under a hairline. Learn and Teach set the entry intent
// as a guest, before the wall. Tints: rose, cyan, orange, green (no purple outside admin views).
const { s } = useOnboarding()
const TINT = {
  play: 'bg-rose-50 text-rose-600',
  learn: 'bg-cyan-50 text-cyan-700',
  teach: 'bg-orange-50 text-orange-600',
  make: 'bg-green-50 text-green-700',
} as const
</script>

<template>
  <ul class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
    <li v-for="card in HOME_INTENTS" :key="card.id">
      <PrototypeLink :to="card.to" class="group block h-full rounded-xl no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" @click="card.persona && (s.intent = card.persona)">
        <UCard variant="bordered" class="h-full transition-colors duration-150 ease-out group-hover:bg-elevated/50 motion-reduce:transition-none" :ui="{ body: 'flex h-full flex-col gap-4' }">
          <div class="flex items-start gap-3">
            <span class="flex size-9 flex-none items-center justify-center rounded-md" :class="TINT[card.id]"><UIcon :name="card.icon" class="size-5" /></span>
            <div class="flex min-w-0 flex-col gap-1">
              <h3 class="text-base text-highlighted">{{ card.title }}</h3>
              <p class="text-sm text-muted">{{ card.body }}</p>
            </div>
          </div>
          <USeparator class="mt-auto" />
          <UButton as="span" size="sm" color="neutral" variant="outline" :label="card.cta" trailing-icon="i-lucide-arrow-right" class="self-end" />
        </UCard>
      </PrototypeLink>
    </li>
  </ul>
</template>
