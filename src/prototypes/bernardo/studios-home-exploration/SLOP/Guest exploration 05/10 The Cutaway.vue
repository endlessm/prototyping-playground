<!-- @studio-id ss953d1mcf93z5wa -->
<script lang="ts">
export const system = { user: null, shell: true }
</script>
<script setup lang="ts">
import { computed, ref, onBeforeUnmount } from 'vue'
import AppPage from '~/components/App/AppPage.vue'
import { links, quests, skills } from '../../_revised/content'
import village from '../../_home/art/game-purple.webp'
import SafeArtwork from '../../_hero04/shared/SafeArtwork.vue'
import Spectrum from '../../_community05/910/Spectrum.vue'
import { chime } from '../../_community05/910/chime'

const story = quests.find((q) => q.name.startsWith('Renya'))
const keys = skills.find((s) => s.key === 'music-sound')
const packed = ref(false)
const scale = [
  ['C', 261.63],
  ['D', 293.66],
  ['E', 329.63],
  ['G', 392],
  ['A', 440],
  ['C⁵', 523.25],
] as const
const pattern = ref([1, 3, 4])
const notes = computed(() => pattern.value.map((k) => scale[k]!))
const tune = computed(() =>
  pattern.value.reduce((a, b) => a * scale.length + b, 0),
)
const status = ref('')
const beat = ref(-1)
const previewed = ref('')
let audio: HTMLAudioElement | undefined
let url = ''
let frame = 0

function stop() {
  if (audio) {
    audio.onended = null
    audio.pause()
    audio = undefined
  }
  cancelAnimationFrame(frame)
  beat.value = -1
}
function clear() {
  stop()
  if (url) URL.revokeObjectURL(url)
  previewed.value = ''
  url = ''
  status.value = ''
}
function change(i: number) {
  clear()
  pattern.value[i] = (pattern.value[i]! + 1) % scale.length
}
async function play() {
  if (audio) {
    stop()
    return
  }
  if (!url) url = chime(notes.value.map((n) => n[1]))
  const track = new Audio(url)
  audio = track
  status.value = ''
  track.onended = () => {
    if (audio !== track) return
    previewed.value = url
    stop()
  }
  try {
    await track.play()
    function tick() {
      if (audio !== track) return
      beat.value = Math.min(2, Math.floor(track.currentTime / 0.4))
      frame = requestAnimationFrame(tick)
    }
    tick()
  } catch {
    if (audio === track) {
      stop()
      status.value =
        'Audio could not play. Check your browser’s sound settings and try again.'
    }
  }
}
onBeforeUnmount(clear)
</script>
<template>
  <AppPage>
    <main class="cutaway">
      <section class="studio" aria-labelledby="cue-title">
        <div class="cue-intro">
          <p class="cue-type">
            <UIcon name="i-lucide-headphones" aria-hidden="true" /> Threadbare /
            Music &amp; Sound
          </p>
          <h1 id="cue-title">What does<br />a lost soul<br />sound like?</h1>
          <p class="story">
            In <em>Renya: Beyond Sorrow</em>, listening helps lost souls find
            their way. Give one a voice in three notes.
          </p>
        </div>
        <figure class="object">
          <div
            class="plates"
            :class="{ packed }"
            aria-label="A study in three layers: Threadbare scenery, Renya and your sound."
            role="img"
          >
            <div class="lines" aria-hidden="true"><i /><i /><i /><i /></div>
            <div class="plate floor">
              <SafeArtwork :src="village" ratio="1.85" />
            </div>
            <div class="plate actor">
              <SafeArtwork :src="story?.art" ratio="1.85" />
            </div>
            <div class="plate score"><Spectrum :cue="tune" :beat="beat" /></div>
          </div>
          <button
            class="toggle"
            type="button"
            :aria-pressed="packed"
            @click="packed = !packed"
          >
            <UIcon
              :name="
                packed ? 'i-lucide-unfold-vertical' : 'i-lucide-fold-vertical'
              "
              aria-hidden="true"
            />
            {{ packed ? 'Separate the layers' : 'Stack the layers' }}
          </button>
        </figure>
        <div class="controls">
          <p id="cue-help">Tap a note to change it.</p>
          <div
            class="flex items-center gap-2 flex-wrap"
            role="group"
            aria-labelledby="cue-help"
          >
            <button
              v-for="(note, i) of notes"
              :key="i"
              class="note"
              type="button"
              :aria-label="
                'Note ' + (i + 1) + ': ' + note[0] + '. Change pitch'
              "
              :class="{ active: beat === i }"
              @click="change(i)"
            >
              {{ note[0] }}
            </button>
            <UButton
              class="listen"
              color="primary"
              size="xl"
              :icon="beat === -1 ? 'i-lucide-play' : 'i-lucide-square'"
              @click="play"
              >{{ beat === -1 ? 'Play cue' : 'Stop' }}</UButton
            >
          </div>
          <div class="result" aria-live="polite">
            <span v-if="status">{{ status }}</span>
            <a
              v-else-if="previewed"
              :href="previewed"
              download="my-three-note-cue.wav"
              class="download"
            >
              <UIcon name="i-lucide-download" aria-hidden="true" /> Save your
              sound (.wav)
            </a>
          </div>
        </div>
      </section>
      <section class="credit">
        <SafeArtwork :src="keys?.art" class="keyboard" ratio="1" />
        <div>
          <h2>Meet the makers of Renya</h2>
          <p>
            Students at
            {{ story?.credit || 'Universidad Tecnológica del Perú' }} built this
            story for Threadbare. Your cue is a new interpretation, separate
            from the game.
          </p>
        </div>
        <UButton
          external
          target="_blank"
          rel="noopener noreferrer"
          :to="links.book"
          trailing-icon="i-lucide-arrow-up-right"
          color="neutral"
          size="xl"
          >Explore the storybook</UButton
        >
      </section>
    </main>
  </AppPage>
</template>
<style scoped>
.cutaway {
  container-type: inline-size;
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --paper: #ffeed5;
  --ink: #1d122d;
  overflow-wrap: anywhere;
  background: var(--paper);
  color: var(--ink);
}
.studio {
  display: grid;
  grid-template-columns: 43% 57%;
  grid-template-rows: auto auto;
  isolation: isolate;
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(
      ellipse 60% 95% at 84% 51%,
      #413270 0,
      #2a1c44 56%,
      transparent 97%
    ),
    #1b112a;
  padding: 3cqw 3% 2cqw 5%;
  color: var(--paper);
}
.studio:before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background-image: radial-gradient(#e6d5ff44 1px, transparent 1px);
  background-size: 26px 26px;
  mask-image: linear-gradient(to left, black, transparent 72%);
}
.cue-intro {
  align-self: end;
  z-index: 1;
  color: var(--paper);
}
.cue-type {
  font-weight: 650;
  display: flex;
  align-items: center;
  gap: 0.65em;
  font-size: clamp(0.95rem, 1.25cqw, 1.25rem);
}
.cue-type span {
  font-size: 1.3em;
}
h1 {
  color: var(--paper);
  font-size: clamp(3.8rem, 7.18cqw, 9rem);
  line-height: 0.94;
  font-weight: 800;
  letter-spacing: -0.038em;
  margin: 0.38em 0 0.32em;
}
.story {
  font-size: clamp(1rem, 1.42cqw, 1.45rem);
  max-width: 36ch;
  line-height: 1.5;
  color: #f2e9fc;
}
.controls {
  align-self: start;
  position: relative;
  margin-top: 2em;
}
.controls p {
  margin-bottom: 0.6em;
  font-size: 1rem;
  font-weight: 600;
}
.note,
.toggle,
.download {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5em;
  cursor: pointer;
  touch-action: manipulation;
  min-height: 44px;
}
.note {
  font:
    600 1.45rem/1 Georgia,
    serif;
  width: clamp(50px, 4cqw, 68px);
  aspect-ratio: 1;
  border: 1px solid #bca5db;
  background: #352549;
  border-radius: 0.45rem;
  box-shadow: inset 0 -4px #0004;
}
.note.active {
  color: #301733;
  background: #ffdaa5;
  border-color: #ffdaa5;
}
.listen {
  min-height: clamp(50px, 4cqw, 68px);
  min-width: 7rem;
  justify-content: center;
}
.note:focus-visible,
.toggle:focus-visible,
.download:focus-visible {
  outline: 3px solid var(--paper);
  outline-offset: 4px;
}
.result {
  min-height: 48px;
  padding-top: 0.35em;
}
.download {
  text-decoration: underline;
  text-underline-offset: 0.25em;
  font-weight: 600;
}
.object {
  grid-column: 2;
  grid-row: 1 / span 2;
  display: flex;
  align-self: center;
  flex-direction: column;
  align-items: center;
}
.plates {
  position: relative;
  width: 100%;
  max-width: 680px;
  aspect-ratio: 1;
}
.plate {
  position: absolute;
  width: 68%;
  height: 37%;
  top: 31.5%;
  left: 16%;
  border-radius: 3%;
  overflow: hidden;
  transform: translateY(var(--lift, 0%)) matrix(1, -0.29, 0.65, 0.58, 0, 0);
  border: 2px solid var(--edge, #f0cbfb);
  box-shadow:
    0 3px var(--edge, #bba2de),
    0 8px #130a2266,
    0 45px 55px #1105235e;
}
.lines {
  position: absolute;
  inset: 0;
}
.lines i {
  position: absolute;
  top: 30.5%;
  height: 52%;
  left: 4%;
  border-left: 1px dashed #ffd9f388;
}
.lines i:nth-child(2) {
  left: 72%;
  top: 11%;
}
.lines i:nth-child(3) {
  left: 28%;
  top: 52%;
}
.lines i:nth-child(4) {
  left: 96%;
  top: 33%;
}
.floor {
  --edge: #99ceb7;
  --lift: 70%;
}
.actor {
  --edge: #fee5ac;
}
.score {
  --lift: -70%;
  background: linear-gradient(123deg, #4d3f88cf, #7457a8b0 62%, #514393ef);
  --edge: #e0ccff;
}
.packed .lines {
  opacity: 0;
}
.packed .plate {
  --lift: 1%;
  transform: translateY(var(--lift)) matrix(0.98, -0.11, 0.06, 0.98, 0, 0);
}
.packed .score {
  --lift: -4%;
  opacity: 0.44;
}
.packed .floor {
  --lift: 6%;
}
.toggle {
  margin-top: -1cqw;
  font-weight: 650;
  text-decoration: underline;
  text-underline-offset: 0.24em;
  z-index: 1;
}
.credit {
  display: flex;
  align-items: center;
  gap: 2.5cqw;
  padding: 1.3cqw 5%;
}
.credit h2 {
  font-size: clamp(1.45rem, 2.4cqw, 2.8rem);
  line-height: 1.15;
  font-weight: 750;
  letter-spacing: -0.04em;
  margin-bottom: 0.32em;
}
.credit p {
  max-width: 65ch;
}
.credit a {
  flex: none;
  margin-left: auto;
  min-height: 44px;
  white-space: normal;
}
.credit .keyboard {
  flex: none;
  width: 10%;
  max-width: 130px;
  mix-blend-mode: multiply;
}
@media (prefers-reduced-motion: no-preference) {
  .plate {
    transition:
      transform 0.28s var(--ease-out),
      opacity 0.18s var(--ease-out);
  }
  .lines {
    transition: opacity 0.2s var(--ease-out);
  }
  .note {
    transition: transform 0.12s var(--ease-out);
  }
  .note:active {
    transform: scale(0.95);
  }
}
@media (hover: hover) and (pointer: fine) {
  .note:hover:not(.active) {
    background: #50376e;
  }
  .toggle:hover {
    color: #fff;
  }
}
@container (max-width:850px) {
  .studio {
    grid-template-columns: 1fr;
    padding: 28px 6% 12px;
  }
  .object {
    grid-column: 1;
    grid-row: auto;
    width: 100%;
    max-width: 470px;
    justify-self: center;
  }
  .story {
    max-width: 43ch;
  }
  h1 {
    font-size: clamp(2.9rem, 13.8cqw, 5.5rem);
  }
  .controls {
    margin-top: 16px;
    justify-self: center;
    text-align: center;
  }
  .controls > div {
    justify-content: center;
  }
  .credit {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 24px 6%;
  }
  .credit .keyboard {
    width: 120px;
  }
  .credit a {
    margin: 0;
    justify-self: start;
  }
  .toggle {
    margin-top: 0;
  }
}
@container (max-width:347px) {
  .note {
    width: 44px;
    font-size: 1.15rem;
  }
  .listen {
    min-width: 105px;
    padding-inline: 0.55rem;
    min-height: 44px;
  }
}
</style>
