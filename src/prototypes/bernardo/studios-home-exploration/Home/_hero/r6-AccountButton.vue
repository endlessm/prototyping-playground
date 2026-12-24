<script setup lang="ts">
import { menuChoices } from './r4-copy'

// The top bar's main action, never still: it passes through the gradients of the hero's four choices, in the menu's
// order. The colours come from the choices themselves, so the button follows any change to them.
const ends = Object.fromEntries(
  menuChoices.flatMap(({ id, from, to }) => [
    [`--ab-${id}-from`, from],
    [`--ab-${id}-to`, to],
  ]),
)

// `label` and `size` are for the bars that show a shorter, smaller button.
withDefaults(defineProps<{ label?: string; size?: 'md' | 'lg' }>(), { label: 'Create free account', size: 'lg' })
</script>

<template>
  <UButton class="ab-button" color="primary" :size="size" :label="label" :style="ends" />
</template>

<style scoped>
/* Registered as colours, so the gradient itself can move from one pair to the next. */
@property --ab-from {
  syntax: '<color>';
  inherits: false;
  initial-value: #ff6900;
}

@property --ab-to {
  syntax: '<color>';
  inherits: false;
  initial-value: #ff6900;
}

.ab-button {
  --ab-from: var(--ab-play-from);
  --ab-to: var(--ab-play-to);
  background: linear-gradient(100deg in oklab, var(--ab-from), var(--ab-to));
  animation: ab-colours 10s linear infinite;
  transition: filter 0.15s ease;
}

.ab-button:active {
  filter: brightness(0.9);
}

@media (hover: hover) and (pointer: fine) {
  .ab-button:hover {
    filter: brightness(0.94);
  }

  .ab-button:active {
    filter: brightness(0.88);
  }
}

/* Each gradient rests for a second, then takes a second and a half to become the next. Orange to
   green and purple to rose go by bright colours between them: mixed directly, they turn olive and grey halfway. */
@keyframes ab-colours {
  0%,
  10%,
  100% {
    --ab-from: var(--ab-play-from);
    --ab-to: var(--ab-play-to);
  }

  25%,
  35% {
    --ab-from: var(--ab-learn-from);
    --ab-to: var(--ab-learn-to);
  }

  40% {
    --ab-from: #f5b000;
    --ab-to: #c5d62b;
  }

  45% {
    --ab-from: #74c21c;
    --ab-to: #4cc96a;
  }

  50%,
  60% {
    --ab-from: var(--ab-contribute-from);
    --ab-to: var(--ab-contribute-to);
  }

  75%,
  85% {
    --ab-from: var(--ab-teach-from);
    --ab-to: var(--ab-teach-to);
  }

  92.5% {
    --ab-from: #e12afb;
    --ab-to: #f6339a;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ab-button {
    animation: none;
  }
}
</style>
