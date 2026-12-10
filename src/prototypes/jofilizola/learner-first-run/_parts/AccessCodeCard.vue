<script setup lang="ts">
import { PROPOSED, pick } from './copy'

// The Access code card beside the welcome card, Proposed: the app's shared/AccessCode.vue rebuilt as a UCard, its
// title in the header, its line in the body and its button, Enter a code, as a neutral outline button.
defineEmits<{ open: [] }>()
const { locale } = useI18n()
const t = (s: { en: string; es: string }) => pick(s, locale.value)
</script>

<template>
  <UCard>
    <template #header>
      <h2 class="text-sm font-semibold text-highlighted">{{ t(PROPOSED.accessTitle) }}</h2>
    </template>
    <div class="flex flex-col gap-4">
      <p class="text-sm text-muted">{{ t(PROPOSED.accessText) }}</p>
      <UButton block color="neutral" variant="outline" :label="t(PROPOSED.enterCode)" @click="$emit('open')" />
    </div>
  </UCard>
</template>
