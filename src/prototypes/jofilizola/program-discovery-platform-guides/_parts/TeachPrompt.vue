<script setup lang="ts">
import Tb from './Tb.vue'

// The prompt that invites an adult who isn't an educator yet to teach: an outline card with a neutral button, so the
// screen's one primary action stays its own. Learners under 18 never see it.
defineProps<{ eyebrow: string; title: string; text: string; label: string; size?: 'md' | 'lg'; stacked?: boolean }>()
defineEmits<{ open: [] }>()
</script>

<template>
  <UCard variant="outline" :ui="{ body: stacked ? 'flex flex-col gap-3' : 'flex flex-col gap-4 md:flex-row md:items-center md:justify-between' }">
    <div class="flex max-w-xl flex-col gap-2">
      <span class="text-xs font-semibold tracking-wide text-muted uppercase">{{ eyebrow }}</span>
      <h2 class="font-semibold text-highlighted" :class="size === 'lg' ? 'text-2xl' : 'text-xl'"><Tb :text="title" /></h2>
      <p class="text-toned" :class="size === 'lg' ? 'text-base' : 'text-sm'"><Tb :text="text" /></p>
    </div>
    <UButton
      color="neutral"
      variant="outline"
      :size="stacked ? 'md' : 'lg'"
      :label="label"
      trailing-icon="i-lucide-arrow-right"
      class="flex-none self-start"
      :class="stacked ? '' : 'md:self-center'"
      @click="$emit('open')"
    />
  </UCard>
</template>
