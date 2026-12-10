<script setup lang="ts">
import { computed } from 'vue'
import { CELEBRATION } from './data'
import { useOnboarding } from './useOnboarding'

// The completion state, fired at 100%: the first win is the last checklist item. Per-persona copy, then the home
// mirror leaves. For a young learner in an open cohort, the next step is the boundary: publishing outward, with
// consent riding the ramp instead of blocking it. The header is visually hidden but keeps the dialog's name.
const open = defineModel<boolean>('open', { required: true })
const emit = defineEmits<{ done: [] }>()
const { s } = useOnboarding()
const copy = computed(() => (s.flow ? CELEBRATION[s.flow] : CELEBRATION.open))
const PIECES = Array.from({ length: 18 }, (_, i) => i)
const PIECE = ['bg-primary', 'bg-secondary', 'bg-kids']
function close() {
  s.celebrated = true
  emit('done')
  open.value = false
}
</script>

<template>
  <UModal v-model:open="open" :title="copy.title" :description="copy.body" :dismissible="false" :close="false" :ui="{ header: 'sr-only', content: 'overflow-hidden' }">
    <template #body>
      <div class="relative flex flex-col items-center gap-4 px-4 pt-8 pb-2 text-center">
        <span
          v-for="i in PIECES"
          :key="i"
          class="confetti absolute -top-4 size-2 rounded-sm motion-reduce:hidden"
          :class="PIECE[i % 3]"
          :style="{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 6) * 90}ms` }"
          aria-hidden="true"
        />
        <span class="flex size-16 items-center justify-center rounded-full bg-elevated"><UIcon name="i-lucide-trophy" class="size-8 text-primary" /></span>
        <span class="text-xs font-semibold text-secondary uppercase">Onboarding complete</span>
        <p class="font-heading text-3xl font-semibold text-highlighted">{{ copy.title }}</p>
        <p class="text-base text-default">{{ copy.body }}</p>
        <UButton size="lg" label="Keep going" trailing-icon="i-lucide-arrow-right" class="mt-2" @click="close" />
      </div>
    </template>
  </UModal>
</template>

<style scoped>
/* A one-off burst on the dialog's surface; ease-out, transform and opacity only. Reduced motion hides it. */
.confetti {
  animation: fall 1.4s cubic-bezier(0.2, 0.7, 0.4, 1) both;
}
@keyframes fall {
  from {
    transform: translateY(0) rotate(0deg);
    opacity: 1;
  }
  to {
    transform: translateY(260px) rotate(320deg);
    opacity: 0;
  }
}
</style>
