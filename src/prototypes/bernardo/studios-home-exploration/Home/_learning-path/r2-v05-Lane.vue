<script setup lang="ts">
import { ref } from 'vue'
import Paper from '../_kit2/Paper.vue'
import { useSection } from '../_kit/motion'
import { useDrift } from './r2-useDrift'
import type { Skill } from './r2-skills'

// One of v05's two lanes: the skills as sheets of their domain's paper, the origami standing out of each sheet's
// top edge. The lane drifts by itself; the card under the pointer or focus lifts its piece, turns its corner and
// says what you make in its name's place. A screen without hover shows what you make all the time.
const props = withDefaults(
  defineProps<{ skills: Skill[]; speed: number; shift?: [number, number]; phoneEnd?: boolean }>(),
  { shift: () => [0, 0], phoneEnd: false },
)

const { running } = useSection()
const viewport = ref<HTMLElement>()
const track = ref<HTMLElement>()
const group = ref<HTMLElement>()

// The first card starts at the content column's left edge, moved by `shift`, so the lanes open lined up with
// the heading. On a phone a lane may open with a whole card at the right instead.
const lead = (width: number, first: HTMLElement | null) => {
  const gutter = width >= 1024 ? 32 : width >= 640 ? 28 : 20
  if (width < 640 && props.phoneEnd && first) return width - gutter - first.offsetWidth
  return Math.max(gutter, (width - 1216) / 2) + props.shift[width >= 1024 ? 1 : 0]
}
const drift = useDrift({ viewport, track, group, axis: 'x', speed: props.speed, running, lead, rest: 1800 })

// Each piece stands where it sits best on its sheet.
// Two sheets, one in each lane, keep a folded corner at rest: the page's one device, used twice.
const folded = ['project', 'aesthetics']

const stand: Record<string, string> = {
  core: 'left',
  gameFeel: 'right',
  narrative: 'center',
  progression: 'center',
  aesthetics: 'right',
  animation: 'right',
  music: 'center',
  marketing: 'left',
  publishing: 'center',
  systems: 'left',
  optimization: 'center',
  project: 'left',
  qa: 'right',
}
</script>

<template>
  <div ref="viewport" class="lp5-lane" v-on="drift.on">
    <div ref="track" class="lp5-track">
      <ul
        v-for="copy in 2"
        :key="copy"
        :ref="copy === 1 ? (el) => (group = el as HTMLElement) : undefined"
        class="lp5-group"
        :aria-hidden="copy === 2 ? 'true' : undefined"
      >
        <li
          v-for="s in skills"
          :key="s.id"
          class="lp5-card"
          :class="[`lp5-w${s.name.length <= 14 ? 1 : s.name.length <= 25 ? 2 : 3}`, { 'lp5-folded': folded.includes(s.id) }]"
          :tabindex="copy === 1 ? 0 : undefined"
          :style="{ '--lp5-ink': s.paper.ink }"
        >
          <img
            :src="s.art"
            alt=""
            class="lp5-piece"
            draggable="false"
            :style="{ objectPosition: `${stand[s.id] ?? 'left'} bottom` }"
          />
          <Paper :color="s.paperId" corner="tr" :fold="40" class="lp5-sheet">
            <div class="lp5-swap">
              <h3 class="lp5-name">{{ s.name }}</h3>
              <p class="lp5-makes"><span class="lp5-sr">You make: </span>{{ s.makes }}</p>
            </div>
            <p class="lp5-domain">{{ s.domainLabel }}</p>
          </Paper>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.lp5-lane {
  min-width: 0;
  overflow: clip;
  padding-block: 8px;
}

.lp5-track {
  display: flex;
  width: max-content;
  will-change: transform;
}

.lp5-group {
  display: flex;
  gap: 20px;
  margin: 0;
  padding: 0 20px 0 0;
  list-style: none;
}

.lp5-card {
  position: relative;
  display: grid;
  width: 240px;
  padding-top: 64px;
  border-radius: 8px;
  outline: none;
  cursor: default;
}

.lp5-w2 {
  width: 256px;
}

.lp5-w3 {
  width: 272px;
}

/* Every piece stands on the same line, its foot about 24px above the words' place; its box spans the sheet's
   width so it can stand left, centre or right. */
.lp5-piece {
  position: absolute;
  z-index: 3;
  top: 0;
  right: 20px;
  left: 20px;
  width: calc(100% - 40px);
  height: 176px;
  object-fit: contain;
  pointer-events: none;
  transform-origin: 50% 100%;
  transition: transform 0.5s var(--k2-ease);
  user-select: none;
}

/* The sheets lie flat with plain corners; only the card that answers turns its corner. */
.lp5-card .lp5-sheet {
  --k2-fold: 0px;
  display: grid;
  align-content: end;
  gap: 8px;
  padding: 136px 20px 20px;
}

.lp5-card.lp5-folded .lp5-sheet {
  --k2-fold: 32px;
}

.lp5-swap {
  display: grid;
  gap: 8px;
}

.lp5-name {
  margin: 0;
  color: #17181c;
  font-family: var(--font-heading);
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.12;
  text-wrap: balance;
}

.lp5-makes {
  margin: 0;
  color: #17181c;
  font-size: 16px;
  line-height: 1.35;
  text-wrap: pretty;
}

.lp5-domain {
  margin: 0;
  color: var(--lp5-ink);
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
}

.lp5-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* On the card, not the sheet: the sheet's folded corner is cut with clip-path, which would cut a ring too. */
.lp5-card:focus-visible {
  outline: 2px solid #17181c;
  outline-offset: 4px;
}

.lp5-card:focus .lp5-piece {
  transform: translateY(-10px) scale(1.05);
}

.lp5-card:focus .lp5-sheet {
  --k2-fold: 40px;
}

/* With a pointer, the name and what you make share one place: pointing swaps them, so the card keeps its size. */
@media (hover: hover) {
  .lp5-swap {
    min-height: 50px;
    align-items: end;
  }

  .lp5-name,
  .lp5-makes {
    grid-area: 1 / 1;
    transition:
      opacity 0.35s var(--k2-ease),
      transform 0.45s var(--k2-ease);
  }

  .lp5-makes {
    font-family: var(--font-heading);
    font-size: 19px;
    font-weight: 600;
    letter-spacing: -0.01em;
    line-height: 1.25;
    opacity: 0;
    transform: translateY(8px);
  }

  .lp5-card:focus .lp5-name,
  .lp5-card:hover .lp5-name {
    opacity: 0;
    transform: translateY(-8px);
  }

  .lp5-card:focus .lp5-makes,
  .lp5-card:hover .lp5-makes {
    opacity: 1;
    transform: none;
  }

  .lp5-card:hover .lp5-piece {
    transform: translateY(-10px) scale(1.05);
  }

  .lp5-card:hover .lp5-sheet {
    --k2-fold: 40px;
  }

  .lp5-card.lp5-folded:hover .lp5-sheet {
    --k2-fold: 52px;
  }
}

@container kit-section (min-width: 640px) {
  .lp5-group {
    gap: 24px;
    padding-right: 24px;
  }

  .lp5-card {
    width: 272px;
    padding-top: 80px;
  }

  .lp5-w2 {
    width: 320px;
  }

  .lp5-w3 {
    width: 368px;
  }

  .lp5-piece {
    right: 24px;
    left: 24px;
    width: calc(100% - 48px);
    height: 236px;
  }

  .lp5-card .lp5-sheet {
    padding: 180px 24px 24px;
  }

  .lp5-name {
    font-size: 25px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .lp5-piece,
  .lp5-name,
  .lp5-makes {
    transition: none;
  }
}
</style>
