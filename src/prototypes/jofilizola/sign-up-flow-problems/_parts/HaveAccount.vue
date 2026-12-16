<script setup lang="ts">
import { AFTER, pick, type L } from './copy'

// "Already have an account? Log in", on every sign-up page and the verify page. The link emits go.
defineEmits<{ go: [] }>()
const { locale } = useI18n()
const t = (s: L) => pick(s, locale.value)
</script>

<template>
  <span>
    {{ t(AFTER.haveAccount) }}
    <ULink to="#" class="font-medium text-secondary" @click.prevent="$emit('go')">{{ t(AFTER.haveAccountLink) }}</ULink>
  </span>
</template>
