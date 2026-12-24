<script setup lang="ts">
import { useSectionOnPage } from './page'

// A small link from one section down to another, shown only while that section is on the page (in the Site builder);
// alone in its own view, it draws nothing. It takes the color of the text around it.
const props = defineProps<{ section: string; label: string }>()
const { present, go } = useSectionOnPage(props.section)
</script>

<template>
  <button v-if="present" type="button" class="kit-down" @click="go">
    {{ label }}
    <UIcon name="i-lucide-arrow-down" class="kit-down-icon" aria-hidden="true" />
  </button>
</template>

<style scoped>
.kit-down {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 32px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: none;
  color: inherit;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 4px;
}

.kit-down:hover {
  text-decoration-thickness: 2px;
}

.kit-down:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 3px;
}

.kit-down-icon {
  width: 16px;
  height: 16px;
}

@container kit-section (max-width: 639px) {
  .kit-down {
    min-height: 44px;
  }
}
</style>
