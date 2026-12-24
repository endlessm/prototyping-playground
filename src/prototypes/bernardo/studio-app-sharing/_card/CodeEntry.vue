<script setup lang="ts">
import type { CodeBase, CodeTweak } from './model'

// Home's Access code part, as v03 has it (`current`) or as one of Claude's alternates of it: a base
// layout plus tweaks, so an alternate of an alternate keeps its parent's look.
withDefaults(defineProps<{ base?: CodeBase; tweaks?: CodeTweak[]; error?: boolean }>(), { base: 'current', tweaks: () => [] })
</script>

<template>
  <div class="flex flex-col gap-2" :class="tweaks.includes('tint') && 'rounded-xl bg-secondary-50 p-4 ring ring-secondary-200'">
    <div class="flex items-center gap-4">
      <UAvatar
        v-if="tweaks.includes('playful')"
        icon="i-lucide-ticket"
        size="xl"
        :ui="{ root: 'bg-primary-100', icon: 'text-primary-600' }"
      />
      <div class="min-w-0 flex-1">
        <div v-if="base === 'current'" class="flex items-start gap-2">
          <UFormField label="Access code" :error="error ? 'No cohort uses that code.' : undefined" class="flex-1">
            <UInput :model-value="error ? '7KQ-2N4' : undefined" placeholder="e.g. 7KQ-2M4" size="lg" class="w-full" />
          </UFormField>
          <UButton label="Join" size="lg" class="mt-6" />
        </div>
        <div v-else-if="base === 'boxes'" class="flex flex-col items-start gap-3">
          <span class="text-sm font-medium text-highlighted">Enter your code</span>
          <UPinInput :length="6" size="lg" placeholder="·" />
          <UButton label="Join" size="lg" />
        </div>
        <div v-else-if="base === 'card'" class="flex items-center gap-4 rounded-xl bg-default p-4 ring ring-default">
          <UAvatar icon="i-lucide-key-round" size="lg" :ui="{ root: 'bg-secondary-100', icon: 'text-secondary-600' }" />
          <div class="flex min-w-0 flex-1 flex-col gap-2">
            <span class="font-heading text-base font-semibold text-highlighted">Got a code?</span>
            <div class="flex gap-2">
              <UInput placeholder="7KQ-2M4" class="min-w-0 flex-1" />
              <UButton label="Join" />
            </div>
          </div>
        </div>
        <div v-else class="flex flex-col gap-2">
          <UInput placeholder="Type your code" size="xl" class="w-full" :ui="{ base: 'text-center tracking-widest' }" />
          <UButton label="Join" size="xl" block />
        </div>
      </div>
    </div>
    <span v-if="tweaks.includes('hint')" class="text-xs text-muted">Six letters and numbers. Your educator has it.</span>
  </div>
</template>
