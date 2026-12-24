<!-- @studio-id wqexsha0dy1m6ycg -->
<!-- One thing travels: five hairline cells joined by one route; the page's pixel hero walks it, from a sidequest past the tools to its XP, its honest AI note and a pathway, and each cell answers as it arrives. Still, the whole route is drawn. -->
<script setup lang="ts">
import Sheet from '../_kit2/Sheet.vue'
import Title from '../_kit2/Title.vue'
import Action from '../_kit2/Action.vue'
import Board from '../_next-build/r2-v05-Board.vue'
import { lede, pixelStitch, primary, title, tryLabel } from '../_next-build/r2-content'
</script>

<template>
  <Sheet>
    <div class="nb5-head">
      <Title :title="title" :lede="lede" />
      <div class="nb5-actions">
        <Action :label="primary" />
        <Action :label="tryLabel" kind="ghost" :href="pixelStitch.url" />
      </div>
    </div>
    <Board class="nb5-board" />
  </Sheet>
</template>

<style scoped>
.nb5-head {
  display: grid;
  gap: 28px;
}

.nb5-actions {
  display: grid;
  gap: 8px;
}

.nb5-actions :deep(.k2-action),
.nb5-board :deep(.k2-action) {
  border-radius: 8px;
}

.nb5-board {
  margin-top: 24px;
}

@container kit-section (min-width: 640px) {
  .nb5-actions {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .nb5-board {
    margin-top: 48px;
  }
}

@container kit-section (min-width: 1024px) {
  .nb5-board {
    margin-top: 64px;
  }
}
</style>
