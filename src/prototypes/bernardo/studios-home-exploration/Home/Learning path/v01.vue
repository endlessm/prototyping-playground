<!-- @studio-id 4hjttge19syvddpt -->
<!-- Lanes: the 13 skill cards slide past each other in two tilted lanes, as in the Lanes hero. A tap adds a skill to your path below, with its time and what you'd make. The lanes wait while someone is choosing. -->
<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import KitContainer from '../_kit/KitContainer.vue'
import KitSection from '../_kit/KitSection.vue'
import SectionActions from '../_kit/SectionActions.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import { useReducedMotion } from '../_kit/motion'
import { domains } from '../_kit/tokens'
import { skills, type Piece } from '../_learning-path/pieces'
import { createPath, speakTime } from '../_learning-path/path'

// Mixed so each lane carries every colour.
const order = [
  ['core', 'aesthetics', 'marketing', 'systems', 'project', 'narrative', 'music'],
  ['animation', 'publishing', 'optimization', 'qa', 'gameFeel', 'progression'],
]
const lanes = order.map((ids) => ids.map((id) => skills.find((skill) => skill.id === id)!))

const path = createPath()
const reduced = useReducedMotion()
const userPaused = ref(false)
const hovered = ref(false)
const focused = ref(false)
const onScreen = ref(false)
const grabbing = ref(false)
const said = ref('')

const root = ref<HTMLElement>()
const belts: (HTMLElement | null)[] = []
// Units a lane slides each second, and the seconds it waits after being moved by hand.
const speed = 28
const rest = 0.8
const runs = [
  { place: 0, resumeAt: 0, direction: 1 },
  { place: 140, resumeAt: 0, direction: -1 },
]
let pitch = 304
let frameId = 0
let last = 0
let drag: { lane: number; x: number; place: number; moved: boolean } | null = null
let dragged = false
let observer: IntersectionObserver | undefined

const waiting = computed(
  () => userPaused.value || hovered.value || focused.value || grabbing.value || !onScreen.value,
)

function wrap(lane: number, place: number) {
  const whole = lanes[lane]!.length * pitch
  return ((place % whole) + whole) % whole
}

function draw() {
  lanes.forEach((lane, index) => {
    const belt = belts[index]
    if (!belt) return
    const whole = lane.length * pitch
    // Each lane is drawn three times; the middle copy is the real one, with a spare on either side.
    belt.style.transform = `translate3d(${(-(runs[index]!.place + whole)).toFixed(1)}px, 0, 0)`
  })
}

function tick(now: number) {
  const dt = last ? Math.min(0.05, (now - last) / 1000) : 0
  last = now
  if (!waiting.value && !drag) {
    runs.forEach((run, index) => {
      if (now >= run.resumeAt) run.place = wrap(index, run.place + run.direction * speed * dt)
    })
  }
  draw()
  frameId = requestAnimationFrame(tick)
}

function measure() {
  const card = root.value?.querySelector<HTMLElement>('.lp1-slot')
  if (card) pitch = card.offsetWidth + parseFloat(getComputedStyle(card.parentElement!).columnGap || '16')
  runs.forEach((run, index) => (run.place = wrap(index, run.place)))
  draw()
}

function move(lane: number, place: number) {
  runs[lane]!.place = wrap(lane, place)
  runs[lane]!.resumeAt = performance.now() + rest * 1000
  draw()
}

function grab(lane: number, event: PointerEvent) {
  if (event.button !== 0) return
  drag = { lane, x: event.clientX, place: runs[lane]!.place, moved: false }
  window.addEventListener('pointermove', pull)
  window.addEventListener('pointerup', release, { once: true })
  window.addEventListener('pointercancel', release, { once: true })
}

function pull(event: PointerEvent) {
  if (!drag) return
  const distance = event.clientX - drag.x
  if (!drag.moved && Math.abs(distance) < 6) return
  drag.moved = true
  grabbing.value = true
  move(drag.lane, drag.place - distance)
}

function release() {
  window.removeEventListener('pointermove', pull)
  if (drag?.moved) {
    // The click that ends a drag must not pick the card under the pointer.
    dragged = true
    window.setTimeout(() => (dragged = false))
  }
  drag = null
  grabbing.value = false
}

function scroll(lane: number, event: WheelEvent) {
  if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return
  event.preventDefault()
  move(lane, runs[lane]!.place + event.deltaX)
}

// A card reached with the keyboard may sit outside the window: its lane slides to put it in the middle.
function reveal(lane: number, index: number, event: FocusEvent) {
  if (reduced.value || !(event.target as HTMLElement).matches(':focus-visible')) return
  const width = root.value?.clientWidth ?? 0
  runs[lane]!.place = index * pitch - (width - pitch) / 2
  draw()
}

function choose(skill: Piece) {
  if (dragged) return
  path.toggle(skill.id)
  said.value = path.has(skill.id)
    ? `${skill.name} added. Your path is ${speakTime(path.minutes.value)}.`
    : `${skill.name} removed.`
}

function drop(skill: Piece) {
  path.remove(skill.id)
  said.value = `${skill.name} removed.`
}

// Card-sized places waiting to be filled, so an empty path already looks like the course it will become.
const hints = [
  { hint: 'Your first skill', tone: domains.art },
  { hint: 'Then another', tone: domains['game-design'] },
  { hint: 'Or mix domains', tone: domains.engineering },
]
const openSlots = computed(() => {
  const taken = path.list.value.length
  return hints.slice(Math.min(taken, hints.length)).map((slot, index) => ({
    place: taken + index + 1,
    hint: slot.hint,
    color: slot.tone.color,
    soft: slot.tone.soft,
  }))
})

const summary = computed(() => {
  const count = path.list.value.length
  const fields = path.domainCount.value
  return `${count} ${count === 1 ? 'workshop' : 'workshops'} · ${fields} ${fields === 1 ? 'domain' : 'domains'}`
})

// The lanes exist only while motion is allowed, so the watcher follows them as they come and go.
watch(root, (element) => {
  observer?.disconnect()
  if (element) {
    observer?.observe(element)
    nextTick(measure)
  }
})

onMounted(() => {
  observer = new IntersectionObserver(([entry]) => (onScreen.value = Boolean(entry?.isIntersecting)), {
    rootMargin: '80px',
  })
  if (root.value) observer.observe(root.value)
  measure()
  window.addEventListener('resize', measure)
  frameId = requestAnimationFrame(tick)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(frameId)
  observer?.disconnect()
  window.removeEventListener('resize', measure)
  window.removeEventListener('pointermove', pull)
  window.removeEventListener('pointerup', release)
})
</script>

<template>
  <KitSection bleed lines glow="sides" :tints="[domains.art.color, domains['game-design'].color]" :strength="0.34">
    <KitContainer>
      <SectionHeading
        title="Make your own"
        highlight="learning path"
        lede="You can specialize in something or you can branch out and pursue multiple domains."
      />
    </KitContainer>

    <div v-if="reduced" class="lp1-still">
      <KitContainer>
        <ul class="lp1-grid" aria-label="The 13 skills">
          <li v-for="skill in [...lanes[0]!, ...lanes[1]!]" :key="skill.id" class="lp1-cell">
            <button
              type="button"
              class="lp1-card"
              :class="{ 'lp1-on': path.has(skill.id) }"
              :style="{ '--lp1-color': domains[skill.domain!].color, '--lp1-soft': domains[skill.domain!].soft, '--lp1-ink': domains[skill.domain!].ink }"
              :aria-pressed="path.has(skill.id)"
              @click="choose(skill)"
            >
              <span class="lp1-art"><img :src="skill.art" alt="" draggable="false" /></span>
              <span class="lp1-words">
                <span class="lp1-domain"><i class="lp1-pip" />{{ domains[skill.domain!].label }}</span>
                <span class="lp1-name">{{ skill.name }}</span>
                <span class="lp1-time">1 hour</span>
              </span>
              <span class="lp1-mark" aria-hidden="true">
                <UIcon :name="path.has(skill.id) ? 'i-lucide-check' : 'i-lucide-plus'" class="size-4" />
              </span>
            </button>
          </li>
        </ul>
      </KitContainer>
    </div>

    <div
      v-else
      ref="root"
      class="lp1-lanes"
      :class="{ 'lp1-grabbing': grabbing }"
      :data-lanes="waiting ? 'waiting' : 'sliding'"
      @pointerenter="hovered = true"
      @pointerleave="hovered = false"
      @focusin="focused = true"
      @focusout="focused = false"
    >
      <div class="lp1-tilt">
        <div
          v-for="(lane, index) in lanes"
          :key="index"
          class="lp1-lane"
          role="group"
          :aria-label="index === 0 ? 'Skills, first lane' : 'Skills, second lane'"
          @pointerdown="grab(index, $event)"
          @wheel="scroll(index, $event)"
        >
          <div :ref="(element) => (belts[index] = element as HTMLElement | null)" class="lp1-belt">
            <div
              v-for="copy in 3"
              :key="copy"
              class="lp1-run"
              :aria-hidden="copy !== 2 ? true : undefined"
            >
              <div v-for="(skill, place) in lane" :key="skill.id" class="lp1-slot">
                <button
                  type="button"
                  class="lp1-card"
                  :class="{ 'lp1-on': path.has(skill.id) }"
                  :style="{ '--lp1-color': domains[skill.domain!].color, '--lp1-soft': domains[skill.domain!].soft, '--lp1-ink': domains[skill.domain!].ink }"
                  :tabindex="copy !== 2 ? -1 : undefined"
                  :aria-pressed="path.has(skill.id)"
                  :data-skill="copy === 2 ? skill.id : undefined"
                  @click="choose(skill)"
                  @focus="reveal(index, place, $event)"
                >
                  <span class="lp1-art"><img :src="skill.art" alt="" draggable="false" /></span>
                  <span class="lp1-words">
                    <span class="lp1-domain"><i class="lp1-pip" />{{ domains[skill.domain!].label }}</span>
                    <span class="lp1-name">{{ skill.name }}</span>
                    <span class="lp1-time">1 hour</span>
                  </span>
                  <span class="lp1-mark" aria-hidden="true">
                    <UIcon :name="path.has(skill.id) ? 'i-lucide-check' : 'i-lucide-plus'" class="size-4" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <KitContainer>
      <div v-if="!reduced" class="lp1-control">
        <p class="lp1-hint">Drag a lane to look around. Tap a skill to add it.</p>
        <UButton
          color="neutral"
          variant="ghost"
          size="sm"
          :icon="userPaused ? 'i-lucide-play' : 'i-lucide-pause'"
          :aria-pressed="userPaused"
          @click="userPaused = !userPaused"
        >
          {{ userPaused ? 'Play the cards' : 'Pause the cards' }}
        </UButton>
      </div>

      <section class="lp1-path" aria-labelledby="lp1-path-title">
        <div class="lp1-path-main">
          <h3 id="lp1-path-title" class="lp1-path-title">Your path</h3>
          <p v-if="!path.list.value.length" class="lp1-empty">
            Pick a few skills. Each one is a one-hour workshop where you make one real thing.
          </p>
          <p v-else class="lp1-empty">What you'd make, one workshop at a time.</p>
          <ul class="lp1-picks" :aria-label="path.list.value.length ? 'Skills in your path' : undefined">
            <li
              v-for="piece in path.list.value"
              :key="piece.id"
              class="lp1-chip"
              :style="{ '--lp1-color': domains[piece.domain!].color, '--lp1-soft': domains[piece.domain!].soft, '--lp1-ink': domains[piece.domain!].ink }"
            >
              <span class="lp1-chip-art"><img :src="piece.art" alt="" /></span>
              <span class="lp1-chip-words">
                <span class="lp1-chip-name">{{ piece.name }}</span>
                <span class="lp1-chip-makes">{{ piece.makes }}</span>
              </span>
              <UButton
                color="neutral"
                variant="ghost"
                size="sm"
                icon="i-lucide-x"
                class="lp1-chip-remove"
                :aria-label="`Remove ${piece.name}`"
                @click="drop(piece)"
              />
            </li>
            <li
              v-for="open in openSlots"
              :key="`open-${open.place}`"
              class="lp1-open"
              aria-hidden="true"
              :style="{ '--lp1-color': open.color, '--lp1-soft': open.soft }"
            >
              <span class="lp1-open-art"><UIcon name="i-lucide-plus" class="size-5" /></span>
              <span class="lp1-open-words">
                <span class="lp1-open-step">{{ open.place }}</span>
                <span class="lp1-open-hint">{{ open.hint }}</span>
              </span>
            </li>
          </ul>
        </div>
        <div class="lp1-path-side">
          <p class="lp1-label">Total time</p>
          <p class="lp1-total" :aria-label="speakTime(path.minutes.value)">{{ path.time.value }}</p>
          <p class="lp1-count">{{ path.list.value.length ? summary : 'Nothing picked yet' }}</p>
          <div v-if="path.shares.value.length" class="lp1-mix" aria-hidden="true">
            <span
              v-for="share in path.shares.value"
              :key="share.id"
              :style="{ flexGrow: share.minutes, background: share.color }"
            />
          </div>
          <SectionActions size="lg" />
          <p class="lp1-keep">Create an account to keep your path.</p>
        </div>
      </section>
      <p class="sr-only" aria-live="polite">{{ said }}</p>
    </KitContainer>
  </KitSection>
</template>

<style scoped>
.lp1-lanes {
  --lp1-card-w: 252px;
  --lp1-card-h: 112px;
  --lp1-gap: 12px;
  /* The tilt lifts the lanes' far ends by about 30px and the shadows reach 20px further: the band keeps room for both,
     and gives that room back above so the section's rhythm stays. */
  margin-top: -8px;
  padding-block: 56px;
  overflow: hidden;
  cursor: grab;
  user-select: none;
  touch-action: pan-y;
  mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
}

.lp1-grabbing {
  cursor: grabbing;
}

.lp1-tilt {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 14px;
  margin-inline: -30px;
  rotate: -2deg;
}

.lp1-belt {
  display: flex;
  width: max-content;
  will-change: transform;
}

.lp1-run {
  display: flex;
  flex: none;
  gap: var(--lp1-gap);
  padding-right: var(--lp1-gap);
}

.lp1-slot {
  flex: none;
  width: var(--lp1-card-w);
  height: var(--lp1-card-h);
}

.lp1-card {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  height: 100%;
  padding: 10px 14px 10px 10px;
  border: 1px solid var(--kit-line-strong);
  border-radius: var(--kit-radius-lg);
  background: #fff;
  color: var(--kit-ink);
  text-align: start;
  box-shadow: 0 1px 2px #0f172a0d, 0 8px 24px -12px #0f172a26;
  cursor: inherit;
  transition:
    transform 0.2s ease-out,
    box-shadow 0.2s ease-out,
    border-color 0.2s ease-out;
}

.lp1-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 1px 2px #0f172a0d, 0 14px 30px -14px #0f172a40;
}

.lp1-card:focus-visible {
  outline: 3px solid var(--kit-action);
  outline-offset: 3px;
}

.lp1-card.lp1-on {
  border-color: var(--lp1-color);
  box-shadow: 0 0 0 2px var(--lp1-color), 0 10px 24px -12px #0f172a33;
}

.lp1-art {
  display: grid;
  flex: none;
  place-items: center;
  width: calc(var(--lp1-card-h) - 20px);
  height: 100%;
  border-radius: var(--kit-radius-md);
  background: var(--lp1-soft);
}

.lp1-art img {
  width: 78%;
  height: 78%;
  object-fit: contain;
  pointer-events: none;
}

.lp1-words {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  padding-right: 18px;
}

.lp1-domain {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  color: var(--lp1-ink);
  font-size: 12px;
  font-weight: 600;
}

.lp1-pip {
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: var(--lp1-color);
}

.lp1-name {
  font-size: 15px;
  font-weight: 600;
  line-height: 1.25;
}

.lp1-time {
  color: var(--kit-muted);
  font-size: 13px;
}

.lp1-mark {
  position: absolute;
  top: 8px;
  right: 8px;
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border: 1px solid var(--kit-line-strong);
  border-radius: 999px;
  background: #fff;
  color: var(--kit-muted);
}

.lp1-on .lp1-mark {
  border-color: var(--lp1-ink);
  background: var(--lp1-ink);
  color: #fff;
}

.lp1-still {
  --lp1-card-h: 104px;
  margin-top: 40px;
}

.lp1-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.lp1-cell {
  height: var(--lp1-card-h);
}

.lp1-control {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  margin-top: 16px;
}

.lp1-hint {
  color: var(--kit-muted);
  font-size: 14px;
}

.lp1-path {
  display: grid;
  gap: 24px;
  margin-top: 28px;
  padding: 24px;
  border: 1px solid var(--kit-line-strong);
  border-radius: var(--kit-radius-xl);
  background: #fffffff0;
  box-shadow: 0 20px 48px -32px #0f172a40;
}

.lp1-path-title {
  color: var(--kit-ink);
  font-family: var(--font-heading, inherit);
  font-size: 22px;
  font-weight: 700;
}

.lp1-empty {
  margin-top: 8px;
  color: var(--kit-muted);
}

.lp1-picks {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-auto-rows: 1fr;
  gap: 10px;
  margin: 16px 0 0;
  padding: 0;
  list-style: none;
}

.lp1-chip,
.lp1-open {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 84px;
  padding: 8px 6px 8px 8px;
  border-radius: var(--kit-radius-lg);
}

.lp1-chip {
  border: 1px solid var(--lp1-color);
  background: #fff;
  box-shadow: 0 0 0 1px var(--lp1-color), 0 10px 24px -16px #0f172a40;
}

.lp1-chip-art,
.lp1-open-art {
  display: grid;
  flex: none;
  place-items: center;
  width: 68px;
  height: 68px;
  border-radius: var(--kit-radius-md);
  background: var(--lp1-soft);
}

.lp1-chip-art img {
  width: 80%;
  height: 80%;
  object-fit: contain;
}

.lp1-chip-words,
.lp1-open-words {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.lp1-chip-name {
  color: var(--kit-ink);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.25;
}

.lp1-chip-makes {
  color: var(--kit-muted);
  font-size: 13px;
  line-height: 1.3;
}

.lp1-chip-remove {
  flex: none;
  align-self: flex-start;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  border-radius: 999px;
}

.lp1-open {
  border: 1.5px dashed color-mix(in srgb, var(--lp1-color) 55%, #cbd5e1);
  background: color-mix(in srgb, var(--lp1-soft) 70%, #fff);
}

.lp1-open-art {
  border: 1.5px dashed color-mix(in srgb, var(--lp1-color) 60%, #cbd5e1);
  background: #fff;
  color: color-mix(in srgb, var(--lp1-color) 70%, #475569);
}

.lp1-open-step {
  color: var(--kit-muted);
  font-size: 12px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.lp1-open-hint {
  color: var(--kit-text);
  font-size: 14px;
  font-weight: 600;
}

.lp1-label {
  color: var(--kit-muted);
  font-size: 13px;
  font-weight: 600;
}

.lp1-path-side {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.lp1-total {
  color: var(--kit-ink);
  font-family: var(--font-heading, inherit);
  font-size: 40px;
  font-weight: 700;
  line-height: 1.1;
}

.lp1-count {
  color: var(--kit-muted);
  font-size: 14px;
}

.lp1-mix {
  display: flex;
  gap: 2px;
  height: 8px;
  margin-block: 8px 12px;
  overflow: hidden;
  border-radius: 999px;
}

.lp1-keep {
  color: var(--kit-muted);
  font-size: 13px;
}

@container kit-section (min-width: 640px) {
  .lp1-lanes {
    --lp1-card-w: 300px;
    --lp1-card-h: 128px;
    --lp1-gap: 16px;
    margin-top: 0;
  }

  .lp1-grid,
  .lp1-picks {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@container kit-section (min-width: 1024px) {
  .lp1-path {
    grid-template-columns: minmax(0, 1fr) 320px;
    gap: 40px;
    padding: 32px;
  }

  .lp1-path-side {
    padding-left: 32px;
    border-left: 1px solid var(--kit-line-strong);
  }

  .lp1-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@container kit-section (min-width: 1280px) {
  .lp1-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .lp1-picks {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (prefers-reduced-motion: reduce) {
  .lp1-card {
    transition: none;
  }

  .lp1-card:hover {
    transform: none;
  }
}
</style>
