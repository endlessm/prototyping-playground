<!-- @studio-id q3kyb7jfhhrxkp93 -->
<script lang="ts">
export const system = { user: null, shell: true }
</script>
<script setup lang="ts">
import { ref, nextTick, onMounted } from 'vue'
import AppPage from '~/components/App/AppPage.vue'
import SafeArtwork from '../../_hero04/shared/SafeArtwork.vue'
import { links, quests, skills } from '../../_revised/content'

const quest = quests.find((q) => q?.name === 'El Abrigo')
const illustration = skills.find((s) => s?.key === 'aesthetics-visual-design')
const thread = [
  { name: 'Snow', color: '#fff1cb' },
  { name: 'Night', color: '#2e2359' },
  { name: 'Sky', color: '#8edee8' },
  { name: 'Sun', color: '#ffc52d' },
  { name: 'Erase', color: '#dc432d' },
]
const original = [
  4, 4, 4, 0, 4, 4, 4, 4, 0, 4, 0, 4, 0, 4, 4, 4, 2, 2, 2, 4, 4, 0, 0, 2, 3, 2,
  0, 0, 4, 4, 2, 2, 2, 4, 4, 4, 0, 4, 0, 4, 0, 4, 4, 4, 4, 0, 4, 4, 4,
]
const key = 'studios:make-along:coat:v1'
const grid = ref(original)
const paint = ref(1)
const earlier = ref<number[][]>([])
const editing = ref(false)
const storeHere = ref(true)
const hasDraft = ref(false)
const start = ref<HTMLButtonElement>()
const board = ref<HTMLElement>()
const diagram = ref<SVGSVGElement>()
const justStitched = ref(-1)
const result = ref('')
const status = ref('')
const focus = ref(0)
const busy = ref(false)

onMounted(() => {
  try {
    const data = localStorage.getItem(key)
    if (data && /^[0-4]{49}$/.test(data)) {
      grid.value = [...data].map(Number)
      hasDraft.value = true
    }
  } catch {
    storeHere.value = false
  }
})
function save(values: number[]) {
  grid.value = values
  result.value = ''
  hasDraft.value = true
  try {
    localStorage.setItem(key, values.join(''))
    storeHere.value = true
  } catch {
    storeHere.value = false
  }
}
function remember() {
  if (earlier.value.length >= 100) earlier.value.shift()
  earlier.value.push(grid.value)
}
function stitch(i: number, e: MouseEvent) {
  const next = grid.value.slice()
  next[i] = next[i] === paint.value ? 4 : paint.value
  if (next[i] === grid.value[i]) return
  remember()
  justStitched.value = e.detail > 0 ? i : -1
  save(next)
  status.value =
    'Row ' +
    (Math.floor(i / 7) + 1) +
    ', column ' +
    ((i % 7) + 1) +
    ': ' +
    (next[i] === 4 ? 'empty' : thread[next[i]!]!.name)
}
function undo() {
  const values = earlier.value.pop()
  if (values) {
    justStitched.value = -1
    save(values)
    status.value = 'Last change undone.'
  }
}
function reset() {
  remember()
  justStitched.value = -1
  save(original)
  status.value = 'Original snowflake restored. Undo to bring back your design.'
}
async function toggle() {
  editing.value = !editing.value
  await nextTick()
  const target = editing.value ? board.value : start.value
  target?.focus({ preventScroll: true })
  target?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
}
function move(e: KeyboardEvent, i: number) {
  const keys: Record<string, number> = {
    ArrowLeft: Math.max(i - (i % 7), i - 1),
    ArrowRight: Math.min(i - (i % 7) + 6, i + 1),
    ArrowUp: Math.max(i % 7, i - 7),
    ArrowDown: Math.min(42 + (i % 7), i + 7),
    Home: i - (i % 7),
    End: i - (i % 7) + 6,
  }
  const index = keys[e.key]
  if (index === undefined) return
  e.preventDefault()
  focus.value = index
  board.value?.querySelectorAll<HTMLButtonElement>('.square')[index]?.focus()
}
async function download() {
  if (!diagram.value || busy.value) return
  busy.value = true
  const copy = diagram.value.cloneNode(true) as SVGSVGElement
  copy.setAttribute('width', '1248')
  copy.setAttribute('height', '1160')
  const src = URL.createObjectURL(
    new Blob([new XMLSerializer().serializeToString(copy)], {
      type: 'image/svg+xml',
    }),
  )
  try {
    const img = new Image()
    img.src = src
    await img.decode()
    const c = document.createElement('canvas')
    c.width = 1248
    c.height = 1160
    const context = c.getContext('2d')
    if (!context) throw Error('Canvas unavailable')
    context.drawImage(img, 0, 0, c.width, c.height)
    const a = document.createElement('a')
    a.href = c.toDataURL('image/png')
    a.download = 'My-Threadbare-coat.png'
    a.click()
    result.value =
      'Your PNG is ready. Show a friend and ask what the patch reminds them of.'
  } catch {
    result.value = 'Could not make a PNG. You can still take a screenshot.'
  } finally {
    URL.revokeObjectURL(src)
    busy.value = false
  }
}
</script>

<template>
  <AppPage>
    <main class="atelier" :class="{ editing }">
      <div class="bench">
        <div class="brief">
          <div class="label">
            <UIcon name="i-lucide-scissors" />Make along<span aria-hidden="true"
              >/</span
            >Pixel art
          </div>
          <h1>A coat for the crossing.</h1>
          <p>
            In <em>El Abrigo</em>, players weave a coat to cross an icy pass.
            What would you stitch on yours?
          </p>
          <button
            ref="start"
            type="button"
            class="open"
            :aria-expanded="editing"
            aria-controls="sew"
            @click="toggle"
          >
            {{
              editing
                ? 'Close the editor'
                : hasDraft
                  ? 'Keep stitching'
                  : 'Make a patch'
            }}<UIcon :name="editing ? 'i-lucide-x' : 'i-lucide-arrow-right'" />
          </button>
          <small>2 minutes · No account needed</small>
        </div>
        <div class="stage">
          <svg
            viewBox="0 0 700 650"
            class="snow"
            fill="none"
            stroke="#c9f6ff"
            stroke-linecap="round"
            stroke-width="3"
            aria-hidden="true"
          >
            <g
              v-for="(p, i) in [
                '65 82',
                '615 133',
                '29 310',
                '455 617',
                '611 487',
                '122 520',
                '478 52',
              ]"
              :key="p"
              :transform="'translate(' + p + ') scale(' + (1 - i * 0.084) + ')'"
            >
              <path
                v-for="d in 6"
                :key="d"
                :transform="'rotate(' + d * 60 + ')'"
                d="M0 0V-28 M-7 -20L0 -13 7 -20"
              />
            </g>
            <path
              stroke-dasharray="3 10"
              stroke-width="2"
              d="M130,437C-46,509 78,601 250,592 508,578 673,493 668,312"
            />
          </svg>
          <div class="model">
            <svg
              ref="diagram"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 624 580"
              role="img"
              aria-label="Orange knitted coat with your pixel patch"
            >
              <defs>
                <pattern
                  id="woven78"
                  width="9"
                  height="12"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M1 -1Q.5 7 4.5 10Q8 6 8 -1"
                    stroke="#631a36"
                    opacity=".22"
                    stroke-width="2.2"
                    fill="none"
                  />
                  <path
                    d="M2 1L4 6M7 1L6 5"
                    stroke="#fff9d0"
                    opacity=".18"
                    stroke-width="1.75"
                    stroke-linecap="round"
                  />
                </pattern>
                <pattern
                  id="rib78"
                  width="8"
                  height="8"
                  patternUnits="userSpaceOnUse"
                >
                  <rect width="8" height="8" fill="#a42b29" />
                  <rect width="4" height="8" rx="1" fill="#eb5338" />
                </pattern>
                <pattern
                  id="fair78"
                  width="60"
                  height="50"
                  patternUnits="userSpaceOnUse"
                >
                  <rect width="60" height="50" fill="#fff0c6" />
                  <path
                    d="M0 22h10V12h10V3h20v9h10v10h10v6H50v10H40v9H20v-9H10V28H0Z"
                    fill="#342766"
                  />
                  <path
                    d="M16 21h10V11h8V21H44V29H34V39H26V29H16Z"
                    fill="#98e6ee"
                  />
                </pattern>
                <linearGradient id="yarn78" x1="0" y1="0" x2=".93" y2=".4">
                  <stop stop-color="#ff8740" />
                  <stop offset=".48" stop-color="#fb5d31" />
                  <stop offset="1" stop-color="#de3f28" />
                </linearGradient>
                <path
                  id="body78"
                  d="M233 62Q312 85 391 62L476 98 459 212Q448 314 472 493Q466 522 312 519Q158 522 152 493Q176 314 165 212L148 98Z"
                />
                <path
                  id="sleeve78"
                  d="M199 81Q124 90 109 137Q82 196 27 385Q44 434 116 429L203 242Z"
                />
                <clipPath id="cuff78"><use href="#sleeve78" /></clipPath>
                <clipPath id="trunk78"><use href="#body78" /></clipPath>
              </defs>
              <g
                v-for="side in [0, 1]"
                :key="side"
                :transform="side ? 'translate(624 0) scale(-1 1)' : ''"
              >
                <path
                  d="M32 362L11 415Q48 450 96 456L122 402Z"
                  fill="url(#rib78)"
                />
                <use href="#sleeve78" fill="url(#yarn78)" />
                <g clip-path="url(#cuff78)">
                  <g transform="rotate(19 110 300)">
                    <rect
                      x="-20"
                      y="300"
                      width="270"
                      height="50"
                      fill="url(#fair78)"
                    />
                    <path
                      d="M-10 291H250M-10 359H250"
                      stroke="#fff0c6"
                      stroke-width="5"
                    />
                  </g>
                  <path
                    fill="#6b1831"
                    opacity=".29"
                    d="M174 172L105 444H170L230 212Z"
                  />
                  <use href="#sleeve78" fill="url(#woven78)" />
                </g>
              </g>
              <path
                d="M161 481L155 538Q306 566 469 538L463 481Z"
                fill="url(#rib78)"
              />
              <use href="#body78" fill="url(#yarn78)" />
              <g clip-path="url(#trunk78)">
                <path
                  d="M156 204L201 390 161 492Z M470 178L425 407 460 512Z"
                  fill="#70213c"
                  opacity=".21"
                />
                <rect
                  x="135"
                  y="400"
                  width="353"
                  height="50"
                  fill="url(#fair78)"
                />
                <path
                  d="M145 391H476M145 459H476"
                  fill="none"
                  stroke="#fff0c6"
                  stroke-width="6"
                />
                <path
                  d="M157 143Q312 232 467 143M189 104Q312 184 435 104"
                  fill="none"
                  stroke="#ffeec6"
                  stroke-width="8"
                  stroke-dasharray="9 10"
                />
                <path
                  d="M147 103Q312 224 477 103"
                  fill="none"
                  stroke="#36265e"
                  stroke-width="17"
                />
                <path
                  d="M147 103Q312 224 477 103"
                  fill="none"
                  stroke="#ffc63a"
                  stroke-width="8"
                  stroke-dasharray="9 13"
                />
                <use href="#body78" fill="url(#woven78)" />
              </g>
              <path
                d="M226 41Q312 17 398 41L396 88Q312 172 228 88Z"
                fill="url(#rib78)"
              />
              <ellipse cx="312" cy="45" rx="86" ry="22" fill="#832536" />
              <ellipse cx="312" cy="40" rx="77" ry="14" fill="#541c31" />
              <rect
                x="217"
                y="196"
                width="190"
                height="185"
                rx="14"
                fill="none"
                stroke="#ffd6a9"
                stroke-width="3"
                stroke-dasharray="5 7"
              />
              <g
                v-for="(id, i) in grid"
                :key="i"
                :transform="
                  'translate(' +
                  (312 + 24 * ((i % 7) - 3)) +
                  ' ' +
                  (288 + 24 * (Math.floor(i / 7) - 3)) +
                  ')'
                "
              >
                <g
                  v-if="id !== 4"
                  :key="id"
                  :class="{ stitched: i === justStitched }"
                  stroke-linecap="round"
                >
                  <path
                    d="M-7 -5L7 9M-7 9L7 -5"
                    stroke="#54182b"
                    stroke-width="10"
                    opacity=".32"
                  />
                  <path
                    d="M-7 -7L7 7M-7 7L7 -7"
                    :stroke="thread[id]!.color"
                    stroke-width="9"
                  />
                  <path
                    d="M-8 5L5 -8"
                    stroke="#fff"
                    opacity=".35"
                    stroke-width="2"
                  />
                </g>
              </g>
            </svg>
          </div>
        </div>
        <section
          v-show="editing"
          id="sew"
          ref="board"
          tabindex="-1"
          aria-label="Patch editor"
          class="editor"
        >
          <h2>Stitch your patch</h2>
          <p>
            Pick a thread, then tap a square. Tap it again to undo that stitch.
          </p>
          <div class="spools" role="group" aria-label="Thread color">
            <button
              v-for="(t, j) in thread"
              :key="t.name"
              type="button"
              :style="{ background: t.color }"
              :class="{ dark: j === 1 }"
              :aria-pressed="j === paint"
              :aria-label="t.name"
              :title="t.name"
              @click="paint = j"
            >
              <UIcon
                v-if="j === 4 || j === paint"
                :name="j === 4 ? 'i-lucide-eraser' : 'i-lucide-check'"
              />
            </button>
          </div>
          <div
            class="matrix"
            role="group"
            aria-label="Patch. Arrow keys move between squares. Enter stitches."
          >
            <button
              v-for="(v, i) in grid"
              :key="i"
              type="button"
              class="square"
              :aria-label="
                'Row ' +
                (Math.floor(i / 7) + 1) +
                ', column ' +
                ((i % 7) + 1) +
                ', ' +
                (v === 4 ? 'empty' : thread[v]!.name)
              "
              :style="{ color: thread[v]!.color }"
              :tabindex="focus === i ? 0 : -1"
              @keydown="move($event, i)"
              @focus="focus = i"
              @click="stitch(i, $event)"
            >
              {{ v === 4 ? '' : '×' }}
            </button>
          </div>
          <span aria-live="polite" class="sr-only">{{ status }}</span>
          <div class="options">
            <UButton
              color="neutral"
              size="lg"
              :disabled="!earlier.length"
              icon="i-lucide-undo-2"
              @click="undo"
              >Undo</UButton
            >
            <UButton color="neutral" size="lg" variant="outline" @click="reset"
              >Restore snowflake</UButton
            >
          </div>
          <div class="options">
            <UButton
              color="neutral"
              size="lg"
              icon="i-lucide-download"
              :loading="busy"
              @click="download"
              >Save PNG</UButton
            >
            <UButton color="neutral" size="lg" variant="link" @click="toggle"
              >See full coat</UButton
            >
          </div>
          <small aria-live="polite">{{
            result ||
            (storeHere
              ? hasDraft
                ? 'Draft saved on this device.'
                : 'Your design stays on this device.'
              : 'Storage unavailable. Save a PNG before leaving.')
          }}</small>
        </section>
      </div>
      <section class="source">
        <div class="poster">
          <SafeArtwork :src="quest?.art" alt="El Abrigo in Threadbare" />
        </div>
        <div>
          <h2>El Abrigo</h2>
          <p>
            A Threadbare StoryQuest by learners in the Explore and Core
            programs.
          </p>
        </div>
        <a :href="links.game" target="_blank" rel="noopener noreferrer"
          >Play Threadbare <UIcon name="i-lucide-arrow-up-right"
        /></a>
        <a :href="links.book" target="_blank" rel="noopener noreferrer"
          >See more stories <UIcon name="i-lucide-arrow-up-right"
        /></a>
        <img
          v-if="illustration?.art"
          :src="illustration.art"
          alt=""
          @error="($event.target as HTMLImageElement).hidden = true"
        />
      </section>
    </main>
  </AppPage>
</template>

<style scoped>
.atelier {
  container-type: inline-size;
  background: #192874;
  color: #fff4d6;
  overflow-wrap: anywhere;
}
.bench {
  overflow: hidden;
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  align-items: center;
  max-width: 1560px;
  margin: auto;
  padding: 0 4cqi 0 6.5cqi;
}
.brief {
  position: relative;
  z-index: 1;
  padding: 4cqi 0;
}
.label,
.open,
.source,
.source a,
.options,
.spools {
  display: flex;
  align-items: center;
  gap: 14px;
}
.label {
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.13em;
  font-size: clamp(13px, 1.05cqi, 17px);
}
.label span:first-child {
  font-size: 23px;
}
h1,
h2 {
  color: inherit;
  font-weight: 800;
}
h1 {
  font-size: clamp(56px, 6.36cqi, 101px);
  line-height: 0.97;
  letter-spacing: -0.025em;
  margin: 0.32em 0;
  text-wrap: balance;
}
.brief p {
  max-width: 34ch;
  text-wrap: pretty;
  font-size: clamp(17px, 1.47cqi, 23px);
  line-height: 1.45;
}
button,
a {
  cursor: pointer;
}
.open {
  margin: 2.4cqi 0 12px;
  background: #fff4d6;
  color: #192874;
  font-weight: 800;
  padding: 16px 26px;
  border-radius: 14px;
  font-size: 18px;
  gap: 30px;
  transition: transform 0.16s ease-out;
}
.open:active {
  transform: scale(0.97);
}
small {
  display: block;
  font-size: 14px;
}
.stage {
  position: relative;
  aspect-ratio: 700/650;
}
.snow,
.model {
  position: absolute;
  inset: 0;
  height: 100%;
  width: 100%;
  pointer-events: none;
}
.model {
  width: 92%;
  height: 92%;
  left: 4%;
  top: 4%;
  transform: rotate(8deg);
  filter: drop-shadow(5px 15px 0 #0f1b50);
  transition: transform 0.28s cubic-bezier(0.18, 0.7, 0.26, 1);
}
.model svg {
  display: block;
  width: 100%;
  height: 100%;
}
@media (hover: hover) {
  .stage:hover .model {
    transform: rotate(2deg) translateY(-1%);
  }
  .open:hover {
    transform: translateY(-3px);
  }
}
.editing .model {
  transform: rotate(0deg);
}
.editing .brief {
  display: none;
}
.editing .stage {
  grid-column: 2;
  grid-row: 1;
}
.editor {
  align-self: center;
  justify-self: center;
  color: #241f42;
  background: #fff4d6;
  padding: 26px;
  border-radius: 16px;
  width: 100%;
  max-width: 396px;
  margin: 28px 0;
  outline: none;
}
h2 {
  font-size: 28px;
  letter-spacing: -0.02em;
  line-height: 1.16;
  margin-bottom: 6px;
}
.editor p,
.source p {
  font-size: 16px;
  line-height: 1.4;
}
.spools {
  gap: 13px;
  margin: 16px 0;
  flex-wrap: wrap;
}
.spools button {
  display: grid;
  place-items: center;
  border: 1px solid #21123755;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  font-size: 24px;
}
.spools button[aria-pressed='true'] {
  box-shadow:
    0 0 0 3px #fff4d6,
    0 0 0 5px #362c58;
}
.spools .dark {
  color: #fff;
}
.matrix {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  background: #ac3324;
  gap: 1px;
  padding: 6px;
  border-radius: 9px;
}
.square {
  aspect-ratio: 1;
  display: grid;
  place-content: center;
  background: #d54b2c;
  font-size: clamp(22px, 3.2cqi, 44px);
  font-weight: 800;
  line-height: 1;
  border-radius: 2px;
}
.square:focus-visible {
  outline: 3px solid white;
  outline-offset: -3px;
  position: relative;
  z-index: 1;
}
.editor button:not(.square):focus-visible,
.source a:focus-visible {
  outline: 3px solid #192874;
  outline-offset: 3px;
}
.open:focus-visible {
  outline: 3px solid white;
  outline-offset: 5px;
}
.options {
  margin: 10px 0;
  flex-wrap: wrap;
  gap: 10px;
}
.stitched {
  animation: sewn 0.19s ease-out;
}
@keyframes sewn {
  from {
    opacity: 0.2;
    transform: translateY(-8px);
  }
}
.source {
  background: white;
  color: #18214a;
  justify-content: center;
  padding: 2.3cqi 5cqi;
  gap: 2.4cqi;
}
.source h2 {
  font-size: 24px;
}
.source .poster {
  flex-shrink: 0;
  width: clamp(100px, 11.8cqi, 180px);
  border-radius: 8px;
}
.source p {
  max-width: 38ch;
  text-wrap: pretty;
}
.source a {
  text-underline-offset: 4px;
  text-decoration: underline;
  font-weight: 700;
  gap: 4px;
  min-height: 44px;
}
.source img {
  width: clamp(86px, 9cqi, 138px);
}
@container (max-width:825px) {
  .bench {
    grid-template-columns: minmax(0, 1fr);
    padding: 0 6cqi;
  }
  .brief {
    padding: 26px 0 0;
  }
  .brief p {
    max-width: 39ch;
  }
  .stage {
    justify-self: center;
    width: min(100%, 460px);
  }
  .editing .stage {
    grid-row: auto;
    grid-column: 1;
    width: min(46%, 260px);
  }
  .editor {
    margin: 0 0 22px;
    padding: 16px;
  }
  h1 {
    font-size: clamp(40px, 10.6cqi, 74px);
    max-width: 11ch;
  }
  .open {
    font-size: 17px;
    padding: 13px 21px;
    margin-top: 18px;
  }
  .source {
    flex-wrap: wrap;
    justify-content: flex-start;
    gap: 14px;
    padding: 26px 6cqi;
  }
  .source img {
    display: none;
  }
  .source > div:nth-child(2) {
    flex: 1;
    min-width: 150px;
  }
  .source p {
    font-size: 14px;
  }
  .source a {
    font-size: 14px;
  }
  .spools {
    gap: 9px;
  }
}
@container (max-width:350px) {
  .bench {
    padding: 0 3.5cqi;
  }
  .editor {
    padding: 12px;
  }
  .spools {
    gap: 8px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .atelier * {
    animation: none !important;
    transition: none !important;
  }
  .stage:hover .model {
    transform: rotate(8deg);
  }
  .editing .stage:hover .model {
    transform: none;
  }
  .open:hover {
    transform: none;
  }
}
</style>
