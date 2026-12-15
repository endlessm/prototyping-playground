<script setup lang="ts">
import { ref } from 'vue'
import { REACTIONS, type Reaction } from './reactions'

// Proposed: Like becomes React (Joana, 15 Dec 2026). Hover (or focus) the button and six reactions spring up, one after
// another; each lifts and grows under the pointer. Picking one pops it into the button with a small burst of copies.
// A plain press gives the first reaction, or takes yours back. Motion is off for people who ask for less motion.
const picked = defineModel<Reaction | null>({ default: null })
const emit = defineEmits<{ react: [] }>()
const open = ref(false)
const burst = ref(0)
// Where each copy flies in the burst.
const SPARKS = [
  [-22, -26],
  [0, -34],
  [22, -26],
  [-28, -6],
  [28, -6],
  [0, -18],
]

function pick(r: Reaction) {
  picked.value = picked.value?.id === r.id ? null : r
  open.value = false
  if (picked.value) burst.value++
  emit('react')
}
const quick = () => (picked.value ? pick(picked.value) : pick(REACTIONS[0]!))
</script>

<template>
  <UPopover v-model:open="open" mode="hover" :open-delay="200" :close-delay="200" :content="{ side: 'top', align: 'start', sideOffset: 6 }" :ui="{ content: 'rounded-full p-1' }">
    <UButton size="sm" color="neutral" variant="ghost" class="relative" :aria-label="picked ? `${picked.label}. Select to remove your reaction` : 'React'" :aria-pressed="!!picked" @click="quick">
      <template #leading>
        <span class="relative flex size-5 items-center justify-center">
          <UIcon v-if="picked" :key="`e${burst}`" :name="picked.icon" class="pop size-5" :class="picked.ink" />
          <UIcon v-else name="i-lucide-smile-plus" class="size-5" />
          <template v-if="picked">
            <span
              v-for="([dx, dy], i) in SPARKS"
              :key="`s${burst}-${i}`"
              aria-hidden="true"
              class="spark pointer-events-none absolute flex"
              :class="picked.ink"
              :style="{ '--dx': `${dx}px`, '--dy': `${dy}px`, animationDelay: `${i * 15}ms` }"
            ><UIcon :name="picked.icon" class="size-3" /></span>
          </template>
        </span>
      </template>
      <span :class="picked ? ['font-semibold', picked.ink] : ''">{{ picked ? picked.label : 'React' }}</span>
    </UButton>

    <template #content>
      <div class="flex items-center gap-1" role="group" aria-label="Reactions">
        <UTooltip v-for="(r, i) in REACTIONS" :key="r.id" :text="r.label" :content="{ side: 'top' }">
          <button
            type="button"
            class="rise flex size-10 items-center justify-center rounded-full transition-transform duration-150 ease-out hover:-translate-y-1 hover:scale-125 focus-visible:-translate-y-1 focus-visible:scale-125 focus-visible:outline-2 focus-visible:outline-primary motion-reduce:transition-none"
            :class="[r.soft, r.ink, picked?.id === r.id ? 'ring-2 ring-current' : '']"
            :style="{ animationDelay: `${i * 35}ms` }"
            :aria-label="r.label"
            :aria-pressed="picked?.id === r.id"
            @click="pick(r)"
          >
            <UIcon :name="r.icon" class="size-5" />
          </button>
        </UTooltip>
      </div>
    </template>
  </UPopover>
</template>

<style scoped>
.pop {
  animation: pop 420ms cubic-bezier(0.34, 1.56, 0.64, 1);
}
.rise {
  animation: rise 260ms cubic-bezier(0.34, 1.56, 0.64, 1) both;
}
.spark {
  opacity: 0;
  animation: spark 560ms ease-out both;
}
@keyframes pop {
  0% {
    transform: scale(0.3);
  }
  55% {
    transform: scale(1.5) rotate(-12deg);
  }
  100% {
    transform: scale(1);
  }
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.4);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes spark {
  0% {
    opacity: 1;
    transform: translate(0, 0) scale(0.5);
  }
  100% {
    opacity: 0;
    transform: translate(var(--dx), var(--dy)) scale(1);
  }
}
@media (prefers-reduced-motion: reduce) {
  .pop,
  .rise,
  .spark {
    animation: none;
  }
  .spark {
    display: none;
  }
}
</style>
