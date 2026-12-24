<script setup lang="ts">
import { ref } from 'vue'

// English or Español, drawn only: choosing one marks it as chosen, and the page stays in English (Spanish copy is
// out of scope). Colours come from the footer around it.
const languages = [
  { id: 'en', label: 'English' },
  { id: 'es', label: 'Español', lang: 'es' },
] as const

const chosen = ref<'en' | 'es'>('en')
</script>

<template>
  <div class="ft-lang" role="group" aria-label="Language">
    <UIcon name="i-lucide-globe" class="ft-lang-icon" aria-hidden="true" />
    <button
      v-for="language in languages"
      :key="language.id"
      type="button"
      class="ft-lang-option"
      :lang="'lang' in language ? language.lang : undefined"
      :aria-pressed="chosen === language.id"
      @click="chosen = language.id"
    >
      {{ language.label }}
    </button>
  </div>
</template>

<style scoped>
.ft-lang {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border: 1px solid color-mix(in srgb, currentColor 22%, transparent);
  border-radius: 999px;
}

.ft-lang-icon {
  width: 16px;
  height: 16px;
  margin-inline: 6px 2px;
  opacity: 0.8;
}

.ft-lang-option {
  min-height: 28px;
  padding: 0 12px;
  border-radius: 999px;
  color: inherit;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 150ms ease;
}

.ft-lang-option:hover {
  background: color-mix(in srgb, currentColor 8%, transparent);
}

.ft-lang-option[aria-pressed='true'] {
  background: color-mix(in srgb, currentColor 16%, transparent);
  font-weight: 600;
}

.ft-lang-option:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}

@container kit-section (max-width: 639px) {
  .ft-lang-option {
    min-height: 44px;
    padding: 0 18px;
  }
}
</style>
