<script setup lang="ts">
import { AFTER, pick, type L } from './copy'

// The line After adds to every sign-up page, and to the verify page.
const { locale } = useI18n()
const t = (s: L) => pick(s, locale.value)
</script>

<template>
  <span>
    {{ t(AFTER.haveAccount) }}
    <ULink to="#" class="font-medium text-secondary">{{ t(AFTER.haveAccountLink) }}</ULink>
  </span>
</template>
