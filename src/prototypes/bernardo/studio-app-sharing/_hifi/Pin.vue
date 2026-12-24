<script setup lang="ts">
// A comment pin, drawn as the studio's own: numbered, info blue, its tail at the bottom left. While
// Claude works on its comment (`busy`) it turns Claude's color and a ring spins around it.
defineProps<{ n: number; who: string; open?: boolean; busy?: boolean }>()
</script>

<template>
  <button
    type="button"
    class="absolute -start-6 -top-3.5 z-10 grid size-[26px] place-items-center rounded-full rounded-bl-sm text-xs font-semibold text-white shadow-md ring-2 ring-white transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none"
    :class="[busy ? 'bg-primary focus-visible:outline-primary' : 'bg-info focus-visible:outline-info', open && 'scale-110 ring-info/30']"
    :aria-label="busy ? `Comment ${n} by ${who}, Claude is working on it` : `Comment ${n} by ${who}`"
    :aria-expanded="open"
    :aria-busy="busy"
  >
    <span
      v-if="busy"
      class="pointer-events-none absolute -inset-[5px] animate-spin rounded-full border-2 border-primary border-t-transparent motion-reduce:animate-none"
      aria-hidden="true"
    />
    {{ n }}
  </button>
</template>
