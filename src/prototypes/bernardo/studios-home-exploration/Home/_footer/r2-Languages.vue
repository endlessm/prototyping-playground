<script setup lang="ts">
// English and Español as plain words, with English marked as the page's language. Nothing to press: the page has no
// Spanish copy yet, so a switch would promise a change that never happens.
</script>

<template>
  <p class="ft-langs">
    <span class="sr-only">Language: </span>
    <span class="ft-langs-current" aria-current="true">English</span>
    <span class="ft-langs-dot" aria-hidden="true">·</span>
    <span lang="es">Español</span>
  </p>
</template>

<style scoped>
.ft-langs {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0;
}

.ft-langs-current {
  font-weight: 700;
}

.ft-langs-dot {
  opacity: 0.75;
}
</style>
