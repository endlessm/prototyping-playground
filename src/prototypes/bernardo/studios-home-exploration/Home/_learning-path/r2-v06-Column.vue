<script setup lang="ts">
import { ref } from 'vue'
import { useSection } from '../_kit/motion'
import { useDrift } from './r2-useDrift'
import type { Skill } from './r2-skills'

// One column of v06's wall: white sheets of different heights, each with its origami, its name, what you make
// and its domain. The column drifts up or down by itself and eases to a stop under the pointer or focus, where
// the pointed sheet lifts off the wall.
// `top`: where the first sheet starts, in px from the column's top edge.
// `stage`: the height the pieces stand in, on a phone and wider; every other sheet a little lower.
const props = withDefaults(
  defineProps<{ skills: Skill[]; speed: number; top?: number; label: string; stage: [number, number] }>(),
  {
    top: 0,
  },
)

const { running } = useSection()
const viewport = ref<HTMLElement>()
const track = ref<HTMLElement>()
const group = ref<HTMLElement>()
const lead = () => props.top
const drift = useDrift({ viewport, track, group, axis: 'y', speed: props.speed, running, lead, rest: 1800 })

// Every other sheet's piece stands a little lower, so neighbouring sheets never share a height.
const stageOf = (i: number) => ({
  '--lp6-stage-sm': `${props.stage[0] - (i % 2) * 20}px`,
  '--lp6-stage-lg': `${props.stage[1] - (i % 2) * 28}px`,
})
</script>

<template>
  <div ref="viewport" class="lp6-column" v-on="drift.on">
    <div ref="track" class="lp6-track">
      <ul
        v-for="copy in 2"
        :key="copy"
        :ref="copy === 1 ? (el) => (group = el as HTMLElement) : undefined"
        class="lp6-group"
        :aria-label="copy === 1 ? label : undefined"
        :aria-hidden="copy === 2 ? 'true' : undefined"
      >
        <li
          v-for="(s, i) in skills"
          :key="s.id"
          class="lp6-card"
          :tabindex="copy === 1 ? 0 : undefined"
          :style="{ '--lp6-ink': s.paper.ink, ...stageOf(i) }"
        >
          <img :src="s.art" alt="" class="lp6-piece" draggable="false" />
          <h3 class="lp6-name">{{ s.name }}</h3>
          <p class="lp6-makes"><span class="lp6-sr">You make: </span>{{ s.makes }}</p>
          <p class="lp6-domain">{{ s.domainLabel }}</p>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.lp6-column {
  min-width: 0;
  height: 100%;
  overflow: clip;
}

.lp6-track {
  will-change: transform;
}

.lp6-group {
  display: grid;
  gap: 16px;
  margin: 0;
  padding: 0 0 16px;
  list-style: none;
}

.lp6-card {
  display: grid;
  padding: 16px 12px 18px;
  border-radius: 8px;
  outline: none;
  background: #fff;
  transition:
    transform 0.45s var(--k2-ease),
    box-shadow 0.45s var(--k2-ease);
}

/* The piece takes its own shape up to the stage's height, so every piece stands the same distance above its name. */
.lp6-piece {
  width: 100%;
  height: auto;
  max-height: var(--lp6-stage-sm);
  margin-bottom: 18px;
  object-fit: contain;
  pointer-events: none;
  transition: transform 0.5s var(--k2-ease);
  user-select: none;
}

.lp6-name {
  margin: 0 0 8px;
  color: #17181c;
  font-family: var(--font-heading);
  font-size: 19px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.15;
  text-wrap: balance;
}

.lp6-makes {
  margin: 0 0 12px;
  color: #434754;
  font-size: 16px;
  line-height: 23px;
  text-wrap: pretty;
}

.lp6-domain {
  margin: 0;
  color: var(--lp6-ink);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
}

.lp6-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.lp6-card:focus-visible {
  outline: 2px solid #17181c;
  outline-offset: 3px;
}

/* The answer: the sheet comes off the wall and its piece rises. */
.lp6-card:focus {
  box-shadow: 0 22px 40px -22px #17181c59;
  transform: translateY(-4px);
}

.lp6-card:focus .lp6-piece {
  transform: translateY(-6px) scale(1.06);
}

@media (hover: hover) {
  .lp6-card:hover {
    box-shadow: 0 22px 40px -22px #17181c59;
    transform: translateY(-4px);
  }

  .lp6-card:hover .lp6-piece {
    transform: translateY(-6px) scale(1.06);
  }
}

@container kit-section (min-width: 1024px) {
  .lp6-group {
    gap: 20px;
    padding-bottom: 20px;
  }

  .lp6-card {
    padding: 16px 16px 22px;
  }

  .lp6-piece {
    max-height: var(--lp6-stage-lg);
  }

  .lp6-name {
    font-size: 21px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .lp6-card,
  .lp6-piece {
    transition: none;
  }
}
</style>
