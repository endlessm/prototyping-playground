<script setup lang="ts">
import type { FooterLink } from './links'

// One footer link to a real page, opened in a new tab. It takes its colour from the footer around it; on a phone it
// is at least 44px tall, so a thumb can hit it.
defineProps<{ link: FooterLink }>()
</script>

<template>
  <a class="ft-link" :href="link.href" target="_blank" rel="noopener">
    <slot>{{ link.label }}</slot>
    <span class="sr-only"> (opens in a new tab)</span>
  </a>
</template>

<style scoped>
.ft-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 28px;
  border-radius: 6px;
  color: inherit;
  text-decoration: none;
  text-underline-offset: 4px;
  transition: color 150ms ease;
}

.ft-link:hover {
  text-decoration: underline;
}

.ft-link:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 3px;
}

@container kit-section (max-width: 639px) {
  .ft-link {
    min-height: 44px;
  }
}
</style>
