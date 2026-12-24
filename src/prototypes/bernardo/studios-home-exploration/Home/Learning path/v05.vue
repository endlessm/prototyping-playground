<!-- @studio-id 9v6rgstgjg6fbk3c -->
<!-- Two calm lanes: the 13 skills as sheets of their domain's paper, origami standing out of each, drifting past in two level lanes that ease to a stop under the pointer, where the card tells what you make. -->
<script setup lang="ts">
import Sheet from '../_kit2/Sheet.vue'
import Title from '../_kit2/Title.vue'
import Lane from '../_learning-path/r2-v05-Lane.vue'
import { lede, skillList, title } from '../_learning-path/r2-skills'

// Seven above, six below, ordered so that no two neighbours share a domain, across the loop's seam too.
const pick = (ids: string[]) => ids.map((id) => skillList.find((s) => s.id === id)!)
const upper = pick(['core', 'marketing', 'narrative', 'animation', 'project', 'progression', 'optimization'])
const lower = pick(['aesthetics', 'systems', 'gameFeel', 'publishing', 'music', 'qa'])
</script>

<template>
  <Sheet bleed>
    <div class="lp5-column">
      <Title :title="title" :lede="lede" class="lp5-title" />
    </div>
    <div class="lp5-lanes">
      <Lane :skills="upper" :speed="16" :shift="[0, 0]" />
      <Lane :skills="lower" :speed="-13" :shift="[0, 172]" phone-end />
    </div>
  </Sheet>
</template>

<style scoped>
.lp5-column {
  width: 100%;
  max-width: calc(1216px + var(--kit-gutter) * 2);
  margin-inline: auto;
  padding-inline: var(--kit-gutter);
}

/* The subtitle on one line on a desktop. */
.lp5-title :deep(.k2-lede) {
  max-width: 40em;
}

.lp5-lanes {
  display: grid;
  gap: 12px;
  margin-top: 32px;
}

@container kit-section (min-width: 1024px) {
  .lp5-lanes {
    gap: 28px;
    margin-top: 64px;
  }
}
</style>
