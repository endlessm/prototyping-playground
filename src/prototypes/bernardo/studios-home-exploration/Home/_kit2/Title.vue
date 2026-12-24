<script setup lang="ts">
import { useHeadingId } from '../_kit/heading'

// A section's heading in the second look: one solid ink, large and tight, with an optional line under it.
const props = withDefaults(
  defineProps<{
    title: string
    lede?: string
    align?: 'start' | 'center'
    level?: 1 | 2 | 3
    // display: the hero and the closing call. lg: every section. md: a quiet one.
    size?: 'display' | 'lg' | 'md'
    // A copy that only holds room and doesn't name the section.
    ghost?: boolean
  }>(),
  { lede: undefined, align: 'start', level: 2, size: 'lg', ghost: false },
)

const id = props.ghost ? undefined : useHeadingId()
</script>

<template>
  <header class="k2-heading" :class="[`k2-align-${align}`, `k2-size-${size}`]">
    <component :is="`h${level}`" :id="id" class="k2-title">{{ title }}</component>
    <p v-if="lede" class="k2-lede">{{ lede }}</p>
    <slot />
  </header>
</template>

<style scoped>
.k2-heading {
  display: grid;
  justify-items: start;
  gap: 16px;
}

.k2-align-center {
  justify-items: center;
  text-align: center;
}

.k2-title {
  max-width: 16em;
  margin: 0;
  color: #17181c;
  font-family: var(--font-heading);
  font-size: 34px;
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.06;
  word-spacing: 0.05em;
  text-wrap: balance;
}

.k2-size-md .k2-title {
  font-size: 28px;
  letter-spacing: -0.025em;
  line-height: 1.12;
}

.k2-size-display .k2-title {
  max-width: 13em;
  font-size: 46px;
  letter-spacing: -0.04em;
  line-height: 1;
}

.k2-lede {
  max-width: 34em;
  margin: 0;
  color: #434754;
  font-size: 17px;
  line-height: 1.5;
  text-wrap: pretty;
}

@container kit-section (min-width: 640px) {
  .k2-title {
    font-size: 46px;
  }

  .k2-size-md .k2-title {
    font-size: 34px;
  }

  .k2-size-display .k2-title {
    font-size: 64px;
  }

  .k2-lede {
    font-size: 19px;
  }
}

@container kit-section (min-width: 1024px) {
  .k2-heading {
    gap: 20px;
  }

  .k2-title {
    font-size: 60px;
    letter-spacing: -0.035em;
    line-height: 1.02;
  }

  .k2-size-md .k2-title {
    font-size: 40px;
    letter-spacing: -0.03em;
    line-height: 1.08;
  }

  .k2-size-display .k2-title {
    font-size: 88px;
    letter-spacing: -0.04em;
    line-height: 0.96;
  }

  .k2-lede {
    font-size: 20px;
  }
}
</style>
