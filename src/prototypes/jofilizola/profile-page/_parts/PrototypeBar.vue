<script setup lang="ts">
import { computed } from 'vue'
import { usePrototypeArtifactHref } from '#studio/prototype'

// The prototype's own controls, not part of the product: back to all profiles, and a "Viewing as" switch that compares
// what the owner sees with what anyone else sees (the Figma file's "My own profile" and "Other people's profiles").
// It switches between two views of the same profile, so it's a UTabs, not page navigation.
const props = defineProps<{ viewer?: 'self' | 'public' }>()
const emit = defineEmits<{ 'update:viewer': [value: 'self' | 'public'] }>()
const href = usePrototypeArtifactHref()
const VIEWERS = [
  { label: 'Me', value: 'self' },
  { label: 'Someone else', value: 'public' },
]
const model = computed({
  get: () => props.viewer ?? 'self',
  set: (v: string | number) => emit('update:viewer', v === 'public' ? 'public' : 'self'),
})
</script>

<template>
  <div class="border-b border-default bg-default">
    <UContainer class="flex flex-wrap items-center justify-between gap-3 py-2">
      <div class="flex items-center gap-2">
        <UButton color="neutral" variant="ghost" size="sm" icon="i-lucide-arrow-left" label="All profiles" :to="href('Overview')" class="no-underline" />
        <UBadge color="neutral" variant="outline" size="sm" label="Prototype" />
      </div>
      <div v-if="viewer" class="flex items-center gap-2">
        <span class="hidden text-sm text-toned sm:inline">Viewing as</span>
        <UTabs v-model="model" :items="VIEWERS" :content="false" size="xs" color="neutral" aria-label="Who is looking" />
      </div>
    </UContainer>
  </div>
</template>
