<!-- @studio-id y1511m1hea3b2b0r -->
<!-- A shelf of boxes: every game stands spine out, and the chosen one comes forward, turns to show its cover and opens to say who made it. -->
<script setup lang="ts">
import { computed, nextTick, ref, useId } from 'vue'
import KitSection from '../_kit/KitSection.vue'
import SectionActions from '../_kit/SectionActions.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import { createAccount } from '../_kit/actions'
import { useReducedMotion } from '../_kit/motion'
import { heroChoices } from '../_kit/tokens'
import { useGameCarousel, useSwipe, useWidth } from '../_community-work/carousel'
import { centreOf, games, place, threadbareUrl } from '../_community-work/games'

const { index, current, count, go, canPrev, canNext } = useGameCarousel({ wrap: false })
const room = ref<HTMLElement>()
const box = ref<HTMLElement>()
// The open box sits inside the shelf's loop, so it is kept by a function rather than a ref array.
function setBox(el: unknown) {
  box.value = (el as HTMLElement | null) ?? undefined
}
const width = useWidth(room)
const reduced = useReducedMotion()
const titleId = useId()
const play = heroChoices.find((choice) => choice.id === 'play')!
const teach = heroChoices.find((choice) => choice.id === 'teach')!

// Wide: the open box stands in the row in its spine's place. Narrower: it opens above the shelf, and its spine
// stays on the shelf, pulled forward.
const mode = computed(() => {
  const C = width.value || 1216
  return C >= 960 ? 'wide' : C >= 600 ? 'tablet' : 'phone'
})
const roomy = computed(() => (width.value || 1216) >= 1180)

const items = ref<Record<string, HTMLElement>>({})
function keep(id: string) {
  return (el: unknown) => {
    const node = (el as { $el?: HTMLElement } | null)?.$el ?? (el as HTMLElement | null)
    if (node) items.value[id] = node
    else delete items.value[id]
  }
}

// Moves the choice, then animates: spines slide to their new places, the new box rises out of its spine's place,
// its cover turns to face the room and its inside swings open.
async function choose(target: number, focus = false) {
  const to = Math.min(count - 1, Math.max(0, target))
  if (to === index.value) return
  const before = new Map(
    Object.entries(items.value).map(([id, el]) => [id, el.getBoundingClientRect().left]),
  )
  const from = items.value[games[to]!.id]?.getBoundingClientRect()
  go(to)
  await nextTick()
  if (focus) focusCurrent()
  if (reduced.value) return
  const ease = 'cubic-bezier(0.2, 0.7, 0.2, 1)'
  for (const [id, el] of Object.entries(items.value)) {
    const was = before.get(id)
    if (was === undefined) continue
    const dx = was - el.getBoundingClientRect().left
    if (Math.abs(dx) > 0.5)
      el.animate([{ transform: `translateX(${dx}px)` }, { transform: 'none' }], { duration: 460, easing: ease })
  }
  const open = box.value
  if (!open) return
  if (from && mode.value === 'wide') {
    const dx = from.left - open.getBoundingClientRect().left
    open.animate(
      [{ transform: `translateX(${dx}px) translateY(0)` }, { transform: 'translateX(0) translateY(0)' }],
      { duration: 460, easing: ease },
    )
  }
  const flat = mode.value === 'phone'
  open.querySelector('.cw3-cover')?.animate(
    [
      { transform: flat ? 'rotateX(70deg)' : 'rotateY(80deg)', opacity: 0.4 },
      { transform: 'none', opacity: 1 },
    ],
    { duration: 420, easing: ease },
  )
  open.querySelector('.cw3-inside')?.animate(
    [
      { transform: flat ? 'rotateX(-95deg)' : 'rotateY(-100deg)', opacity: 0 },
      { transform: 'none', opacity: 1 },
    ],
    { duration: 520, delay: 160, easing: ease, fill: 'backwards' },
  )
}

function focusCurrent() {
  const target =
    mode.value === 'wide'
      ? box.value?.querySelector<HTMLElement>('.cw3-cover')
      : items.value[current.value.id]
  target?.focus()
}

function onKey(event: KeyboardEvent) {
  const moves: Record<string, number> = {
    ArrowRight: index.value + 1,
    ArrowLeft: index.value - 1,
    Home: 0,
    End: count - 1,
  }
  const target = moves[event.key]
  if (target === undefined) return
  event.preventDefault()
  void choose(target, true)
}

const next = () => choose(index.value + 1)
const prev = () => choose(index.value - 1)
const { offset, dragging, listeners, swallowClick } = useSwipe(box, {
  next,
  prev,
  atStart: () => !canPrev.value,
  atEnd: () => !canNext.value,
})

// The spine's small window shows the whole height of the cover, centred on its characters.
function spineArt(i: number) {
  const game = games[i]!
  return { objectPosition: `${Math.round(centreOf(game) * 100)}% 50%`, background: game.ground }
}
</script>

<template>
  <KitSection lines glow="sides" :tints="[play.accent, teach.accent]" :strength="0.32">
    <SectionHeading
      align="center"
      title="Selected work from the"
      highlight="community"
      lede="Threadbare, and the short games learners built inside it."
    />

    <div ref="room" class="cw3-room" :class="[`cw3-${mode}`, { 'cw3-roomy': roomy }]">
      <ul class="cw3-shelf" aria-label="Games on the shelf" @keydown="onKey">
        <template v-for="(game, i) in games" :key="game.id">
          <li v-if="i === index" class="cw3-slot cw3-slot-open">
            <div
              :key="`open-${game.id}`"
              :ref="setBox"
              class="cw3-box"
              :class="{ 'cw3-dragging': dragging }"
              :style="offset ? { transform: `translateX(${offset}px)` } : undefined"
              v-on="listeners"
              @click.capture="swallowClick"
            >
              <button
                type="button"
                class="cw3-cover"
                :style="{ background: game.face, color: game.ink }"
                aria-current="true"
                :aria-labelledby="titleId"
                :tabindex="mode === 'wide' ? 0 : -1"
                :aria-hidden="mode === 'wide' ? undefined : 'true'"
              >
                <span class="cw3-window" :style="{ background: game.ground }">
                  <img
                    :src="game.art"
                    alt=""
                    draggable="false"
                    :style="{ objectPosition: game.position }"
                  />
                </span>
                <span class="cw3-label">
                  <!-- Every game's label, hidden, holds the longest one's room, so the arrows below never move. -->
                  <span v-for="other in games" :key="other.id" class="cw3-label-ghost" aria-hidden="true">
                    <span class="cw3-kind">{{ other.kind }}</span>
                    <span class="cw3-title" :lang="other.lang">{{ other.name }}</span>
                  </span>
                  <span class="cw3-label-live">
                    <span class="cw3-kind">{{ game.kind }}</span>
                    <span :id="titleId" class="cw3-title" :lang="game.lang">{{ game.name }}</span>
                  </span>
                </span>
              </button>
              <span class="cw3-hinge" :style="{ background: game.ink }" aria-hidden="true" />
              <div class="cw3-inside">
                <div v-for="other in games" :key="other.id" class="cw3-inside-ghost" aria-hidden="true">
                  <p class="cw3-line">{{ other.line }}</p>
                  <p class="cw3-made">Made by</p>
                  <p class="cw3-credit">{{ other.credit }}</p>
                </div>
                <div class="cw3-inside-live">
                  <p class="cw3-line">{{ game.line }}</p>
                  <p class="cw3-made">Made by</p>
                  <p class="cw3-credit">{{ game.credit }}</p>
                </div>
              </div>
            </div>
          </li>
          <li v-if="i !== index || mode !== 'wide'" class="cw3-slot">
            <button
              :ref="keep(game.id)"
              type="button"
              class="cw3-spine"
              :class="{ 'cw3-pulled': i === index }"
              :style="{ background: game.face, color: game.ink }"
              :aria-current="i === index ? 'true' : undefined"
              :tabindex="i === index && mode !== 'wide' ? 0 : -1"
              @click="choose(i)"
            >
              <span class="cw3-spine-window">
                <img :src="game.art" alt="" draggable="false" :style="spineArt(i)" />
              </span>
              <span class="cw3-spine-title" :lang="game.lang">{{ game.name }}</span>
              <span class="cw3-spine-band" :style="{ background: game.ink }" aria-hidden="true" />
            </button>
          </li>
        </template>
      </ul>
      <div class="cw3-plank" aria-hidden="true" />

      <div class="cw3-controls">
        <span class="cw3-count" aria-hidden="true">{{ place(index) }}</span>
        <UButton
          class="cw3-arrow"
          icon="i-lucide-arrow-left"
          color="neutral"
          variant="outline"
          aria-label="Previous game"
          :disabled="!canPrev"
          @click="prev"
        />
        <UButton
          class="cw3-arrow"
          icon="i-lucide-arrow-right"
          color="neutral"
          variant="outline"
          aria-label="Next game"
          :disabled="!canNext"
          @click="next"
        />
      </div>
    </div>

    <p class="sr-only" aria-live="polite">
      <span :lang="current.lang">{{ current.name }}</span>, {{ place(index) }}, made by {{ current.credit }}
    </p>
    <SectionActions
      class="cw3-actions"
      align="center"
      :actions="[createAccount, { label: 'Play Threadbare', kind: 'secondary', href: threadbareUrl }]"
    />
  </KitSection>
</template>

<style scoped>
.cw3-room {
  --cw3-h: 320px;
  --cw3-gap: 6px;
  position: relative;
  margin-top: 40px;
}

.cw3-shelf {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: center;
  gap: 28px var(--cw3-gap);
  margin: 0;
  padding: 0 4px;
  list-style: none;
}

.cw3-slot {
  display: flex;
  flex: 1 1 0;
  min-width: 0;
}

/* The spine: the box seen from its side, as on a shelf. */
.cw3-spine {
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  height: var(--cw3-h);
  padding: 8px 0 18px;
  border: 1px solid color-mix(in srgb, currentColor 22%, transparent);
  border-radius: var(--kit-radius-sm) var(--kit-radius-sm) 2px 2px;
  box-shadow:
    inset -6px 0 0 #0f172a0d,
    0 6px 10px -8px #0f172a66;
  cursor: pointer;
  outline: none;
  transition:
    transform 220ms ease,
    box-shadow 220ms ease;
}

.cw3-spine:hover {
  transform: translateY(-6px);
}

.cw3-spine:focus-visible,
.cw3-cover:focus-visible {
  outline: 3px solid #1d4ed8;
  outline-offset: 3px;
}

.cw3-pulled {
  transform: translateY(-14px);
  box-shadow:
    inset -6px 0 0 #0f172a0d,
    0 16px 22px -12px #0f172a80;
}

.cw3-pulled:hover {
  transform: translateY(-14px);
}

.cw3-spine-window {
  display: block;
  flex: none;
  width: calc(100% - 10px);
  max-width: 40px;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 4px;
  box-shadow: 0 0 0 1px #0f172a1a;
}

.cw3-spine-window img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  image-rendering: pixelated;
  pointer-events: none;
}

.cw3-spine-title {
  flex: 1;
  min-height: 0;
  overflow: hidden;
  font-family: var(--font-heading);
  font-size: 13px;
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
  writing-mode: vertical-rl;
}

.cw3-spine-band {
  position: absolute;
  right: 0;
  bottom: 8px;
  left: 0;
  height: 4px;
  opacity: 0.55;
}

/* The open box: its cover, a hinge, and its inside swung open beside it. */
.cw3-slot-open {
  flex: 1 1 100%;
  order: -1;
  margin-bottom: 8px;
}

.cw3-box {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  cursor: grab;
  perspective: 1400px;
  touch-action: pan-y;
  user-select: none;
}

.cw3-box.cw3-dragging {
  cursor: grabbing;
}

.cw3-cover {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 12px 12px 18px;
  border: 1px solid color-mix(in srgb, currentColor 22%, transparent);
  border-radius: var(--kit-radius-md) var(--kit-radius-md) 0 0;
  box-shadow: 0 24px 40px -24px #0f172a80;
  text-align: start;
  cursor: inherit;
  transform-origin: top center;
}

.cw3-window {
  display: block;
  overflow: hidden;
  aspect-ratio: 12 / 7;
  border-radius: var(--kit-radius-sm);
  box-shadow: 0 0 0 1px #0f172a1f;
}

.cw3-window img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  image-rendering: pixelated;
  pointer-events: none;
}

.cw3-label {
  display: grid;
  margin-top: auto;
  padding-inline: 4px;
}

.cw3-label-ghost,
.cw3-label-live,
.cw3-inside-ghost,
.cw3-inside-live {
  display: flex;
  flex-direction: column;
  gap: 6px;
  grid-area: 1 / 1;
}

.cw3-label-ghost,
.cw3-inside-ghost {
  visibility: hidden;
}

.cw3-kind {
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
}

.cw3-title {
  font-family: var(--font-heading);
  font-size: 22px;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.01em;
}

.cw3-hinge {
  flex: none;
  height: 6px;
  opacity: 0.35;
}

.cw3-inside {
  display: grid;
  padding: 20px 20px 22px;
  border: 1px solid #0f172a1a;
  border-radius: 0 0 var(--kit-radius-md) var(--kit-radius-md);
  background: #fff;
  box-shadow:
    inset 0 10px 18px -14px #0f172a40,
    0 24px 40px -24px #0f172a59;
  transform-origin: top center;
}

.cw3-made {
  margin: auto 0 0;
  padding-top: 20px;
  color: var(--kit-muted);
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
}

.cw3-credit {
  margin: 0;
  color: var(--kit-ink);
  font-size: 17px;
  font-weight: 700;
  line-height: 1.35;
}

.cw3-line {
  margin: 0;
  color: var(--kit-ink);
  font-family: var(--font-heading);
  font-size: 20px;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.01em;
  text-wrap: pretty;
}

/* The shelf board the boxes stand on: a light top and a deeper front edge. */
.cw3-plank {
  position: relative;
  height: 18px;
  margin-inline: -12px;
  border-radius: 3px;
  background: linear-gradient(#f3e6d4 0 6px, #e4cfb4 6px);
  box-shadow: 0 14px 24px -16px #7c5a3366;
}

.cw3-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 24px;
}

.cw3-count {
  margin-right: 8px;
  color: var(--kit-muted);
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}

.cw3-arrow {
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 999px;
}

.cw3-actions {
  margin-top: 40px;
}

/* Tablet: the open box above the shelf, cover and inside side by side. */
.cw3-tablet {
  --cw3-h: 344px;
  --cw3-gap: 8px;
}

.cw3-tablet .cw3-box,
.cw3-wide .cw3-box {
  flex-direction: row;
}

.cw3-tablet .cw3-cover,
.cw3-wide .cw3-cover {
  flex: none;
  border-radius: var(--kit-radius-md) 0 0 var(--kit-radius-md);
  transform-origin: right center;
}

.cw3-tablet .cw3-cover {
  width: 46%;
}

.cw3-tablet .cw3-hinge,
.cw3-wide .cw3-hinge {
  width: 8px;
  height: auto;
}

.cw3-tablet .cw3-inside,
.cw3-wide .cw3-inside {
  flex: 1;
  min-width: 0;
  padding: 24px;
  border-radius: 0 var(--kit-radius-md) var(--kit-radius-md) 0;
  box-shadow:
    inset 12px 0 18px -14px #0f172a40,
    0 24px 40px -24px #0f172a59;
  transform-origin: left center;
}

.cw3-tablet .cw3-spine-window {
  max-width: 44px;
}

/* Beside its inside, the cover is taller than its picture: the picture stands on the game's own ground. */
.cw3-wide .cw3-window {
  flex: 1;
  min-height: 0;
  aspect-ratio: auto;
}

.cw3-wide .cw3-window img {
  object-fit: contain;
  object-position: center !important;
}

.cw3-tablet .cw3-spine-title {
  font-size: 15px;
}

/* Wide: one row. The open box stands where its spine was, between the others. */
.cw3-wide {
  --cw3-h: 340px;
  --cw3-gap: 8px;
}

.cw3-wide .cw3-shelf {
  flex-wrap: nowrap;
}

.cw3-wide .cw3-slot {
  flex: none;
  width: 46px;
}

.cw3-room.cw3-wide .cw3-slot.cw3-slot-open {
  order: 0;
  width: auto;
  margin: 0 10px;
}

.cw3-wide .cw3-box {
  height: var(--cw3-h);
}

.cw3-wide .cw3-cover {
  width: 256px;
}

.cw3-wide .cw3-inside {
  width: 280px;
  flex: none;
}

.cw3-wide .cw3-spine-title {
  font-size: 15px;
}

.cw3-wide.cw3-roomy {
  --cw3-h: 340px;
  --cw3-gap: 10px;
}

.cw3-wide.cw3-roomy .cw3-slot {
  width: 54px;
}

.cw3-wide.cw3-roomy .cw3-cover {
  width: 300px;
}

.cw3-wide.cw3-roomy .cw3-inside {
  width: 340px;
}

@media (prefers-reduced-motion: reduce) {
  .cw3-spine {
    transition: none;
  }
}
</style>
