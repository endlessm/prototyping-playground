<script setup lang="ts">
import { useHeadingId } from './heading'
import { brand } from './tokens'

// A section's heading: an optional small label above, the title in the system's heading font, an optional
// highlighted end of the title, and an optional line below. Sizes follow the section's width.
const props = withDefaults(
  defineProps<{
    title: string
    // Words after the title, painted in the page's orange gradient, as v05's second line.
    highlight?: string
    // Put the highlight on its own line.
    breakHighlight?: boolean
    eyebrow?: string
    lede?: string
    align?: 'start' | 'center'
    // h2 for a section; h1 only for the hero.
    level?: 1 | 2 | 3
    size?: 'md' | 'lg' | 'xl'
    // A hidden copy that only holds room (a hero keeping the height of its tallest words): it doesn't name the
    // section.
    ghost?: boolean
  }>(),
  {
    highlight: undefined,
    breakHighlight: false,
    eyebrow: undefined,
    lede: undefined,
    align: 'start',
    level: 2,
    size: 'lg',
    ghost: false,
  },
)

const id = props.ghost ? undefined : useHeadingId()
</script>

<template>
  <header class="kit-heading" :class="[`kit-align-${align}`, `kit-size-${size}`]">
    <p v-if="eyebrow" class="kit-eyebrow">{{ eyebrow }}</p>
    <component :is="`h${level}`" :id="id" class="kit-title">
      {{ title.trimEnd() }}<template v-if="highlight"
        ><br v-if="breakHighlight" /><template v-else>{{ ' ' }}</template
        ><span class="kit-highlight" :style="{ backgroundImage: brand.highlight }">{{
          highlight
        }}</span></template
      >
    </component>
    <p v-if="lede" class="kit-lede">{{ lede }}</p>
    <slot />
  </header>
</template>

<style scoped>
.kit-heading {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 760px;
}

.kit-align-center {
  align-items: center;
  margin-inline: auto;
  text-align: center;
}

.kit-eyebrow {
  margin: 0;
  color: var(--ui-text-muted);
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
}

.kit-title {
  margin: 0;
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-weight: 800;
  letter-spacing: -0.02em;
  text-wrap: balance;
}

.kit-size-md .kit-title {
  font-size: 26px;
  line-height: 1.15;
}

.kit-size-lg .kit-title {
  font-size: 30px;
  line-height: 1.12;
}

.kit-size-xl .kit-title {
  font-size: 36px;
  line-height: 1.08;
}

.kit-highlight {
  background-clip: text;
  color: transparent;
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
}

.kit-lede {
  max-width: 600px;
  margin: 4px 0 0;
  color: var(--ui-text-muted);
  font-size: 17px;
  line-height: 1.55;
  text-wrap: pretty;
}

@container kit-section (min-width: 640px) {
  .kit-size-md .kit-title {
    font-size: 30px;
  }

  .kit-size-lg .kit-title {
    font-size: 38px;
  }

  .kit-size-xl .kit-title {
    font-size: 48px;
  }

  .kit-lede {
    font-size: 18px;
  }
}

@container kit-section (min-width: 1024px) {
  .kit-size-md .kit-title {
    font-size: 32px;
  }

  .kit-size-lg .kit-title {
    font-size: 44px;
  }

  .kit-size-xl .kit-title {
    font-size: 56px;
  }
}
</style>
