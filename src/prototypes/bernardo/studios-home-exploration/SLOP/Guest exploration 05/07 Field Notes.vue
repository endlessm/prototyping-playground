<!-- @studio-id cczehgdy83xxgvce -->
<script lang="ts">
export const system = { user: null, shell: true }
</script>

<script setup lang="ts">
import { computed, ref, onBeforeUnmount, nextTick } from 'vue'
import AppPage from '~/components/App/AppPage.vue'
import SafeArtwork from '../../_hero04/shared/SafeArtwork.vue'
import { links, quests, skills } from '../../_revised/content'

// Original listening exercises, not dialogue or audio from the students' games.
const notes = [
  {
    title: 'What does a lost soul sound like?',
    name: 'Renya: Beyond Sorrow',
    maker: 'Universidad Tecnológica del Perú',
    text: 'In this Threadbare StoryQuest, Renya helps lost souls by listening. What if you could tell how close you were to one with your eyes closed?',
    question: 'A soul comes closer. Which cue would guide you?',
    choices: ['Ring faster', 'Climb in pitch'],
    findings: [
      'The gaps shrink with every step. Try following this rhythm with your fingers.',
      'The same beat climbs four notes. Draw a rising path so players can see it too.',
    ],
    skill: 'music-sound',
    shade: '#2449d8',
    paper: '#dce967',
  },
  {
    title: 'Where did Manchitas go?',
    name: 'El Hilo Que No Tejí',
    maker: '@Nox871 and team, Universidad Tecnológica del Perú',
    text: 'Lino is looking for his dog in a world of broken memories. Before a single paw print appears, a noise could tell the player where to look.',
    question: 'What would catch Lino’s ear?',
    choices: ['A tag jingling', 'A distant call'],
    findings: [
      'Two bright notes repeat like a collar in motion. Show a glint to make the sound visible.',
      'A long low call repeats. Try pulsing a landmark when it starts.',
    ],
    skill: 'narrative-storytelling',
    shade: '#c83630',
    paper: '#ffc5ac',
  },
  {
    title: 'Can you hear the cold?',
    name: 'El Abrigo',
    maker: 'Explore and Core program learners',
    text: 'A mountain pass is too cold to cross. Weaving a coat solves the problem. Even with the same snowy view, sound can tell a player that the coat worked.',
    question: 'How should the coat feel?',
    choices: ['Warm and still', 'Ready to move'],
    findings: [
      'A low chord settles in. See what happens if you slow the snowflakes too.',
      'A short, skipping beat invites another step. Match a footprint to each note.',
    ],
    skill: 'game-feel-ux',
    shade: '#005d59',
    paper: '#ffca4e',
  },
].map((note) => ({
  ...note,
  art: quests.find((q) => q?.name === note.name)?.art,
  icon: skills.find((s) => s?.key === note.skill)?.art,
}))

const current = ref(0)
const entry = computed(() => notes[current.value]!)
const front = ref<HTMLElement>()
const panel = ref<HTMLElement>()
const opened = ref(false)
const motion = ref(false)
const picks = ref<number[]>([])
const chosen = computed(() => picks.value[current.value])
const muted = ref(false)
let audio: AudioContext | undefined
let last: GainNode | undefined

function stop() {
  if (audio && last) {
    last.gain.cancelScheduledValues(audio.currentTime)
    last.gain.setTargetAtTime(0, audio.currentTime, 0.01)
    last = undefined
  }
}
onBeforeUnmount(() => {
  stop()
  void audio?.close()
})
async function preview(option: number) {
  picks.value[current.value] = option
  stop()
  const sheet = current.value
  const scores = [
    [
      [440, 440, 440, 440],
      [294, 392, 494, 587],
    ],
    [
      [784, 1047, 784, 1047],
      [330, 294, 330, 294],
    ],
    [
      [196, 247, 294, 392],
      [392, 494, 392, 659],
    ],
  ]
  const timing = [
    [
      [0, 0.55, 0.88, 1.06],
      [0, 0.28, 0.56, 0.84],
    ],
    [
      [0, 0.09, 0.62, 0.71],
      [0, 0.25, 0.86, 1.11],
    ],
    [
      [0, 0.08, 0.15, 0.25],
      [0, 0.32, 0.48, 0.8],
    ],
  ]
  try {
    audio ??= new AudioContext()
    const ctx = audio
    if (ctx.state === 'suspended') await ctx.resume()
    if (sheet !== current.value || !opened.value || chosen.value !== option)
      return
    muted.value = ctx.state !== 'running'
    stop()
    last = ctx.createGain()
    last.connect(ctx.destination)
    const group = last
    const length =
      sheet === 2 && !option ? 1.5 : sheet === 1 && option ? 0.55 : 0.32
    for (const [k, f] of scores[sheet]![option]!.entries()) {
      const osc = ctx.createOscillator()
      const env = ctx.createGain()
      const t = ctx.currentTime + timing[sheet]![option]![k]!
      osc.frequency.value = f
      osc.connect(env).connect(group)
      env.gain.setValueAtTime(0, t)
      env.gain.linearRampToValueAtTime(0.085, t + 0.012)
      env.gain.exponentialRampToValueAtTime(0.0001, t + length)
      osc.start(t)
      osc.stop(t + length + 0.01)
    }
  } catch {
    muted.value = true
  }
}

async function flip(e: MouseEvent, i?: number) {
  stop()
  motion.value = e.detail > 0
  opened.value = i === undefined && !opened.value
  if (i !== undefined) current.value = i
  await nextTick()
  const target = opened.value ? panel.value : front.value
  target?.focus({ preventScroll: true })
  target?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
}
</script>

<template>
  <AppPage>
    <main
      class="journal"
      :class="{ moving: motion }"
      :style="{ '--plate': entry.shade, '--paper': entry.paper }"
    >
      <div class="paper">
        <header>
          <div class="mast">
            <h1>Field Notes</h1>
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <path
                d="M46 1l9 32L80 9 67 39 100 36 71 54 95 76 61 68 63 100 46 73 23 95 32 63 0 64 28 48 4 25 39 34Z"
                fill="#fa5d30"
              />
              <path
                d="M41 44l-2 6m18-8-2 6m-19 6q6 11 21 0"
                stroke="currentColor"
                stroke-width="3"
                fill="none"
                stroke-linecap="round"
              />
            </svg>
          </div>
          <p>A game design journal<br />from Endless Studios</p>
          <strong>Vol. 01<br />Sound</strong>
        </header>
        <section
          ref="front"
          tabindex="-1"
          class="feature"
          aria-label="Featured note"
        >
          <figure :key="entry.name">
            <div class="print" :class="'cut' + current">
              <svg
                viewBox="0 0 560 400"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <defs>
                  <pattern
                    id="notes-dots"
                    width="6"
                    height="6"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle
                      cx="2"
                      cy="2"
                      r="1.15"
                      fill="#121421"
                      opacity=".32"
                    />
                  </pattern>
                </defs>
                <rect width="560" height="400" fill="url(#notes-dots)" />
                <g stroke="var(--paper)" fill="none" stroke-width="2">
                  <ellipse
                    v-for="i in 4"
                    :key="i"
                    :rx="228 - i * 13"
                    :ry="100 - i * 9"
                    cx="268"
                    cy="198"
                    transform="rotate(-29 268 198)"
                  />
                </g>
                <path
                  fill="var(--paper)"
                  d="M95 68l7 33 31 7-31 8-7 34-8-34-30-8 30-7zm343 205 10 40 39 9-39 10-10 39-10-39-39-10 39-9zM64 191l6 13 15 5-15 4-6 15-4-15-14-4 14-5zm450-70 5 14 14 5-14 5-5 14-5-14-14-5 14-5z"
                />
              </svg>
              <div v-if="entry.art" class="silhouette">
                <img
                  :src="entry.art"
                  alt=""
                  @error="($event.target as HTMLImageElement).hidden = true"
                />
              </div>
              <span class="sound" aria-hidden="true"
                ><i
                  v-for="(h, j) in [
                    8, 21, 33, 14, 45, 61, 33, 13, 26, 36, 44, 19, 29, 12, 7,
                  ]"
                  :key="j"
                  :style="{ height: h + '%' }"
                ></i
              ></span>
              <div v-if="entry.icon" class="sticker">
                <img
                  :src="entry.icon"
                  alt=""
                  @error="($event.target as HTMLImageElement).hidden = true"
                />
              </div>
            </div>
            <figcaption>
              <b>{{ entry.name }}</b
              ><span>{{ entry.maker }}</span>
            </figcaption>
          </figure>
          <div ref="panel" tabindex="-1" class="story">
            <div class="tag">
              Threadbare &nbsp; / &nbsp; Note 0{{ current + 1 }}
            </div>
            <div v-if="!opened" :key="current" class="page">
              <h2>{{ entry.title }}</h2>
              <p>{{ entry.text }}</p>
              <div class="tools">
                <UButton
                  color="neutral"
                  size="xl"
                  trailing-icon="i-lucide-arrow-right"
                  @click="flip($event)"
                  >Try the sound cue</UButton
                >
                <span>1 min · No login</span>
              </div>
            </div>
            <div v-else class="page">
              <h2 class="small-title">{{ entry.question }}</h2>
              <p>Compare two original sounds for this exercise.</p>
              <div class="tools">
                <UButton
                  v-for="(opt, index) in entry.choices"
                  :key="opt"
                  :aria-pressed="chosen === index"
                  color="neutral"
                  :variant="chosen === index ? 'solid' : 'outline'"
                  size="lg"
                  icon="i-lucide-volume-2"
                  @click="preview(index)"
                  >{{ opt }}</UButton
                >
              </div>
              <p class="finding" aria-live="polite">
                <span v-if="muted">Audio is unavailable here. </span>
                {{
                  chosen !== undefined
                    ? entry.findings[chosen]
                    : 'Pick a cue to hear it and see what changes.'
                }}
              </p>
              <button class="back" type="button" @click="flip($event)">
                Back to the note
              </button>
            </div>
          </div>
        </section>
        <nav aria-label="More notes">
          <button
            v-for="(n, i) in notes"
            :key="n.title"
            type="button"
            :aria-current="current === i ? 'page' : undefined"
            @click="flip($event, i)"
          >
            <span>0{{ i + 1 }}</span>
            <span class="thumb"
              ><SafeArtwork :src="n.art" ratio="1 / 1"
            /></span>
            <b>{{ n.title }}</b>
            <UIcon name="i-lucide-arrow-up-right" aria-hidden="true" />
          </button>
        </nav>
        <div class="credits">
          <p>Try your cue with a friend. What did they imagine?</p>
          <a :href="links.book" target="_blank" rel="noopener noreferrer"
            >Meet the makers <UIcon name="i-lucide-arrow-up-right"
          /></a>
          <a :href="links.game" target="_blank" rel="noopener noreferrer"
            >Play Threadbare <UIcon name="i-lucide-arrow-up-right"
          /></a>
        </div>
      </div>
    </main>
  </AppPage>
</template>

<style scoped>
.journal {
  color: #191e38;
  background: #f7f1df;
  container-type: inline-size;
  overflow-wrap: anywhere;
}
.paper {
  max-width: 1480px;
  padding: clamp(20px, 4.7cqi, 68px);
  padding-top: clamp(18px, 2.4cqi, 36px);
  margin: auto;
}
header,
.mast,
.tools,
.credits,
figcaption,
.credits a {
  display: flex;
  align-items: center;
}
header {
  gap: 2cqi;
  justify-content: space-between;
  border-bottom: 3px solid;
  padding-bottom: 2cqi;
}
.mast {
  gap: 1.8cqi;
  margin-right: auto;
}
h1,
h2,
header strong,
nav b {
  font-family: Georgia, 'Times New Roman', serif;
  color: inherit;
}
h1 {
  font-size: min(9.52cqi, 8.95rem);
  line-height: 1;
  font-weight: 700;
  letter-spacing: -0.072em;
  white-space: nowrap;
}
.mast svg {
  width: 7.3cqi;
  max-width: 109px;
  transform: rotate(-6deg);
}
header p {
  font-size: clamp(13px, 1.27cqi, 19px);
  font-weight: 600;
  line-height: 1.25;
}
header strong {
  white-space: nowrap;
  flex-shrink: 0;
  font-size: clamp(15px, 1.88cqi, 28px);
  font-style: italic;
  line-height: 1.05;
  border-inline-start: 1px solid;
  padding-inline-start: 2.4cqi;
  text-align: right;
}
.feature {
  display: grid;
  grid-template-columns: minmax(0, 1.14fr) minmax(0, 1fr);
  gap: 5cqi;
  align-items: center;
  padding: clamp(24px, 3.5cqi, 52px) 0;
}
.feature:focus,
.story:focus {
  outline: 0;
}
figure {
  min-width: 0;
  transform: rotate(-1.8deg);
  transition: transform 0.24s ease-out;
}
.print {
  isolation: isolate;
  position: relative;
  aspect-ratio: 1.445;
  background: var(--plate);
  overflow: hidden;
}
.print svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.silhouette {
  position: absolute;
  inset: 0;
  filter: drop-shadow(3px 6px 0 #1d182b73);
}
.silhouette img {
  position: absolute;
  height: 100%;
  width: 116%;
  left: -9%;
  top: 0%;
  max-width: none;
  image-rendering: pixelated;
  clip-path: polygon(
    31.25% 30%,
    38.54% 19.29%,
    57.08% 17.14%,
    62.5% 22.5%,
    65.42% 22.5%,
    63.96% 11.07%,
    72.08% 17.14%,
    80.42% 11.07%,
    80.42% 20%,
    88.13% 27.86%,
    81.46% 36.79%,
    81.67% 49.64%,
    74.38% 43.57%,
    73.13% 52.14%,
    68.13% 57.14%,
    66.67% 66.43%,
    62.08% 71.07%,
    65% 84.64%,
    55% 85.36%,
    51.25% 92.5%,
    41.46% 92.5%,
    31.46% 83.93%,
    27.08% 72.5%,
    27.71% 59.29%,
    33.96% 45.36%,
    42.29% 42.86%,
    41.88% 38.93%,
    38.13% 40.36%,
    31.04% 45.36%
  );
  transform: translate(-6%, -1%) rotate(-4deg) scale(1.07);
}
.cut1 .silhouette img {
  clip-path: polygon(
    38% 7%,
    57% 7%,
    64% 24%,
    60% 46%,
    64% 60%,
    59% 67%,
    55% 64%,
    56% 80%,
    41% 80%,
    40% 70%,
    35% 67%,
    37% 56%,
    32% 45%,
    36% 29%
  );
  transform: rotate(10deg) scale(1.15);
}
.cut2 .silhouette img {
  clip-path: polygon(49% 69%, 62% 69%, 62% 91%, 56% 97%, 49% 91%);
  transform-origin: 55% 83%;
  transform: translate(-5%, -33%) rotate(3deg) scale(2.9);
}
.sticker {
  position: absolute;
  top: 2%;
  right: 2%;
  width: 17%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: white;
  transform: rotate(14deg);
  box-shadow: 0 5px 3px #1b194435;
  transition: transform 0.26s ease-out;
  overflow: hidden;
}
.sticker img {
  width: 100%;
  height: 100%;
  transform: scale(1.07);
}
.sound {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2.3%;
  background: var(--paper);
  transform: rotate(8deg);
  position: absolute;
  bottom: 5%;
  left: 4%;
  width: 26%;
  height: 16%;
}
.sound i {
  background: #191e38;
  width: 2.8%;
}
figcaption {
  flex-wrap: wrap;
  gap: 2px 1.2em;
  justify-content: space-between;
  padding: 12px 0 3px;
  font-size: clamp(13px, 1.12cqi, 17px);
  line-height: 1.3;
}
.tag,
nav button > span:first-child,
.tools > span {
  font:
    600 clamp(12px, 1.05cqi, 16px)/1.2 'Courier New',
    monospace;
}
.tag {
  text-transform: uppercase;
  letter-spacing: 0.08em;
}
h2 {
  font-size: clamp(36px, 5.55cqi, 84px);
  line-height: 0.98;
  font-weight: 700;
  letter-spacing: -0.055em;
  margin: 0.25em 0;
  text-wrap: balance;
}
h2.small-title {
  font-size: clamp(30px, 3.8cqi, 58px);
}
.page p {
  font-size: clamp(16px, 1.35cqi, 21px);
  line-height: 1.48;
  max-width: 47ch;
}
.tools {
  gap: 12px;
  flex-wrap: wrap;
  margin-top: clamp(18px, 2.2cqi, 32px);
}
.finding {
  min-height: 3lh;
  padding: 12px 0;
}
.back,
.credits a {
  text-decoration: underline;
  text-underline-offset: 4px;
  font-weight: 700;
  min-height: 44px;
}
nav {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-block: 2px solid;
}
nav button {
  display: flex;
  align-items: center;
  gap: 1.1cqi;
  text-align: left;
  padding: 1.5cqi 1.2cqi;
  transition: background-color 0.16s ease-out;
}
nav button + button {
  border-left: 1px solid;
}
nav button[aria-current] {
  background: #eee4ca;
}
nav button > span:first-child {
  flex-shrink: 0;
  white-space: nowrap;
}
nav button .thumb {
  width: clamp(48px, 4.7cqi, 74px);
  flex-shrink: 0;
}
nav button > span:last-child {
  font-size: 20px;
  flex-shrink: 0;
  margin-left: auto;
}
nav b {
  font-size: clamp(17px, 1.58cqi, 24px);
  line-height: 1.12;
  letter-spacing: -0.03em;
}
.credits {
  gap: 4px 2.2cqi;
  flex-wrap: wrap;
  padding: 20px 0;
  font-size: 15px;
}
.credits p {
  margin-right: auto;
}
button {
  cursor: pointer;
}
button:focus-visible,
a:focus-visible {
  outline: 3px solid #2642c8;
  outline-offset: 3px;
  position: relative;
  z-index: 2;
}
@media (hover: hover) {
  nav button:hover {
    background: #e3dac0;
  }
  figure:hover {
    transform: rotate(-0.5deg);
  }
  figure:hover .sticker {
    transform: rotate(0deg) translateY(-5%);
  }
}
.moving .page,
.moving figure {
  animation: unfold 0.24s cubic-bezier(0.2, 0.7, 0.2, 1);
}
@keyframes unfold {
  from {
    opacity: 0.35;
    transform: translateY(7px) rotate(1deg);
  }
}
@container (max-width:810px) {
  header {
    flex-wrap: wrap;
    padding-bottom: 17px;
  }
  .mast {
    width: 100%;
    justify-content: space-between;
    gap: 0;
  }
  h1 {
    font-size: 14.25cqi;
  }
  .mast svg {
    width: 12cqi;
  }
  header strong {
    font-size: 16px;
  }
  .feature {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  .story {
    order: -1;
  }
  h2 {
    font-size: clamp(36px, 8cqi, 60px);
  }
  .print {
    aspect-ratio: 1.6;
  }
  nav {
    grid-template-columns: 1fr;
  }
  nav button {
    gap: 14px;
    padding: 10px 6px;
  }
  nav button + button {
    border-left: 0;
    border-top: 1px solid;
  }
  .credits p {
    width: 100%;
  }
}
@media (prefers-reduced-motion: reduce) {
  .journal *,
  .moving .page,
  .moving figure {
    animation: none !important;
    transition: none !important;
  }
  figure:hover {
    transform: rotate(-1.8deg);
  }
  figure:hover .sticker {
    transform: rotate(14deg);
  }
}
</style>
