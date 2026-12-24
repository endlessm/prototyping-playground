<script setup lang="ts">
// The centred content column, for a KitSection with `bleed` that mixes full-width parts with contained ones.
</script>

<template>
  <div class="kit-contained">
    <slot />
  </div>
</template>

<style scoped>
.kit-contained {
  width: 100%;
  max-width: calc(1216px + var(--kit-gutter, 20px) * 2);
  margin-inline: auto;
  padding-inline: var(--kit-gutter, 20px);
}
</style>
