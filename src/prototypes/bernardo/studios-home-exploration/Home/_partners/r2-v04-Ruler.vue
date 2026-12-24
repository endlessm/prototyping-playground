<script setup lang="ts">
import { ref } from 'vue'
import { useSection } from '../_kit/motion'
import PartnerLogo from './PartnerLogo.vue'
import { mixed } from './partners'
import { useLane } from './r2-useLane'

// v04's ruler: one lane of all 23 logos, edge to edge between two hairlines. The next partner glides to the reading
// point and rests there; the logo at the point is ink and a little larger, its neighbours grey, and its name sits
// under the tangerine pointer. Pointing at a logo reads that one instead; clicking, dragging and the arrow keys move
// the lane. Under reduced motion every partner stands still in rows between the same hairlines.
const { running, reduced } = useSection()
const viewport = ref<HTMLElement>()
const track = ref<HTMLElement>()
const group = ref<HTMLElement>()

// The partner being read: the one under the pointer, else the one nearest the lane's centre.
const reading = ref(0)
const readingX = ref(0)
const pointed = ref<number | null>(null)

// Each logo's ink follows its distance from the reading point: full ink there, grey a logo or two away.
const ink = (offset: number) => {
  if (!track.value || !viewport.value) return
  const width = viewport.value.clientWidth
  const items = track.value.querySelectorAll<HTMLElement>('.pa4-item')
  let nearest = 0
  let best = Infinity
  const centres: number[] = []
  items.forEach((item, index) => {
    const x = item.offsetLeft + item.offsetWidth / 2 - offset
    centres.push(x)
    const distance = Math.abs(x - width / 2)
    if (distance < best) {
      best = distance
      nearest = index
    }
  })
  const index = pointed.value ?? nearest
  const point = centres[index] ?? width / 2
  const reach = width < 640 ? 170 : 300
  items.forEach((item, i) => {
    const near = Math.max(0, 1 - Math.abs(centres[i]! - point) / reach)
    item.style.setProperty('--pa4-near', near.toFixed(3))
    // Only the logo at the point grows: its neighbours stay at their own size.
    item.style.setProperty('--pa4-lift', (near ** 3).toFixed(3))
  })
  reading.value = Number(items[index]?.dataset.partner ?? 0)
  readingX.value = pointed.value === null ? 0 : point - width / 2
}

const lane = useLane({
  viewport,
  track,
  group,
  speed: 22,
  running,
  // A ruler, not a marquee: the next partner glides to the reading point and rests there.
  rest: 2400,
  drag: true,
  // The first partner opens at the centre, already read.
  start: (width) => {
    const first = group.value?.firstElementChild as HTMLElement | null
    return first ? first.offsetLeft + first.offsetWidth / 2 - width / 2 : 0
  },
  onMove: ink,
})

const point = (index: number | null) => (pointed.value = index)

// The ruler's fine ticks, five each side of the pointer, still while the logos travel.
const ticks = [0, 1, 2, 3, 4, 6, 7, 8, 9, 10]
</script>

<template>
  <div v-if="reduced" class="pa4-still">
    <ul class="pa4-wrap" aria-label="Partners">
      <li v-for="partner in mixed" :key="partner.name">
        <PartnerLogo :partner="partner" />
      </li>
    </ul>
  </div>

  <div v-else class="pa4-ruler">
    <div
      ref="viewport"
      class="pa4-lane"
      role="group"
      aria-label="Partners. Arrow keys move the lane."
      tabindex="0"
      v-on="lane.on"
      @pointerleave="point(null)"
    >
      <div ref="track" class="pa4-track">
        <ul
          v-for="copy in lane.copies.value"
          :key="copy"
          :ref="copy === 1 ? (el) => (group = el as HTMLElement) : undefined"
          class="pa4-group"
          :aria-hidden="copy > 1 ? 'true' : undefined"
        >
          <li
            v-for="(partner, index) in mixed"
            :key="partner.name"
            class="pa4-item"
            :data-partner="index"
            @pointerenter="(event) => event.pointerType === 'mouse' && point((copy - 1) * mixed.length + index)"
            @click="(event) => lane.centre(event.currentTarget as HTMLElement)"
          >
            <PartnerLogo :partner="partner" :decorative="copy > 1" />
          </li>
        </ul>
      </div>
    </div>
    <p class="pa4-name" aria-hidden="true">
      <svg class="pa4-ticks" width="176" height="8" viewBox="0 0 176 8">
        <line
          v-for="k in ticks"
          :key="k"
          :x1="8 + 16 * k"
          :x2="8 + 16 * k"
          y1="8"
          :y2="Math.abs(k - 5) % 2 ? 4 : 0"
        />
      </svg>
      <span class="pa4-reading" :style="{ transform: `translateX(${readingX}px)` }">
        <span class="pa4-pointer" />
        {{ mixed[reading]?.name }}
      </span>
    </p>
  </div>
</template>

<style scoped>
.pa4-ruler {
  margin-top: 20px;
}

/* The lane runs from edge to edge of the section between two hairlines, so a logo cut by the edge is one
   passing by. */
.pa4-lane {
  overflow: clip;
  border-block: 1px solid var(--k2-rule);
  outline: none;
  cursor: grab;
  touch-action: pan-y;
  user-select: none;
}

.pa4-lane:active {
  cursor: grabbing;
}

.pa4-lane:focus-visible {
  outline: 2px solid var(--k2-ink);
  outline-offset: -3px;
}

.pa4-track {
  position: relative;
  display: flex;
  width: max-content;
  will-change: transform;
}

.pa4-group {
  display: flex;
  align-items: center;
  margin: 0;
  padding: 0;
  list-style: none;
}

.pa4-item {
  --logo-base: 38px;
  --pa4-near: 0;
  --pa4-lift: 0;
  display: grid;
  min-width: 44px;
  height: 104px;
  place-items: center;
  padding-inline: 24px;
  color: var(--k2-ink);
  opacity: calc(0.62 + 0.38 * var(--pa4-near));
  transition: opacity 0.3s var(--k2-ease);
}

/* The partner being read grows by a third, the way the reading point of a ruler is the one you look at. */
.pa4-item .partner-logo {
  transform: scale(calc(1 + 0.35 * var(--pa4-lift)));
  transition: transform 0.3s var(--k2-ease);
}

.pa4-name {
  position: relative;
  margin: 0;
  padding-top: 12px;
  color: var(--k2-ink);
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  text-align: center;
  white-space: nowrap;
}

/* Rising from the lower hairline, under the reading point. */
.pa4-ticks {
  position: absolute;
  top: -9px;
  left: calc(50% - 88px);
  stroke: #17181c59;
  stroke-width: 1;
}

.pa4-reading {
  position: relative;
  display: inline-block;
  transition: transform 0.35s var(--k2-ease);
}

/* A small tangerine paper pointer standing on the lower hairline under the partner being read; its base covers the
   hairline, so the line stops under it. */
.pa4-pointer {
  position: absolute;
  top: -22px;
  left: calc(50% - 9px);
  width: 18px;
  height: 10px;
  background: #f58a1f;
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
}

.pa4-still {
  margin-top: 32px;
  border-block: 1px solid var(--k2-rule);
}

.pa4-wrap {
  --logo-base: 34px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 32px 48px;
  max-width: calc(1216px + var(--kit-gutter) * 2);
  margin: 0 auto;
  padding: 32px var(--kit-gutter);
  color: var(--k2-ink);
  list-style: none;
}

@container kit-section (min-width: 640px) {
  .pa4-ruler,
  .pa4-still {
    margin-top: 40px;
  }

  .pa4-item {
    --logo-base: 46px;
    height: 128px;
    padding-inline: 44px;
  }

  .pa4-wrap {
    --logo-base: 42px;
    gap: 40px 64px;
    padding-block: 40px;
  }
}

@container kit-section (min-width: 1024px) {
  .pa4-ruler,
  .pa4-still {
    margin-top: 36px;
  }

  .pa4-item {
    --logo-base: 56px;
    height: 148px;
    padding-inline: 56px;
  }

  .pa4-pointer {
    top: -24px;
    left: calc(50% - 12px);
    width: 24px;
    height: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pa4-item,
  .pa4-item .partner-logo,
  .pa4-reading {
    transition: none;
  }
}
</style>
