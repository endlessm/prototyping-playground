<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watchEffect } from 'vue'
import { useSection } from '../_kit/motion'
import { route, routeCaption } from './r2-content'

// One example path: four origami skills on one line, each on its own ledge a step higher than the one before.
// With `switchback`, on a section 1200px or wider the line climbs in two tiers instead: left to right along the
// bottom, a round turn up on the right, right to left along the top, so each piece can be shown large.
// The first time the section is seen the pieces step onto the line one after another, once.
// The parent sets, per width: `--nbw-h` and `--nbw-w` (a piece's box), `--nbw-rise` (one step), `--nbw-ink`.
withDefaults(defineProps<{ switchback?: boolean }>(), { switchback: false })

const { onScreen, reduced } = useSection()
const seen = ref(false)
watchEffect(() => {
  if (onScreen.value) seen.value = true
})

// Where each piece stands in the two tiers: column (left, right) and tier (bottom, top).
const place = [
  { col: 0, tier: 0 },
  { col: 1, tier: 0 },
  { col: 1, tier: 1 },
  { col: 0, tier: 1 },
]

const stage = ref<HTMLElement>()
const line = ref('')
let observer: ResizeObserver | undefined

// The line is drawn from the stage's own size and the same measures the CSS places the pieces with.
function draw() {
  const el = stage.value
  if (!el) return
  const w = el.clientWidth
  const h = el.clientHeight
  const css = getComputedStyle(el)
  const px = (name: string, fallback: number) => parseFloat(css.getPropertyValue(name)) || fallback
  if (css.getPropertyValue('--nbw-mode').trim() === 'switchback') {
    // Two tiers, each climbing one step; a tight rounded turn on the right joins them.
    const label = px('--nbw-label', 34)
    const ph = px('--nbw-h', 180)
    const step = 28
    const yA = h - label
    const yA2 = yA - step
    const yB = yA - (ph + 64)
    const yB2 = yB - step
    const r = 28
    const x = 472
    line.value = [
      `M0 ${yA} L212 ${yA} L228 ${yA2} L${x - r} ${yA2}`,
      `Q${x} ${yA2} ${x} ${yA2 - r} L${x} ${yB + r} Q${x} ${yB} ${x - r} ${yB}`,
      `L228 ${yB} L212 ${yB2} L0 ${yB2}`,
    ].join(' ')
    return
  }
  const rise = px('--nbw-rise', 16)
  const base = px('--nbw-base', 4)
  const half = Math.min(w / 8 - 8, 64)
  const points: [number, number][] = []
  route.forEach((_, i) => {
    const cx = (w * (i * 2 + 1)) / 8
    const y = h - base - i * rise + 0.75
    if (i === 0) points.push([0, y])
    points.push([cx - half, y], [cx + half, y])
    if (i === route.length - 1) points.push([w, y])
  })
  line.value = points.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')
}

onMounted(() => {
  draw()
  observer = new ResizeObserver(draw)
  if (stage.value) observer.observe(stage.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <figure class="nbw" :class="{ 'nbw-in': seen || reduced, 'nbw-switchback': switchback }">
    <div ref="stage" class="nbw-stage">
      <svg class="nbw-line" aria-hidden="true">
        <path :d="line" />
      </svg>
      <ol class="nbw-stops">
        <li
          v-for="(stop, i) in route"
          :key="stop.id"
          class="nbw-stop"
          :style="{ '--i': i, '--col': place[i]!.col, '--tier': place[i]!.tier, '--step': i % 2 }"
        >
          <img :src="stop.art" :alt="stop.name" class="nbw-piece" />
        </li>
      </ol>
      <div class="nbw-names" aria-hidden="true">
        <span
          v-for="(stop, i) in route"
          :key="stop.id"
          class="nbw-name"
          :style="{ '--i': i, '--col': place[i]!.col, '--tier': place[i]!.tier, '--step': i % 2 }"
          >{{ stop.short }}</span
        >
      </div>
    </div>
    <figcaption class="nbw-caption">{{ routeCaption }}</figcaption>
  </figure>
</template>

<style scoped>
.nbw {
  display: grid;
  gap: 16px;
  margin: 0;
}

/* Tall enough for the highest piece: its height plus three steps. */
.nbw-stage {
  --nbw-mode: steps;
  position: relative;
  height: calc(var(--nbw-h, 72px) + 3 * var(--nbw-rise, 16px) + var(--nbw-base, 4px));
}

.nbw-line {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.nbw-line path {
  fill: none;
  stroke: var(--nbw-ink, #1a439f);
  stroke-width: 1.5;
  stroke-linejoin: round;
}

.nbw-stops {
  position: absolute;
  inset: 0;
  margin: 0;
  padding: 0;
  list-style: none;
}

/* Each piece stands centred in its quarter, a step above the one before, its base just over its ledge. */
.nbw-stop {
  position: absolute;
  bottom: calc(var(--nbw-base, 4px) + var(--i) * var(--nbw-rise, 16px) + 3px);
  left: calc(var(--i) * 25% + (25% - var(--nbw-w, 22%)) / 2);
  display: flex;
  justify-content: center;
  align-items: flex-end;
  width: var(--nbw-w, 22%);
  height: var(--nbw-h, 72px);
}

.nbw-piece {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

/* On a phone the names share one baseline under the climb; wider, each sits under its own ledge. */
.nbw-names {
  position: absolute;
  top: 100%;
  left: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  width: 100%;
  padding-top: 8px;
}

.nbw-name {
  color: var(--nbw-ink, #1a439f);
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  text-align: center;
  white-space: nowrap;
}

.nbw-caption {
  margin-top: 36px;
  color: var(--nbw-ink, #1a439f);
  font-size: 14px;
  line-height: 20px;
}

@container kit-section (min-width: 640px) {
  .nbw-names {
    inset: 0;
    display: block;
    padding: 0;
  }

  .nbw-name {
    position: absolute;
    top: calc(100% - var(--nbw-base, 4px) - var(--i) * var(--nbw-rise, 16px) + 10px);
    left: calc(var(--i) * 25%);
    width: 25%;
  }

  .nbw-caption {
    margin-top: 40px;
  }
}

/* Two tiers of two 200px pieces, each tier one 28px step up, the upper tier its pieces' height plus 64px above. */
@container kit-section (min-width: 1200px) {
  .nbw-switchback .nbw-stage {
    --nbw-mode: switchback;
    --nbw-label: 34px;
    height: calc(2 * var(--nbw-h, 180px) + var(--nbw-label) + 100px);
  }

  .nbw-switchback .nbw-stop,
  .nbw-switchback .nbw-name {
    --b: calc(var(--tier) * (var(--nbw-h, 180px) + 64px) + var(--step) * 28px);
  }

  .nbw-switchback .nbw-stop {
    bottom: calc(var(--nbw-label) + var(--b) + 3px);
    left: calc(8px + var(--col) * 216px);
    width: 200px;
  }

  .nbw-switchback .nbw-name {
    top: calc(100% - var(--nbw-label) - var(--b) + 8px);
    left: calc(8px + var(--col) * 216px);
    width: 200px;
  }

  .nbw-switchback .nbw-caption {
    margin-top: 8px;
  }
}

.nbw:not(.nbw-in) .nbw-piece {
  opacity: 0;
  transform: translateX(-28px);
}

.nbw-in .nbw-piece {
  animation: nbw-step 0.56s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: calc(var(--i) * 130ms);
}

@keyframes nbw-step {
  from {
    opacity: 0;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@media (hover: hover) {
  .nbw-stop:hover .nbw-piece {
    transform: translateY(-8px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .nbw-in .nbw-piece {
    animation: none;
  }

  .nbw-piece {
    transition: none;
  }
}
</style>
