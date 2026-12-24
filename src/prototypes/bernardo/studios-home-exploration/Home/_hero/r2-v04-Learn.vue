<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useSection } from '../_kit/motion'
import PixelHero from './r2-PixelHero.vue'
import { at, paletteById, palettes, steps, type PaletteId } from './r2-sprite'

// v04's Learn: Pixel Stitch drawing the creature. On first view it draws itself, step by step, while the track's line
// runs down, until it stands finished on its ground in a little level; the visitor can go back to any step. Pointing
// at it or taking focus holds it; clicking a step or a colour hands it over. The creature's eyes follow the pointer.
const step = defineModel<number>('step', { required: true })
const palette = defineModel<PaletteId>('palette', { required: true })
const played = defineModel<boolean>('played', { required: true })

// Where the drawing stops by itself: the finished creature, so the still is the finished thing.
const rest = steps.length

const { running, reduced } = useSection()
const held = ref(false)
const said = ref('')
const look = ref<'left' | 'right'>('right')
let timer: ReturnType<typeof setInterval> | undefined

function stop() {
  if (timer) clearInterval(timer)
  timer = undefined
}

function tick() {
  if (step.value >= rest) {
    stop()
    played.value = true
    return
  }
  step.value += 1
}

watch(
  [running, reduced, held],
  () => {
    if (reduced.value && !played.value) {
      step.value = rest
      played.value = true
    }
    if (running.value && !held.value && !played.value && !timer) timer = setInterval(tick, 280)
    else if (!running.value || held.value || played.value) stop()
  },
  { immediate: true },
)
onBeforeUnmount(stop)

function follow(event: PointerEvent) {
  const box = (event.currentTarget as HTMLElement).getBoundingClientRect()
  look.value = event.clientX < box.left + box.width / 2 ? 'left' : 'right'
}

function take(to: number) {
  played.value = true
  stop()
  step.value = Math.min(steps.length, Math.max(1, to))
  said.value = `Step ${step.value} of ${steps.length}: ${steps[step.value - 1]}`
}

function paint(id: PaletteId) {
  palette.value = id
  said.value = `Painted ${paletteById[id].name.toLowerCase()}`
}

const pal = computed(() => paletteById[palette.value])
const inLevel = computed(() => step.value >= at.level)
const progress = computed(() => (step.value - 1) / (steps.length - 1))
</script>

<template>
  <div
    class="he4l"
    :style="{ '--he4l-body': pal.body, '--he4l-sky': pal.sky, '--he4l-ground': pal.ground }"
    @pointerenter="held = true"
    @pointerleave="held = false"
    @focusin="held = true"
    @focusout="held = false"
  >
    <div class="he4l-art">
      <div class="he4l-canvas" :class="{ 'he4l-level': inLevel }" @pointermove="follow">
        <span class="he4l-ground" aria-hidden="true" />
        <svg
          class="he4l-clouds"
          viewBox="0 0 36 24"
          preserveAspectRatio="xMidYMin slice"
          shape-rendering="crispEdges"
          aria-hidden="true"
        >
          <rect x="6" y="3" width="3" height="1" />
          <rect x="5" y="4" width="6" height="1" />
          <rect x="4" y="5" width="8" height="1" />
          <rect x="27" y="6" width="2" height="1" />
          <rect x="26" y="7" width="5" height="1" />
          <rect x="25" y="8" width="7" height="1" />
        </svg>
        <PixelHero
          class="he4l-hero"
          :step="step"
          :palette="palette"
          :look="look"
          :live="running"
          :label="`A small round creature you are drawing, ${steps[step - 1].toLowerCase()} done`"
        />
      </div>
      <div class="he4l-colours" role="group" aria-label="Colour">
        <button
          v-for="p in palettes"
          :key="p.id"
          type="button"
          class="he4l-colour"
          :aria-pressed="palette === p.id"
          :aria-label="p.name"
          @click="paint(p.id)"
        >
          <span :style="{ background: p.body }" />
        </button>
      </div>
    </div>

    <div class="he4l-track">
      <p class="he4l-name">Draw your hero</p>
      <p class="he4l-sub">Step {{ step }} of {{ steps.length }}</p>
      <ol class="he4l-steps" :style="{ '--he4l-done': progress }">
        <li v-for="(label, i) in steps" :key="label">
          <button
            type="button"
            class="he4l-step"
            :class="{ 'he4l-past': i + 1 < step, 'he4l-now': i + 1 === step }"
            :aria-current="i + 1 === step ? 'step' : undefined"
            @click="take(i + 1)"
          >
            <span class="he4l-dot" aria-hidden="true" />{{ label }}
          </button>
        </li>
      </ol>

      <div class="he4l-pager">
        <UButton
          icon="i-lucide-chevron-left"
          color="neutral"
          variant="ghost"
          size="lg"
          aria-label="Previous step"
          class="he4l-arrow"
          :disabled="step <= 1"
          @click="take(step - 1)"
        />
        <p class="he4l-current">
          <span class="he4l-count">Draw your hero · {{ step }} of {{ steps.length }}</span>
          {{ steps[step - 1] }}
        </p>
        <UButton
          icon="i-lucide-chevron-right"
          color="neutral"
          variant="ghost"
          size="lg"
          aria-label="Next step"
          class="he4l-arrow"
          :disabled="step >= steps.length"
          @click="take(step + 1)"
        />
      </div>
      <div class="he4l-bar" aria-hidden="true">
        <span v-for="i in steps.length" :key="i" :class="{ 'he4l-on': i <= step }" />
      </div>
    </div>
    <p class="he4l-said" aria-live="polite">{{ said }}</p>
  </div>
</template>

<style scoped>
.he4l {
  display: grid;
  gap: 16px;
}

.he4l {
  --he4l-size: 224px;
  --he4l-floor: 44px;
}

.he4l-art {
  position: relative;
}

.he4l-canvas {
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  min-height: 320px;
  padding-bottom: calc(var(--he4l-floor) - var(--he4l-size) / 16);
  overflow: hidden;
  border-radius: 8px;
  background-color: #eef3ff;
}

.he4l-canvas::before {
  position: absolute;
  inset: 0;
  background: var(--he4l-sky);
  content: '';
  opacity: 0;
  transition:
    opacity 0.5s cubic-bezier(0.22, 1, 0.36, 1),
    background-color 0.32s cubic-bezier(0.22, 1, 0.36, 1);
}

.he4l-ground {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: var(--he4l-floor);
  background: var(--he4l-ground);
  opacity: 0;
  transform: translateY(100%);
  transition:
    opacity 0.5s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.5s cubic-bezier(0.22, 1, 0.36, 1),
    background-color 0.32s cubic-bezier(0.22, 1, 0.36, 1);
}

.he4l-clouds {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  fill: #fff;
  opacity: 0;
  transform: translateX(-12px);
  transition:
    opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.he4l-level::before,
.he4l-level .he4l-ground,
.he4l-level .he4l-clouds {
  opacity: 1;
  transform: none;
}

.he4l-hero {
  position: relative;
  flex: none;
  width: var(--he4l-size);
  height: var(--he4l-size);
}

/* The paints lie on the canvas, top left, at every width: the drawing and its colours are seen together. */
.he4l-colours {
  position: absolute;
  top: 8px;
  left: 8px;
  display: flex;
}

.he4l-colour {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 8px;
  cursor: pointer;
}

.he4l-colour span {
  width: 24px;
  height: 24px;
  border-radius: 6px;
  box-shadow: inset 0 0 0 1px #17181c1f;
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}

.he4l-colour[aria-pressed='true'] span {
  box-shadow:
    0 0 0 2px #fff,
    0 0 0 4px #17181c;
}

@media (hover: hover) {
  .he4l-colour:hover span {
    transform: scale(1.12);
  }
}

.he4l-colour:focus-visible {
  outline: 2px solid #17181c;
  outline-offset: -2px;
}

.he4l-name,
.he4l-sub {
  display: none;
}

.he4l-name {
  margin: 0;
  color: #17181c;
  font-family: var(--font-heading);
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.015em;
}

.he4l-sub {
  margin: 2px 0 0;
  color: #626777;
  font-size: 14px;
}

/* On a phone: one step at a time, with Previous and Next beside it, right under the colours. */
.he4l-steps {
  display: none;
}

.he4l-pager {
  display: grid;
  grid-template-columns: 44px 1fr 44px;
  align-items: center;
  gap: 8px;
  margin-top: 0;
}

.he4l-arrow {
  justify-content: center;
  width: 44px;
  height: 44px;
}

.he4l-current {
  margin: 0;
  color: #17181c;
  font-size: 16px;
  font-weight: 600;
  text-align: center;
}

.he4l-count {
  display: block;
  color: #626777;
  font-size: 13px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}

.he4l-bar {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 4px;
  margin-top: 12px;
}

.he4l-bar span {
  height: 4px;
  border-radius: 2px;
  background: #17181c1a;
  transition: background-color 0.26s linear;
}

.he4l-bar .he4l-on {
  background: var(--he4l-body);
}

.he4l-said {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

/* On a phone the step comes first, so the drawing and its controls are seen together. */
.he4l-track {
  order: -1;
}

@container kit-section (min-width: 640px) {
  .he4l-track {
    order: 0;
  }

  .he4l {
    grid-template-columns: 1fr 248px;
    gap: 32px;
    align-items: stretch;
  }

  .he4l {
    --he4l-size: 288px;
    --he4l-floor: 88px;
  }

  .he4l-art {
    height: 100%;
  }

  .he4l-canvas {
    height: 100%;
    min-height: 456px;
  }

  .he4l-pager,
  .he4l-bar {
    display: none;
  }

  .he4l-name,
  .he4l-sub {
    display: block;
  }

  .he4l-steps {
    position: relative;
    display: grid;
    margin: 18px 0 0;
    padding: 0;
    list-style: none;
  }

  /* The track: a quiet line, and the progress running down it in the paper's colour. */
  .he4l-steps::before,
  .he4l-steps::after {
    position: absolute;
    top: 15px;
    bottom: 15px;
    left: 9px;
    width: 2px;
    border-radius: 1px;
    content: '';
  }

  .he4l-steps::before {
    background: #17181c14;
  }

  .he4l-steps::after {
    background: var(--he4l-body);
    transform: scaleY(var(--he4l-done));
    transform-origin: top;
    transition:
      transform 0.26s linear,
      background-color 0.32s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .he4l-step {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    gap: 14px;
    width: 100%;
    min-height: 30px;
    border-radius: 6px;
    color: #626777;
    font-size: 15px;
    text-align: start;
    cursor: pointer;
    transition: color 0.2s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .he4l-past {
    color: #434754;
  }

  .he4l-now {
    color: #17181c;
    font-weight: 600;
  }

  @media (hover: hover) {
    .he4l-step:hover {
      color: #17181c;
    }
  }

  .he4l-step:focus-visible {
    outline: 2px solid #17181c;
    outline-offset: 2px;
  }

  .he4l-dot {
    flex: none;
    width: 18px;
    height: 18px;
    margin-inline: 1px;
    border-radius: 50%;
    background: #fff;
    box-shadow: inset 0 0 0 3px #d9d9d6;
    transition:
      background-color 0.26s linear,
      box-shadow 0.26s linear,
      transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
    transform: scale(0.56);
  }

  .he4l-past .he4l-dot {
    background: var(--he4l-body);
    box-shadow: none;
  }

  .he4l-now .he4l-dot {
    background: #fff;
    box-shadow: inset 0 0 0 4px var(--he4l-body);
    transform: none;
  }

  .he4l-colours {
    position: absolute;
    top: 8px;
    left: 8px;
    margin: 0;
  }
}

@container kit-section (min-width: 1024px) {
  .he4l {
    grid-template-columns: 1fr 272px;
    gap: 40px;
  }

  .he4l {
    --he4l-size: 384px;
    --he4l-floor: 96px;
  }

  .he4l-canvas {
    min-height: 404px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .he4l *,
  .he4l *::before,
  .he4l *::after,
  .he4l-canvas::before {
    transition: none !important;
  }
}
</style>
