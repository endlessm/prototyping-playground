<script setup lang="ts">
import { computed } from 'vue'

// One action. primary: solid. ghost: no box until it is pointed at, for whatever sits beside a primary. link: words
// in a sentence or under a list. With `href` it opens a real place in a new tab; without one it goes nowhere yet.
const props = withDefaults(
  defineProps<{
    label: string
    kind?: 'primary' | 'ghost' | 'link'
    href?: string
    size?: 'md' | 'lg'
    icon?: string
  }>(),
  { kind: 'primary', href: undefined, size: 'lg', icon: undefined },
)

const target = computed(() =>
  props.href ? { to: props.href, target: '_blank', rel: 'noopener' } : { type: 'button' as const },
)
</script>

<template>
  <UButton
    v-bind="target"
    :color="kind === 'primary' ? 'primary' : 'neutral'"
    :variant="kind === 'primary' ? 'solid' : kind === 'ghost' ? 'ghost' : 'link'"
    :size="size === 'lg' ? 'xl' : 'md'"
    :icon="icon"
    :trailing-icon="href ? 'i-lucide-arrow-up-right' : undefined"
    class="k2-action"
    :class="[
      `k2-action-${kind}`,
      `k2-action-${size}`,
      kind === 'primary' ? 'hover:bg-[#b8350a] active:bg-[#9f2d00]' : '',
    ]"
    :style="kind === 'primary' ? { '--ui-primary': '#d03d0b' } : undefined"
  >
    {{ label }}
  </UButton>
</template>

<style scoped>
.k2-action {
  justify-content: center;
  transition:
    background-color 0.2s ease-out,
    transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}

.k2-action:active {
  transform: scale(0.98);
}

.k2-action-lg {
  min-height: 48px;
  padding-inline: 20px;
  font-size: 16px;
}

.k2-action-md {
  min-height: 40px;
}

.k2-action-ghost {
  color: #17181c;
}

/* Works on white and on any paper. */
.k2-action-ghost:hover {
  background-color: #17181c12;
}

.k2-action-link {
  min-height: 44px;
  padding-inline: 0;
  color: #17181c;
  text-decoration: underline;
  text-decoration-color: #17181c40;
  text-decoration-thickness: 1px;
  text-underline-offset: 5px;
}

.k2-action-link:hover {
  text-decoration-color: currentColor;
}

@media (prefers-reduced-motion: reduce) {
  .k2-action {
    transition: none;
  }
}
</style>
