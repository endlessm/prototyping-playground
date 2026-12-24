<!-- @studio-id 05s0hgqvjvee283h -->
<!-- The wheel: one very large paper disc carries the 13 origami pieces on its rim and turns one skill at a time to the top, where the piece is largest and its name, domain and what you make are set big under it; the disc takes that domain's colour. -->
<script setup lang="ts">
import Sheet from '../_kit2/Sheet.vue'
import Title from '../_kit2/Title.vue'
import Wheel from '../_learning-path/r2-v07-Wheel.vue'
import { lede, title } from '../_learning-path/r2-skills'
</script>

<template>
  <Sheet bleed>
    <div class="lp7-column">
      <Title :title="title" :lede="lede" class="lp7-title" />
    </div>
    <Wheel class="lp7-wheel" />
  </Sheet>
</template>

<style scoped>
.lp7-column {
  width: 100%;
  max-width: calc(1216px + var(--kit-gutter) * 2);
  margin-inline: auto;
  padding-inline: var(--kit-gutter);
}

/* Bernardo's subtitle on one line on desktop. */
.lp7-title :deep(.k2-lede) {
  max-width: 40em;
}

/* The disc runs on past the section's foot, so it reads as one large round sheet rather than a cut shape. */
.lp7-wheel {
  margin-top: 8px;
  margin-bottom: calc(var(--kit-space) * -1);
}

@container kit-section (min-width: 640px) {
  .lp7-wheel {
    margin-top: 24px;
  }
}
</style>
