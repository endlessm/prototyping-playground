<!-- @studio-id wtpy8d4fyxfbc5tx -->
<!-- The wall: the heading stays on the left while, on one flat butter wall to its right, three columns of white sheets of different heights drift up and down past the section's edges, each stopping under the pointer. -->
<script setup lang="ts">
import Sheet from '../_kit2/Sheet.vue'
import Title from '../_kit2/Title.vue'
import Column from '../_learning-path/r2-v06-Column.vue'
import { lede, mixed, title } from '../_learning-path/r2-skills'
import { papers } from '../_kit2/tokens'

// The skills dealt across the columns in turn, so each column mixes domains. A phone shows two columns, wider
// screens three, the middle one wider and with the largest pieces: the wall's lead.
const deal = (n: number) => Array.from({ length: n }, (_, c) => mixed.filter((_, i) => i % n === c))
const three = deal(3)
const two = deal(2)
const speeds = [11, -8, 14]
const stages: [number, number][] = [
  [150, 220],
  [150, 252],
  [150, 228],
]
const wall = papers.butter.paper
</script>

<template>
  <Sheet bleed>
    <div class="lp6-side">
      <Title :title="title" :lede="lede" class="lp6-head" />
    </div>
    <div class="lp6-wall" :style="{ background: wall }">
      <div class="lp6-cols lp6-three">
        <Column
          v-for="(list, c) in three"
          :key="c"
          :skills="list"
          :speed="speeds[c]"
          :top="[-150, 24, -64][c]"
          :stage="stages[c]"
          :label="`Skills, column ${c + 1}`"
        />
      </div>
      <div class="lp6-cols lp6-two">
        <Column
          v-for="(list, c) in two"
          :key="c"
          :skills="list"
          :speed="speeds[c]"
          :top="[16, -60][c]"
          :stage="[150, 200]"
          :label="`Skills, column ${c + 1}`"
        />
      </div>
    </div>
  </Sheet>
</template>

<style scoped>
.lp6-side {
  width: 100%;
  max-width: calc(1216px + var(--kit-gutter) * 2);
  margin-inline: auto;
  padding-inline: var(--kit-gutter);
}

/* On a phone and a tablet the wall sits under the heading and runs down to the section's foot. */
.lp6-wall {
  height: 600px;
  margin-top: 32px;
  margin-bottom: calc(var(--kit-space) * -1);
  padding-inline: 16px;
}

.lp6-cols {
  height: 100%;
  gap: 12px;
}

.lp6-three {
  display: none;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr) minmax(0, 1fr);
}

.lp6-two {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

@container kit-section (min-width: 640px) {
  .lp6-wall {
    height: 680px;
    margin-top: 48px;
    padding-inline: var(--kit-gutter);
  }

  .lp6-cols {
    gap: 16px;
  }

  .lp6-three {
    display: grid;
  }

  .lp6-two {
    display: none;
  }
}

/* Wide: the heading holds the left, the wall fills the right from the section's top edge to its foot. */
@container kit-section (min-width: 1024px) {
  .lp6-head {
    width: 456px;
    min-height: 560px;
    align-content: center;
  }

  .lp6-wall {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: calc(max(var(--kit-gutter), (100% - 1216px) / 2) + 520px);
    height: auto;
    margin: 0;
    padding-inline: 24px;
  }

  /* Until there is room for three, the wall keeps two columns beside the heading. */
  .lp6-three {
    display: none;
  }

  .lp6-two {
    display: grid;
  }
}

@container kit-section (min-width: 1280px) {
  .lp6-three {
    display: grid;
  }

  .lp6-two {
    display: none;
  }
}
</style>
