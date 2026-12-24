<script setup lang="ts">
import { onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import elder from './art/elder.png'
import musician from './art/musician.png'
import player from './art/player.png'
import thrower from './art/thrower.png'
import { requests, urls } from './content'
import type { GridMetrics } from './r3-grid'
import RequestMarquee from './r4-RequestMarquee.vue'
import { meddle, resetMeddle } from './r4-meddle'

// Contribute's stage (v09). Three floating cards, each drawn as what it is: a bounty is a ticket with its amount on
// the stub, the monthly challenge a poster with the house it asks for, help wanted a cast with one place empty.
// Under them, open requests run to the hero's edges. Over all of it three people's cursors keep doing things to the
// hero, as on a shared canvas: they tilt "Help", take the full stop and bring it back, drag the main action wider,
// repaint the second line, leave a note and settle it, and work the cards (one walks through the house's door to
// join the challenge, one brings the missing character, one puts their name on the bounty). The hero draws what
// happens to its own words (see r4-meddle); this file draws the cards and moves the cursors.
const props = defineProps<{
  metrics: GridMetrics
  running: boolean
  still: boolean
  ripple: (x: number, y: number, cells?: number) => void
}>()

const [bounty, challenge, help] = requests as [(typeof requests)[number], (typeof requests)[number], (typeof requests)[number]]

const floats = [
  { tilt: -2, low: 0, bob: 6 },
  { tilt: 1.5, low: 26, bob: 7.2 },
  { tilt: -1, low: 8, bob: 6.6 },
]

// The gradients the second line can be repainted with. The first is the line's own.
const swatches = [
  { from: 'var(--color-green-600)', to: 'var(--color-teal-500)' },
  { from: 'var(--color-pink-500)', to: 'var(--color-purple-500)' },
  { from: 'var(--color-cornflower-500)', to: 'var(--color-blue-500)' },
  { from: 'var(--color-orange-500)', to: 'var(--color-yellow-500)' },
  { from: 'var(--color-rose-500)', to: 'var(--color-orange-400)' },
]

// What the cursors have done to the cards. The counts are samples.
const scene = reactive({
  doorOpen: false,
  joined: 24,
  joinedBy: [] as string[],
  stamp: null as null | { name: string; color: string },
  cast: null as null | string,
  castHot: false,
  picker: null as null | { x: number; y: number; picked: number },
  note: null as null | { x: number; y: number; name: string; color: string; settled: boolean },
})

// The system's three sample people. Each waits at a place of their own, given as a share of the hero's size.
const cursors = reactive([
  { name: 'Ana', color: 'var(--color-pink-500)', home: [0.13, 0.5], x: 0, y: 0, ms: 0, shown: false, inside: false, press: false, carry: '' },
  { name: 'Marco', color: 'var(--color-cornflower-500)', home: [0.87, 0.27], x: 0, y: 0, ms: 0, shown: false, inside: false, press: false, carry: '' },
  { name: 'Alex', color: 'var(--color-orange-500)', home: [0.83, 0.6], x: 0, y: 0, ms: 0, shown: false, inside: false, press: false, carry: '' },
])
type Cursor = (typeof cursors)[number]

const layer = ref<HTMLElement>()
let area: HTMLElement | null = null
// Which swatch the second line is painted with.
let painted = 0
let alive = true
let timer: ReturnType<typeof setTimeout> | undefined

// Waits, and keeps waiting while the hero is out of sight.
function wait(ms: number) {
  return new Promise<void>((resolve, reject) => {
    const check = () => {
      if (!alive) return reject(new Error('gone'))
      if (!props.running) return (timer = setTimeout(check, 300))
      resolve()
    }
    timer = setTimeout(check, ms)
  })
}

// A point on one of the hero's parts, in the hero's own coordinates: `ax` and `ay` are shares of the part's size.
function spot(part: string, ax: number, ay: number) {
  const from = area!.getBoundingClientRect()
  const box = area!.querySelector<HTMLElement>(`[data-part="${part}"]`)!.getBoundingClientRect()
  return { x: box.left - from.left + box.width * ax, y: box.top - from.top + box.height * ay }
}

function home(cursor: Cursor) {
  // Never so near the right edge that the name is cut off.
  const x = Math.min(props.metrics.width * cursor.home[0]!, props.metrics.width - 72)
  return { x, y: Math.min(props.metrics.height, 640) * cursor.home[1]! }
}

async function move(cursor: Cursor, to: { x: number; y: number }, ms: number) {
  cursor.ms = ms
  cursor.x = to.x
  cursor.y = to.y
  await wait(ms)
}

async function click(cursor: Cursor) {
  cursor.press = true
  await wait(140)
  cursor.press = false
  props.ripple(cursor.x, cursor.y, 2)
}

async function tilt(cursor: Cursor, degrees: number, ax: number) {
  await move(cursor, spot('word', ax, 0.3), 900)
  meddle.wordHeld = cursor.color
  await wait(300)
  meddle.tilt = degrees
  await move(cursor, { x: cursor.x + degrees * 1.5, y: cursor.y - Math.abs(degrees) * 2 }, 450)
  await wait(500)
  meddle.wordHeld = ''
  await move(cursor, home(cursor), 1000)
}

async function takeStop(cursor: Cursor) {
  await move(cursor, spot('stop', 0.6, 0.78), 900)
  meddle.stopHeld = cursor.color
  await wait(450)
  meddle.stop = 'gone'
  meddle.stopHeld = ''
  await wait(300)
  await move(cursor, home(cursor), 1000)
}

// The full stop appears under the cursor, up and to the right of its place, and the two travel there together.
async function bringStop(cursor: Cursor) {
  const place = spot('stop', 0.6, 0.78)
  await move(cursor, { x: place.x + 70, y: place.y - 46 }, 900)
  meddle.stop = 'carried'
  meddle.stopHeld = cursor.color
  await wait(350)
  meddle.stop = 'placed'
  await move(cursor, place, 600)
  await wait(350)
  meddle.stopHeld = ''
  await move(cursor, home(cursor), 1000)
}

async function drag(cursor: Cursor, to: number) {
  await move(cursor, spot('main', 1, 0.5), 900)
  meddle.edgeHeld = cursor.color
  await wait(300)
  const by = to - meddle.wide
  meddle.wide = to
  await move(cursor, { x: cursor.x + by, y: cursor.y }, 500)
  await wait(450)
  meddle.edgeHeld = ''
  await move(cursor, home(cursor), 900)
}

// Joining the challenge: the house's door opens and the cursor walks in. It stays inside until `leaveHouse`.
async function enterHouse(cursor: Cursor) {
  await move(cursor, spot('door', 0.4, 0.5), 1000)
  await click(cursor)
  scene.doorOpen = true
  await wait(450)
  await move(cursor, spot('door', 0.3, 0.3), 250)
  cursor.inside = true
  await wait(450)
  scene.doorOpen = false
  scene.joined += 1
  scene.joinedBy = [cursor.name]
  await wait(600)
}

async function leaveHouse(cursor: Cursor) {
  scene.doorOpen = true
  await wait(400)
  cursor.inside = false
  await wait(350)
  await move(cursor, spot('door', 1.6, 1.3), 350)
  scene.doorOpen = false
}

// The character nobody had drawn: brought from the cursor's own place and set down in the empty frame.
async function bringCast(cursor: Cursor, art: string) {
  cursor.carry = art
  await wait(500)
  scene.castHot = true
  await move(cursor, spot('cast', 0.35, 0.35), 1200)
  cursor.carry = ''
  scene.cast = art
  scene.castHot = false
  await click(cursor)
  await wait(400)
  await move(cursor, home(cursor), 1000)
}

async function takeCast(cursor: Cursor) {
  await move(cursor, spot('cast', 0.35, 0.35), 1000)
  await click(cursor)
  cursor.carry = scene.cast ?? ''
  scene.cast = null
  await move(cursor, home(cursor), 1000)
  cursor.carry = ''
}

async function stamp(cursor: Cursor) {
  await move(cursor, spot('stub', 0.5, 0.72), 1000)
  await click(cursor)
  scene.stamp = scene.stamp ? null : { name: cursor.name, color: cursor.color }
  await wait(500)
  await move(cursor, home(cursor), 1000)
}

// The second line gets another gradient: the line is selected, a row of swatches opens under it and one is picked.
async function repaint(cursor: Cursor, pick: number) {
  await move(cursor, spot('line', 0.5, 0.55), 900)
  await click(cursor)
  meddle.lineHeld = cursor.color
  const under = spot('line', 0.5, 1)
  const picker = (scene.picker = { x: under.x, y: under.y + 10, picked: painted })
  await wait(450)
  await move(cursor, { x: under.x - 68 + pick * 34, y: under.y + 34 }, 450)
  await click(cursor)
  picker.picked = painted = pick
  meddle.paint = pick ? swatches[pick]! : null
  await wait(700)
  scene.picker = null
  meddle.lineHeld = ''
  await move(cursor, home(cursor), 900)
}

// A note pinned beside the second line, and someone else settling it.
async function note(writer: Cursor, reader: Cursor) {
  const place = spot('line', 1, 0.15)
  await move(writer, { x: place.x + 14, y: place.y }, 900)
  await click(writer)
  const pinned = (scene.note = { x: place.x + 18, y: place.y - 34, name: writer.name, color: writer.color, settled: false })
  await wait(500)
  await move(writer, home(writer), 900)
  await move(reader, { x: place.x + 150, y: place.y - 14 }, 1000)
  await click(reader)
  pinned.settled = true
  await wait(900)
  scene.note = null
  await move(reader, home(reader), 900)
}

async function play() {
  const [ana, marco, alex] = cursors as [Cursor, Cursor, Cursor]
  // "Help" comes down on its thread first.
  await wait(2900)
  for (const cursor of cursors) {
    Object.assign(cursor, home(cursor), { ms: 0, shown: true })
    await wait(160)
  }
  await wait(500)
  while (alive) {
    await tilt(ana, -5, 0.86)
    await enterHouse(alex)
    await takeStop(marco)
    await bringCast(ana, thrower)
    await stamp(marco)
    await leaveHouse(alex)
    await drag(alex, 52)
    await repaint(ana, 1)
    await tilt(marco, 4, 0.12)
    await note(alex, marco)
    await bringStop(ana)
    await drag(alex, 0)
    await repaint(marco, 0)
    await takeCast(ana)
    await stamp(marco)
    await tilt(ana, 0, 0.5)
    await wait(1800)
    // The next round starts from the same count.
    Object.assign(scene, { joined: 24, joinedBy: [] })
  }
}

onMounted(() => {
  area = layer.value?.closest<HTMLElement>('section') ?? null
  resetMeddle()
  if (!props.still && area) play().catch((error) => alive && console.error(error))
})
onBeforeUnmount(() => {
  alive = false
  clearTimeout(timer)
  resetMeddle()
})
</script>

<template>
  <div class="cs-stage">
    <ul class="cs-cards">
      <!-- A bounty: a ticket, with what it pays on the stub. -->
      <li class="cs-place" :style="{ '--cs-tilt': `${floats[0]!.tilt}deg`, '--cs-low': `${floats[0]!.low}px`, '--cs-bob': `${floats[0]!.bob}s`, '--cs-wait': '200ms' }">
        <div class="cs-float"><UCard class="cs-card cs-ticket" :ui="{ body: 'flex p-0 sm:p-0' }">
          <div class="cs-ticket-main">
            <p class="cs-kind"><UIcon :name="bounty.icon" />Bounty</p>
            <p class="cs-title">{{ bounty.title }}</p>
            <p class="cs-note">{{ bounty.earn }}</p>
            <UButton
              class="cs-action"
              color="primary"
              variant="soft"
              size="sm"
              :label="bounty.action.label"
              :to="urls.bounties"
              target="_blank"
              trailing-icon="i-lucide-arrow-right"
            />
          </div>
          <div class="cs-stub" data-part="stub">
            <span class="cs-amount">{{ bounty.paid?.amount }}</span>
            <UBadge color="neutral" variant="subtle" size="sm" :label="bounty.paid?.ages" />
            <Transition name="cs-stamp">
              <span v-if="scene.stamp" class="cs-stamp" :style="{ '--cs-color': scene.stamp.color }">
                {{ scene.stamp.name }} is on it
              </span>
            </Transition>
          </div>
        </UCard></div>
      </li>

      <!-- The monthly challenge: a poster with the house it asks for. Joining goes through the house's door. -->
      <li class="cs-place" :style="{ '--cs-tilt': `${floats[1]!.tilt}deg`, '--cs-low': `${floats[1]!.low}px`, '--cs-bob': `${floats[1]!.bob}s`, '--cs-wait': '310ms' }">
        <div class="cs-float"><UCard class="cs-card" :ui="{ body: 'p-0 sm:p-0' }">
          <div class="cs-poster">
            <p class="cs-kind cs-kind-light"><UIcon :name="challenge.icon" />Monthly Challenge</p>
            <p class="cs-ends">{{ challenge.detail }}</p>
            <div class="cs-house" aria-hidden="true">
              <i class="cs-roof" /><i class="cs-roof" /><i class="cs-roof" />
              <div class="cs-wall">
                <div class="cs-doorway" :class="{ 'cs-open': scene.doorOpen }" data-part="door"><i class="cs-leaf" /></div>
                <i class="cs-window" />
              </div>
            </div>
          </div>
          <div class="cs-body">
            <p class="cs-title">{{ challenge.title }}</p>
            <p class="cs-note">{{ challenge.earn }}</p>
            <div class="cs-foot">
              <UButton color="primary" variant="soft" size="sm" :label="challenge.action.label" trailing-icon="i-lucide-arrow-right" />
              <span class="cs-joined">
                <UAvatarGroup size="2xs" :max="4">
                  <UAvatar v-for="name in scene.joinedBy" :key="name" :alt="name" />
                  <UAvatar alt="Rosmery" />
                  <UAvatar alt="Joana" />
                </UAvatarGroup>
                {{ scene.joined }} in
              </span>
            </div>
          </div>
        </UCard></div>
      </li>

      <!-- Help wanted: the game's cast, with the place of the character nobody has drawn yet left empty. -->
      <li class="cs-place" :style="{ '--cs-tilt': `${floats[2]!.tilt}deg`, '--cs-low': `${floats[2]!.low}px`, '--cs-bob': `${floats[2]!.bob}s`, '--cs-wait': '420ms' }">
        <div class="cs-float"><UCard class="cs-card" :ui="{ body: 'p-0 sm:p-0' }">
          <div class="cs-body">
            <p class="cs-kind"><UIcon :name="help.icon" />Help Wanted</p>
            <div class="cs-cast" aria-hidden="true">
              <span v-for="art in [player, elder, musician]" :key="art" class="cs-frame"><img :src="art" alt="" /></span>
              <span class="cs-frame cs-frame-empty" :class="{ 'cs-hot': scene.castHot, 'cs-filled': scene.cast }" data-part="cast">
                <Transition name="cs-drop">
                  <img v-if="scene.cast" :src="scene.cast" alt="" />
                  <UIcon v-else name="i-lucide-pencil-line" />
                </Transition>
              </span>
            </div>
            <p class="cs-title">{{ help.title }}</p>
            <p class="cs-note">{{ help.earn }}</p>
            <UButton class="cs-action" color="primary" variant="soft" size="sm" :label="help.action.label" trailing-icon="i-lucide-arrow-right" />
          </div>
        </UCard></div>
      </li>
    </ul>

    <RequestMarquee class="cs-row" />

    <div ref="layer" class="cs-layer" aria-hidden="true">
      <Transition name="cs-pop">
        <div v-if="scene.picker" class="cs-picker" :style="{ left: `${scene.picker.x}px`, top: `${scene.picker.y}px` }">
          <i
            v-for="(swatch, index) in swatches"
            :key="index"
            class="cs-swatch"
            :class="{ 'cs-picked': scene.picker.picked === index }"
            :style="{ '--cs-a': swatch.from, '--cs-b': swatch.to }"
          />
        </div>
      </Transition>
      <Transition name="cs-pop">
        <div
          v-if="scene.note"
          class="cs-pin"
          :class="{ 'cs-settled': scene.note.settled }"
          :style="{ left: `${scene.note.x}px`, top: `${scene.note.y}px`, '--cs-color': scene.note.color }"
        >
          <span class="cs-pin-face">{{ scene.note.name[0] }}</span>
          <span>{{ scene.note.settled ? 'Settled' : 'Love this line' }}</span>
          <UIcon v-if="scene.note.settled" name="i-lucide-check" />
        </div>
      </Transition>
      <div
        v-for="cursor in cursors"
        :key="cursor.name"
        class="cs-cursor"
        :class="{ 'cs-shown': cursor.shown, 'cs-inside': cursor.inside, 'cs-press': cursor.press }"
        :style="{
          transform: `translate(${cursor.x}px, ${cursor.y}px)`,
          transitionDuration: `${cursor.ms}ms, 300ms`,
          '--cs-color': cursor.color,
        }"
      >
        <span class="cs-hand">
          <svg class="cs-arrow" viewBox="0 0 16 18" width="16" height="18">
            <path d="M1.5 1.2v13.6l3.9-3.5 2.6 5.5 2.3-1.1-2.6-5.4h5.4z" />
          </svg>
          <span class="cs-name">{{ cursor.name }}</span>
          <img v-if="cursor.carry" class="cs-carried" :src="cursor.carry" alt="" />
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* The site's container: 1216 pixels of content, or the hero less the site's gutters. */
.cs-stage {
  --cs-row: min(1216px, 100cqw - 40px);
}

@container g9 (min-width: 640px) {
  .cs-stage {
    --cs-row: min(1216px, 100cqw - 56px);
  }
}

@container g9 (min-width: 1024px) {
  .cs-stage {
    --cs-row: min(1216px, 100cqw - 64px);
  }
}

/* Three cards across, sharing the container's width, each at its own height and lean. */
.cs-cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 56px;
  justify-content: center;
  width: var(--cs-row);
  margin: 0 auto;
  padding: 0 0 36px;
  list-style: none;
  text-align: start;
}

.cs-place {
  padding-top: var(--cs-low);
  animation: cs-arrive 0.6s cubic-bezier(0.23, 1, 0.32, 1) var(--cs-wait) both;
}

/* The wrapper floats and casts the shadow, so a card can have pieces cut out of it and the shadow follows. */
.cs-float {
  filter: drop-shadow(0 18px 16px color-mix(in oklab, var(--ui-primary) 20%, transparent))
    drop-shadow(0 2px 3px rgb(15 23 42 / 0.06));
  animation: cs-bob var(--cs-bob) ease-in-out infinite;
  rotate: var(--cs-tilt);
}

.cs-card {
  position: relative;
  border: 1px solid var(--ui-border);
  box-shadow: none;
}

@keyframes cs-arrive {
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.96);
  }
}

@keyframes cs-bob {
  50% {
    translate: 0 -8px;
  }
}

.cs-body {
  padding: 18px 20px 20px;
}

.cs-kind {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0;
  color: var(--ui-primary);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  line-height: 16px;
  text-transform: uppercase;
}

.cs-kind :deep(.iconify) {
  font-size: 15px;
}

.cs-title {
  margin: 10px 0 0;
  color: var(--ui-text-highlighted);
  font-family: var(--g7-display);
  font-size: 19px;
  font-weight: 700;
  letter-spacing: -0.01em;
  line-height: 24px;
  text-wrap: balance;
}

.cs-note {
  margin: 6px 0 0;
  color: var(--ui-text-muted);
  font-size: 14px;
  line-height: 20px;
}

.cs-action {
  margin-top: 16px;
}

/* The bounty's ticket: the words, a dashed tear line and the stub with the amount. A bite is cut out of the card
   at each end of the tear line, so the grid shows through, and a ring is drawn round each bite. */
.cs-ticket {
  --cs-tear: calc(100% - 92px);
  mask:
    radial-gradient(circle at var(--cs-tear) 0, transparent 9px, #000 9.5px),
    radial-gradient(circle at var(--cs-tear) 100%, transparent 9px, #000 9.5px);
  mask-composite: intersect;
}

.cs-ticket-main {
  min-width: 0;
  flex: 1;
  padding: 18px 16px 20px 20px;
}

.cs-stub {
  position: relative;
  display: flex;
  width: 92px;
  flex: none;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-inline-start: 2px dashed var(--ui-border-accented);
  background: color-mix(in oklab, var(--ui-primary) 7%, var(--ui-bg));
}

.cs-stub::before,
.cs-stub::after {
  position: absolute;
  left: -11px;
  width: 20px;
  height: 20px;
  border: 1px solid var(--ui-border-accented);
  border-radius: 50%;
  content: '';
}

.cs-stub::before {
  top: -11px;
}

.cs-stub::after {
  bottom: -11px;
}

.cs-amount {
  color: var(--ui-primary);
  font-family: var(--g7-display);
  font-size: 30px;
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 32px;
}

/* A name put on the bounty, pressed on like a rubber stamp. */
.cs-stamp {
  position: absolute;
  top: 50%;
  left: 50%;
  padding: 3px 8px;
  border: 2px solid var(--cs-color);
  border-radius: 4px;
  background: color-mix(in oklab, var(--ui-bg) 88%, transparent);
  color: var(--cs-color);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.03em;
  line-height: 16px;
  text-transform: uppercase;
  translate: -72% 46%;
  rotate: -9deg;
  white-space: nowrap;
}

.cs-stamp-enter-active {
  transition:
    opacity 0.12s ease-out,
    scale 0.22s cubic-bezier(0.23, 1, 0.32, 1);
}

.cs-stamp-leave-active {
  transition: opacity 0.25s ease;
}

.cs-stamp-enter-from {
  opacity: 0;
  scale: 1.7;
}

.cs-stamp-leave-to {
  opacity: 0;
}

/* The challenge's poster: the choice's gradient with the grid on it, and the house standing on its lower edge. */
.cs-poster {
  position: relative;
  height: 112px;
  padding: 16px 20px;
  overflow: hidden;
  background:
    linear-gradient(to right, rgb(255 255 255 / 0.14) 1px, transparent 1px) 0 0 / 14px 14px,
    linear-gradient(to bottom, rgb(255 255 255 / 0.14) 1px, transparent 1px) 0 0 / 14px 14px,
    linear-gradient(120deg in oklab, var(--ui-color-primary-700), var(--g7-to));
}

.cs-kind-light,
.cs-ends {
  color: #fff;
}

.cs-ends {
  margin: 6px 0 0;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
}

/* The house is drawn in blocks, like something made in the game: three courses of roof on a wall. */
.cs-house {
  position: absolute;
  right: 24px;
  bottom: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.cs-roof {
  display: block;
  height: 9px;
  background: var(--ui-color-primary-950);
}

.cs-roof:nth-child(1) {
  width: 52px;
}

.cs-roof:nth-child(2) {
  width: 76px;
}

.cs-roof:nth-child(3) {
  width: 100px;
}

.cs-wall {
  position: relative;
  width: 84px;
  height: 46px;
  background: var(--ui-bg);
}

.cs-window {
  position: absolute;
  top: 10px;
  right: 12px;
  width: 18px;
  height: 16px;
  background: var(--color-yellow-300);
  box-shadow: inset 0 0 0 2px var(--ui-color-primary-950);
}

/* The doorway is lit from inside; its leaf swings in on the left edge. */
.cs-doorway {
  position: absolute;
  bottom: 0;
  left: 14px;
  width: 22px;
  height: 34px;
  background: radial-gradient(circle at 50% 70%, var(--color-yellow-200), var(--color-orange-400) 70%, var(--ui-color-primary-950));
  box-shadow: inset 0 0 0 1px var(--ui-color-primary-950);
  perspective: 90px;
}

.cs-leaf {
  position: absolute;
  inset: 0;
  background: var(--ui-color-primary-700);
  box-shadow: inset -5px 0 0 -3px var(--ui-color-primary-950);
  transform-origin: 0 50%;
  transition: transform 0.45s cubic-bezier(0.77, 0, 0.175, 1);
}

.cs-open .cs-leaf {
  transform: rotateY(-76deg);
}

.cs-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 16px;
}

.cs-joined {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--ui-text-muted);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  font-weight: 500;
  line-height: 18px;
  white-space: nowrap;
}

/* Help wanted's cast: three characters drawn, and a dashed frame for the one still missing. */
.cs-cast {
  display: flex;
  gap: 8px;
  margin-top: 14px;
}

.cs-frame {
  display: grid;
  width: 54px;
  height: 54px;
  place-items: center;
  border-radius: var(--ui-radius);
  background: color-mix(in oklab, var(--ui-primary) 9%, var(--ui-bg));
}

.cs-frame img {
  max-width: 40px;
  max-height: 44px;
  image-rendering: pixelated;
}

.cs-frame-empty {
  border: 2px dashed var(--ui-border-accented);
  background: none;
  color: var(--ui-text-dimmed);
  font-size: 18px;
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease;
}

.cs-hot {
  border-color: var(--ui-primary);
  background: color-mix(in oklab, var(--ui-primary) 9%, var(--ui-bg));
}

.cs-filled {
  border-style: solid;
  border-color: var(--ui-primary);
}

.cs-drop-enter-active {
  transition:
    opacity 0.15s ease-out,
    scale 0.3s cubic-bezier(0.23, 1, 0.32, 1);
}

.cs-drop-enter-from {
  opacity: 0;
  scale: 1.5;
}

.cs-drop-leave-active {
  display: none;
}

/* The cursors, and what they open, move over the whole hero, in front of everything, and take no clicks. */
.cs-layer {
  position: absolute;
  z-index: 3;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.cs-cursor {
  position: absolute;
  top: 0;
  left: 0;
  opacity: 0;
  transition-property: transform, opacity;
  transition-timing-function: cubic-bezier(0.77, 0, 0.175, 1), ease;
}

.cs-shown {
  opacity: 1;
}

/* Going through the door, the cursor shrinks into the doorway and is gone. */
.cs-hand {
  position: relative;
  display: flex;
  align-items: flex-start;
  transform-origin: 0 0;
  transition:
    scale 0.4s cubic-bezier(0.77, 0, 0.175, 1),
    opacity 0.3s ease 0.1s;
}

.cs-inside .cs-hand {
  opacity: 0;
  scale: 0.2;
}

.cs-arrow {
  flex: none;
  fill: var(--cs-color);
  stroke: var(--ui-bg);
  stroke-linejoin: round;
  stroke-width: 1.2;
  filter: drop-shadow(0 1px 1px rgb(15 23 42 / 0.25));
  transform-origin: 2px 2px;
  transition: scale 0.12s ease-out;
}

.cs-press .cs-arrow {
  scale: 0.8;
}

.cs-name {
  margin: 14px 0 0 -2px;
  padding: 1px 7px;
  border-radius: 4px;
  background: var(--cs-color);
  color: var(--ui-bg);
  font-size: 12px;
  font-weight: 600;
  line-height: 18px;
  white-space: nowrap;
}

.cs-carried {
  position: absolute;
  top: 14px;
  left: -30px;
  max-width: 30px;
  max-height: 36px;
  filter: drop-shadow(0 4px 6px rgb(15 23 42 / 0.25));
  image-rendering: pixelated;
  rotate: -8deg;
}

/* The row of gradients that opens under the second line. */
.cs-picker {
  position: absolute;
  display: flex;
  gap: 8px;
  padding: 8px;
  border: 1px solid var(--ui-border);
  border-radius: calc(var(--ui-radius) * 2);
  background: var(--ui-bg);
  box-shadow: 0 12px 28px -12px rgb(15 23 42 / 0.3);
  translate: -50% 0;
}

.cs-swatch {
  width: 26px;
  height: 26px;
  border-radius: var(--ui-radius);
  background: linear-gradient(120deg in oklab, var(--cs-a), var(--cs-b));
}

.cs-picked {
  outline: 2px solid var(--ui-text-highlighted);
  outline-offset: 2px;
}

/* A note pinned to the hero: round, with the corner that points at its place left square. */
.cs-pin {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px 5px 5px;
  border: 1px solid var(--ui-border);
  border-radius: 18px 18px 18px 4px;
  background: var(--ui-bg);
  box-shadow: 0 10px 24px -12px rgb(15 23 42 / 0.35);
  color: var(--ui-text-highlighted);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  white-space: nowrap;
}

.cs-pin-face {
  display: grid;
  width: 24px;
  height: 24px;
  place-items: center;
  border-radius: 50%;
  background: var(--cs-color);
  color: var(--ui-bg);
  font-size: 12px;
  font-weight: 700;
}

.cs-settled {
  color: var(--ui-success);
}

.cs-pop-enter-active,
.cs-pop-leave-active {
  transition:
    opacity 0.18s ease-out,
    scale 0.25s cubic-bezier(0.23, 1, 0.32, 1);
}

.cs-pop-enter-from,
.cs-pop-leave-to {
  opacity: 0;
  scale: 0.85;
}

/* Too narrow for three across: the cards stand in one column, upright. */
@container g9 (max-width: 1239px) {
  .cs-cards {
    grid-template-columns: minmax(0, 380px);
    gap: 16px;
  }

  .cs-place {
    padding-top: 0;
  }

  .cs-float {
    rotate: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cs-place,
  .cs-float {
    animation: none;
  }

  .cs-leaf,
  .cs-frame-empty {
    transition: none;
  }
}
</style>
