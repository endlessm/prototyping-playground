<script setup lang="ts">
import mark from '~/assets/images/Icons/namelessLogo.svg'

// The platform's name with the Endless mark. `by` adds the studio under it.
withDefaults(defineProps<{ by?: boolean; size?: 'sm' | 'md' }>(), { by: true, size: 'sm' })
</script>

<template>
  <span class="k2-wordmark" :class="`k2-wordmark-${size}`">
    <img :src="mark" alt="" class="k2-wordmark-mark" />
    <span class="k2-wordmark-words">
      <span class="k2-wordmark-name">The Workshop</span>
      <span v-if="by" class="k2-wordmark-by">by Endless Studios</span>
    </span>
  </span>
</template>

<style scoped>
.k2-wordmark {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: #17181c;
  white-space: nowrap;
}

.k2-wordmark-mark {
  width: 34px;
  height: auto;
}

.k2-wordmark-words {
  display: grid;
}

.k2-wordmark-name {
  font-family: var(--font-heading);
  font-size: 17px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.15;
}

.k2-wordmark-by {
  color: #626777;
  font-size: 12px;
  line-height: 1.25;
}

.k2-wordmark-md .k2-wordmark-mark {
  width: 48px;
}

.k2-wordmark-md .k2-wordmark-name {
  font-size: 24px;
}

.k2-wordmark-md .k2-wordmark-by {
  font-size: 14px;
}
</style>
