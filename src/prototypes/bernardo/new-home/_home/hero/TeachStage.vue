<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { sessions } from './content'
import { useCardVariant } from '../cards'

// Three classes under way: the learners take their seats, then each session's progress fills once.
const props = defineProps<{ still: boolean }>()

const begun = ref(props.still)
let timer: ReturnType<typeof setTimeout> | undefined
onMounted(() => (timer = setTimeout(() => (begun.value = true), 900)))
onBeforeUnmount(() => clearTimeout(timer))

const cards = useCardVariant()
</script>

<template>
  <ul class="classes">
    <li v-for="(session, index) in sessions" :key="session.title">
      <UCard :variant="cards" class="h-full" :ui="{ body: 'p-5 sm:p-6' }">
        <p class="text-sm text-muted">{{ session.program }}</p>
        <h3 class="mt-1 truncate text-lg font-semibold text-highlighted">{{ session.title }}</h3>
        <div class="my-7 flex gap-1.5" aria-hidden="true">
          <UAvatar
            v-for="(seat, place) in session.seats"
            :key="place"
            :text="seat"
            size="lg"
            class="seat"
            :ui="{ fallback: 'text-sm' }"
            :style="{ animationDelay: `${250 + index * 120 + place * 70}ms` }"
          />
        </div>
        <UProgress :model-value="begun ? session.progress : 0" size="sm" :aria-label="session.title" />
        <p class="mt-3 flex items-center gap-1.5 text-sm text-muted">
          <UIcon v-if="session.progress === 100" name="i-lucide-check" class="size-4 text-primary" />
          {{ session.count }}
        </p>
      </UCard>
    </li>
  </ul>
</template>

<style scoped>
.classes {
  display: grid;
  max-width: 440px;
  gap: 16px;
  margin-inline: auto;
}

.seat {
  animation: sit 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}

@keyframes sit {
  from {
    opacity: 0;
    transform: translateY(-14px) scale(0.6);
  }
}

@container hero (min-width: 900px) {
  .classes {
    max-width: none;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .seat {
    animation: none;
  }
}
</style>
