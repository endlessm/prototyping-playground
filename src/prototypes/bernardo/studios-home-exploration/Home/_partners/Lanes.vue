<script setup lang="ts">
import { computed } from 'vue'
import { useSection } from '../_kit/motion'
import type { Partner } from './partners'

// Rows of logos that slide sideways forever, every other row the other way. Each row is drawn twice so the loop
// has no seam; the copy is hidden from screen readers. Motion stops while the section is off screen, while the
// pointer rests on a row, and with the pause button. With reduced motion the rows sit still and wrap.
const props = withDefaults(
  defineProps<{
    lanes: Partner[][]
    // Seconds for one row to travel its own length.
    seconds?: number
  }>(),
  { seconds: 64 },
)
const paused = defineModel<boolean>('paused', { default: false })

const { reduced } = useSection()
const all = computed(() => props.lanes.flat())
</script>

<template>
  <div class="pl-lanes" :class="{ 'pl-held': paused }">
    <div v-if="reduced" class="pl-still">
      <ul class="pl-wrap" aria-label="Partners">
        <li v-for="partner in all" :key="partner.name">
          <slot name="logo" :partner="partner" :decorative="false" />
        </li>
      </ul>
    </div>
    <template v-else>
      <div role="group" aria-label="Partners">
        <div
          v-for="(lane, index) in lanes"
          :key="index"
          class="pl-lane"
          :class="index % 2 ? 'pl-right' : 'pl-left'"
        >
          <div class="pl-track" :style="{ animationDuration: `${seconds + index * 8}s` }">
            <ul class="pl-row">
              <li v-for="partner in lane" :key="partner.name">
                <slot name="logo" :partner="partner" :decorative="false" />
              </li>
            </ul>
            <ul class="pl-row" aria-hidden="true">
              <li v-for="partner in lane" :key="partner.name">
                <slot name="logo" :partner="partner" :decorative="true" />
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div class="pl-control">
        <UButton
          color="neutral"
          variant="outline"
          size="sm"
          :icon="paused ? 'i-lucide-play' : 'i-lucide-pause'"
          @click="paused = !paused"
        >
          {{ paused ? 'Play the logos' : 'Pause the logos' }}
        </UButton>
      </div>
    </template>
  </div>
</template>

<style scoped>
.pl-lane {
  overflow: hidden;
  padding-block: 8px;
  mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
}

.pl-track {
  display: flex;
  width: max-content;
  animation: pl-left linear infinite;
  animation-play-state: var(--kit-play, running);
}

.pl-right .pl-track {
  animation-name: pl-right;
}

.pl-lane:hover .pl-track,
.pl-held .pl-track {
  animation-play-state: paused;
}

.pl-row {
  display: flex;
  flex: none;
  gap: var(--pl-gap, 16px);
  margin: 0;
  padding: 0 calc(var(--pl-gap, 16px) / 2);
  list-style: none;
}

.pl-control {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

.pl-still {
  width: 100%;
  max-width: calc(1216px + var(--kit-gutter, 20px) * 2);
  margin-inline: auto;
  padding-inline: var(--kit-gutter, 20px);
}

.pl-wrap {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--pl-gap, 16px);
  margin: 0;
  padding: 0;
  list-style: none;
}

@keyframes pl-left {
  to {
    transform: translateX(-50%);
  }
}

@keyframes pl-right {
  from {
    transform: translateX(-50%);
  }

  to {
    transform: translateX(0);
  }
}
</style>
