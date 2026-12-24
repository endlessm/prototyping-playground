<script setup lang="ts">
import { computed } from 'vue'
import type { KitActionSpec } from './actions'

// One action of the page. Primary is the deep orange that passes WCAG AA with white text; secondary is outlined;
// link is plain text. With `href` it opens in a new tab (Threadbare, the tools, partner pages); without one it goes
// nowhere yet, as account actions do.
const props = withDefaults(
  defineProps<KitActionSpec & { size?: 'md' | 'lg' | 'xl'; block?: boolean }>(),
  { kind: 'primary', icon: undefined, trailingIcon: undefined, href: undefined, size: 'lg', block: false },
)

const look = computed(() => {
  if (props.kind === 'primary')
    return {
      color: 'primary' as const,
      variant: 'solid' as const,
      class: 'kit-action-primary hover:bg-[#b8350a] active:bg-[#9f2d00]',
    }
  if (props.kind === 'secondary')
    return { color: 'neutral' as const, variant: 'outline' as const, class: '' }
  return { color: 'neutral' as const, variant: 'link' as const, class: 'px-0' }
})

const external = computed(() =>
  props.href ? { to: props.href, target: '_blank', rel: 'noopener' } : { type: 'button' as const },
)
</script>

<template>
  <UButton
    v-bind="external"
    :color="look.color"
    :variant="look.variant"
    :size="size"
    :block="block"
    :icon="icon"
    :trailing-icon="trailingIcon ?? (href ? 'i-lucide-arrow-up-right' : undefined)"
    :class="['kit-action', look.class]"
    :style="kind === 'primary' ? { '--ui-primary': '#d03d0b' } : undefined"
  >
    {{ label }}
  </UButton>
</template>

<style scoped>
/* A thumb's height on a phone-width section, whatever the size asked for. */
@container kit-section (max-width: 639px) {
  .kit-action {
    min-height: 44px;
  }
}
</style>
