<!-- @studio-id emyp5z85wss09j3d -->
<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { skills, links, quests, endstar } from '../../_revised/content'
import { renderCue, pitches, step } from '../../_synthesis/45/cue'

const exhibits = [
  {
    name: quests[1]!.name,
    art: quests[1]!.art,
    source: 'Threadbare',
    credit: quests[1]!.credit,
    description: quests[1]!.pitch,
    event: 'The coat is complete',
    music: [0, 2, 3, 4],
    url: links.book,
  },
  {
    name: quests[0]!.name,
    art: quests[0]!.art,
    source: 'Threadbare',
    credit: quests[0]!.credit,
    description: quests[0]!.pitch,
    event: 'A hidden clue appears',
    music: [3, 2, 4, 1],
    url: links.book,
  },
  {
    name: 'Dungeon Unexplorer',
    art: endstar,
    source: 'Endstar',
    credit: 'ASU Game Maker Spark Challenge',
    description:
      'Two ASU students made a game where the final boss solves puzzles to escape into daylight.',
    event: 'The first ray of daylight',
    music: [1, 0, 2, 4],
    url: links.challenge,
  },
]
const selected = ref(0)
const exhibit = computed(() => exhibits[selected.value]!)
const drafts = ref(exhibits.map((x) => [...x.music]))
const notes = computed(() => drafts.value[selected.value]!)
const score = computed(() =>
  notes.value.map((n) => pitches[n]!.name).join(' · '),
)
const sound = ref<HTMLAudioElement>()
const desk = ref<HTMLElement>()
const gallery = ref<HTMLElement>()
const file = ref('')
const playing = ref(false)
const beat = ref(-1)
const problem = ref(false)
let frame = 0

function stop() {
  cancelAnimationFrame(frame)
  sound.value?.pause()
  playing.value = false
  beat.value = -1
}
function clearPlayback() {
  stop()
  if (file.value) URL.revokeObjectURL(file.value)
  file.value = ''
  problem.value = false
}
onBeforeUnmount(clearPlayback)
function tune(i: number, delta: number) {
  clearPlayback()
  notes.value[i] = (notes.value[i]! + delta + pitches.length) % pitches.length
}
function restore() {
  clearPlayback()
  drafts.value[selected.value] = [...exhibit.value.music]
}
function synchronize() {
  if (!playing.value || !sound.value) return
  beat.value = Math.min(
    Math.floor(sound.value.currentTime / step),
    notes.value.length - 1,
  )
  frame = requestAnimationFrame(synchronize)
}
async function listen() {
  const audio = sound.value
  if (!audio) return
  if (playing.value) return stop()
  if (!file.value) {
    file.value = URL.createObjectURL(renderCue(notes.value))
    audio.src = file.value
  }
  problem.value = false
  audio.currentTime = 0
  playing.value = true
  try {
    await audio.play()
    synchronize()
  } catch (e) {
    if (e instanceof DOMException && e.name === 'AbortError') return
    stop()
    problem.value = true
  }
}
function focusSection(el?: HTMLElement) {
  el?.focus({ preventScroll: true })
  el?.scrollIntoView({ block: 'nearest' })
}
function choose(i: number) {
  if (i !== selected.value) clearPlayback()
  selected.value = i
  focusSection(desk.value)
}
</script>

<script lang="ts">
export const system = { user: null, shell: true }
</script>

<template>
  <div class="invitation">
    <section class="hero">
      <div class="sheet">
        <div class="mark">
          <span class="tag"
            ><UIcon name="i-lucide-audio-lines" /> Open studio</span
          >
          <span>Music &amp; sound</span>
        </div>
        <div class="spread">
          <div class="welcome">
            <h1>Give a game<br />its <em>sound.</em></h1>
            <p>
              Make a four-note jingle for a game moment. Change a note, hear the
              difference and take the sound with you.
            </p>
            <div class="hint">
              <UIcon name="i-lucide-clock-3" /> About a minute · No account
              needed
            </div>
            <button class="story" @click="focusSection(gallery)">
              <img :src="exhibit.art" alt="" />
              <span
                ><small>Inspired by {{ exhibit.source }}</small
                ><strong>{{ exhibit.name }}</strong></span
              >
              <UIcon name="i-lucide-arrow-down" />
            </button>
          </div>
          <div
            ref="desk"
            tabindex="-1"
            class="desk"
            aria-label="Sound workshop"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 480 160"
              fill="none"
              class="staff"
            >
              <path
                v-for="n in 5"
                :key="n"
                :transform="'translate(0 ' + (n - 1) * 8 + ')'"
                d="M0 116 C150 -15 200 170 480 30"
                stroke="currentColor"
              />
              <g fill="currentColor">
                <path
                  d="M83 60l4 13 13 4-13 4-4 13-4-13-13-4 13-4ZM411 28l4 16 16 4-16 4-4 16-4-16-16-4 16-4z"
                />
              </g>
            </svg>
            <img
              class="instrument"
              :src="skills[2]!.art"
              alt=""
              :class="{ singing: playing }"
            />
            <div class="machine">
              <div class="prompt" aria-live="polite">
                <span class="tag">Your cue</span>
                <h2>{{ exhibit.event }}</h2>
              </div>
              <div
                class="keys"
                role="group"
                aria-label="Tune each note. Press to cycle, or use the arrow keys."
              >
                <button
                  v-for="(pitch, i) in notes"
                  :key="i"
                  :style="{ '--pitch': pitch, '--key': pitches[pitch]!.color }"
                  :class="{ playing: beat === i }"
                  :aria-label="
                    'Note ' +
                    (i + 1) +
                    ': ' +
                    pitches[pitch]!.name +
                    '. Press to change.'
                  "
                  @click="tune(i, 1)"
                  @keydown.up.prevent="tune(i, 1)"
                  @keydown.down.prevent="tune(i, -1)"
                >
                  <span
                    >{{ pitches[pitch]!.name }}<UIcon name="i-lucide-plus"
                  /></span>
                </button>
              </div>
              <div class="tools">
                <span>Tap a note to change it</span>
                <button class="reset" @click="restore">
                  <UIcon name="i-lucide-rotate-ccw" />Reset
                </button>
              </div>
              <div class="playline">
                <UButton
                  size="xl"
                  :icon="playing ? 'i-lucide-square' : 'i-lucide-volume-2'"
                  @click="listen"
                  >{{ playing ? 'Stop' : 'Play my sound' }}</UButton
                >
                <a v-if="file" :href="file" download="my-game-cue.wav"
                  ><UIcon name="i-lucide-download" />Save WAV</a
                >
                <span v-else class="notes">{{ score }}</span>
              </div>
              <audio ref="sound" @ended="stop" />
              <p v-if="file" role="status" class="feedback">
                {{
                  problem
                    ? 'Your browser couldn’t play the cue. Save it to listen on your device.'
                    : 'Your cue is private. Save it, or ask a friend to guess the moment from the sound.'
                }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section
      ref="gallery"
      class="sheet exhibits"
      tabindex="-1"
      aria-label="Learner projects"
    >
      <div class="heading">
        <div>
          <span class="tag"
            ><UIcon name="i-lucide-gallery-horizontal-end" />Made by
            learners</span
          >
          <h2>What would <em>this</em> sound like?</h2>
        </div>
        <p>
          Two StoryQuests inside Threadbare and one game made with Endstar. Pick
          a moment to score. These practice sounds aren’t in the games.
        </p>
      </div>
      <div class="gallery">
        <article v-for="(work, i) in exhibits" :key="work.name">
          <div class="print">
            <img
              :src="work.art"
              :alt="
                i === 2
                  ? 'Endstar platform artwork'
                  : work.name + ' StoryQuest artwork'
              "
            />
            <span>{{ i === 2 ? 'Endstar artwork' : 'Threadbare' }}</span>
          </div>
          <div class="caption">
            <a :href="work.url" target="_blank" rel="noopener noreferrer"
              >{{ work.name }}<UIcon name="i-lucide-arrow-up-right"
            /></a>
            <small>{{ work.credit }}</small>
            <p>{{ work.description }}</p>
            <UButton
              size="lg"
              variant="outline"
              :color="i === selected ? 'primary' : 'neutral'"
              icon="i-lucide-music"
              @click="choose(i)"
              >{{
                i === selected ? 'Back to my cue' : 'Score this moment'
              }}</UButton
            >
          </div>
        </article>
      </div>
      <div class="close">
        <img :src="skills[4]!.art" alt="" />
        <p>
          Try a second take together. Choose a note for someone else to change,
          then compare both versions.
        </p>
        <a :href="links.educators" target="_blank" rel="noopener noreferrer"
          >For educators <UIcon name="i-lucide-arrow-up-right"
        /></a>
      </div>
    </section>
  </div>
</template>
<style scoped>
.invitation {
  container-type: inline-size;
  background: #fffdf8;
  color: #382642;
}
.invitation :is(h1, h2, p) {
  margin: 0;
}
.invitation button {
  cursor: pointer;
}
.invitation a,
.reset,
.hint,
.tag,
.story,
.mark,
.tools,
.playline,
.close {
  display: flex;
  align-items: center;
  gap: 8px;
}
.invitation a {
  font-weight: 700;
  min-height: 40px;
  font-size: 14px;
}
.invitation a:hover,
.reset:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.invitation :is(a, button):focus-visible {
  outline: 3px solid #8153aa;
  outline-offset: 4px;
}
.sheet {
  margin: auto;
  width: min(90%, 1240px);
}
.hero {
  isolation: isolate;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 83% 60%, #ffc997, transparent 53%),
    radial-gradient(ellipse at 28% -8%, #fff1bc, transparent 52%),
    linear-gradient(148deg, #fff7ed, #ffebe1 56%, #f8c5cb);
  border-bottom: 1px solid #efbaa2;
}
.mark,
.tools,
.playline,
.close {
  justify-content: space-between;
}
.mark {
  padding: 20px 0;
  border-bottom: 1px solid #73361a3b;
  font-size: 14px;
  font-weight: 600;
}
.tag {
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  font-weight: 800;
  color: #923529;
}
.tag :deep(.iconify) {
  width: 18px;
  height: 18px;
}
.spread {
  position: relative;
  display: grid;
  align-items: center;
  grid-template-columns: 49fr 49fr;
  gap: 2%;
  padding: clamp(44px, 5.7cqw, 84px) 0;
}
.welcome {
  position: relative;
  z-index: 1;
}
.invitation h1,
.heading h2 {
  font-size: clamp(40px, 7.5cqw, 108px);
  line-height: 0.99;
  letter-spacing: -0.03em;
  font-weight: 800;
}
.invitation em {
  font-family: Georgia, serif;
  font-style: italic;
  color: #b63b20;
  font-weight: 400;
  letter-spacing: -0.06em;
  font-size: 1.09em;
}
.welcome p,
.heading p {
  font-size: clamp(16px, 1.9cqw, 22px);
  line-height: 1.52;
  max-width: 35ch;
  margin: 22px 0 14px;
}
.hint {
  font-size: 13px;
  font-weight: 600;
}
.story {
  text-align: left;
  margin-top: 34px;
  gap: 12px;
  max-width: 100%;
  padding: 6px 0;
}
.story img {
  width: 74px;
  aspect-ratio: 1.4;
  object-fit: cover;
  border: 4px solid white;
  box-shadow: 0 3px 10px #36241930;
  transform: rotate(-6deg);
  transition: transform 0.2s ease-out;
}
.story:hover img {
  transform: rotate(0);
}
.story small,
.story strong {
  display: block;
}
.story small {
  font-size: 12px;
}
.story strong {
  font-size: 16px;
}
.story :deep(.iconify) {
  margin-left: 7px;
}
.desk {
  position: relative;
  padding-top: clamp(80px, 9.5cqw, 126px);
}
.staff {
  position: absolute;
  top: -6%;
  width: 142%;
  max-width: none;
  left: -20%;
  color: #c66f51;
  opacity: 0.65;
  pointer-events: none;
}
.instrument {
  position: absolute;
  z-index: 1;
  top: 0;
  left: 50%;
  width: 52%;
  max-width: 254px;
  transform: translate(-50%, -27%) rotate(-9deg);
  mix-blend-mode: multiply;
  pointer-events: none;
  animation: arrive 0.6s cubic-bezier(0.15, 0.78, 0.24, 1);
}
@keyframes arrive {
  from {
    transform: translate(-53%, -17%) rotate(6deg);
    opacity: 0;
  }
}
.instrument.singing {
  animation: bob 0.22s ease-in-out 5;
}
@keyframes bob {
  50% {
    transform: translate(-50%, -30%) rotate(-5deg);
  }
}
.machine {
  position: relative;
  background: #fffdf5;
  border: 1.5px solid #543747;
  border-radius: 27px;
  box-shadow:
    0 7px 0 -1px #dcc3a3,
    0 7px 0 #543747,
    0 19px 30px #5f323722;
  padding: clamp(20px, 2.5cqw, 37px);
  padding-top: clamp(38px, 5cqw, 63px);
}
.prompt {
  text-align: center;
}
.prompt .tag {
  justify-content: center;
  color: #905047;
  font-size: 10px;
}
.prompt h2 {
  font-size: clamp(19px, 2.35cqw, 32px);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.18;
  margin-top: 6px;
}
.keys {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  align-items: end;
  gap: 9px;
  background: repeating-linear-gradient(
    to top,
    #3d284916 0 1px,
    transparent 1px 20%
  );
  height: clamp(116px, 14cqw, 181px);
  margin-top: 15px;
  padding: 0 3px 9px;
}
.keys button {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  border: 1.5px solid #48233d;
  border-radius: 14px 14px 9px 9px;
  background: var(--key);
  box-shadow:
    0 6px 0 -1px color-mix(in srgb, var(--key), black 12%),
    0 6px 0 #48233d,
    inset 0 4px 0 #ffffff73;
  height: calc(46% + var(--pitch) * 13.5%);
  transition:
    height 0.19s ease-out,
    transform 0.13s ease-out,
    box-shadow 0.13s ease-out;
  touch-action: manipulation;
}
.keys button:hover {
  transform: translateY(-3px);
}
.keys button:active,
.keys button.playing {
  transform: translateY(5px);
  box-shadow:
    0 2px 0 #48233d,
    inset 0 3px 5px #5f212b2e;
}
.keys button span {
  font-size: 20px;
  font-weight: 800;
  display: flex;
  align-items: center;
  gap: 4px;
  min-height: 44px;
}
.keys button :deep(.iconify) {
  font-size: 13px;
}
.tools {
  font-size: 13px;
  margin: 4px 0 8px;
}
.reset {
  min-height: 38px;
  font-weight: 700;
}
.playline {
  border-top: 1px dashed #38264259;
  padding-top: 14px;
  flex-wrap: wrap;
}
.notes {
  font-size: 13px;
  letter-spacing: 0.04em;
  font-weight: 700;
}
.playline a {
  font-size: 14px;
}
.machine .feedback {
  font-size: 13px;
  margin: 12px 0 0;
}
.exhibits {
  padding: clamp(38px, 6cqw, 82px) 0 18px;
}
.heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px 35px;
  margin-bottom: 32px;
}
.heading h2 {
  text-wrap: balance;
  font-size: clamp(32px, 4.3cqw, 58px);
  margin-top: 14px;
  line-height: 1.06;
}
.heading p {
  font-size: 16px;
  max-width: 42ch;
  margin: 0;
}
.gallery {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2.6%;
}
.gallery article {
  display: flex;
  flex-direction: column;
}
.print {
  position: relative;
  overflow: hidden;
  background: #ffe4b4;
  border-radius: 12px;
}
.print img {
  width: 100%;
  aspect-ratio: 1.7;
  object-fit: cover;
  transition: transform 0.3s ease-out;
}
.print span {
  position: absolute;
  bottom: 10px;
  left: 10px;
  background: #2d1f36e8;
  color: white;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 700;
  padding: 4px 7px;
}
.gallery article:hover .print img {
  transform: scale(1.04);
}
.caption {
  padding-top: 16px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  flex: 1;
}
.caption a {
  font-size: clamp(18px, 2cqw, 26px);
  line-height: 1.17;
  letter-spacing: -0.02em;
}
.caption small {
  font-size: 13px;
  margin: 3px 0 12px;
}
.caption p {
  font-size: 15px;
  line-height: 1.45;
  flex: 1;
  margin-bottom: 18px;
}
.close {
  border-top: 1px solid #30203920;
  margin-top: 42px;
  padding-top: 22px;
  gap: 14px;
}
.close img {
  width: 84px;
  mix-blend-mode: multiply;
}
.close p {
  flex: 1;
  font-size: 15px;
  max-width: 54ch;
  margin-right: auto;
}
@container (max-width:825px) {
  .spread {
    gap: 4%;
  }
  .notes {
    display: none;
  }
  .playline {
    gap: 8px;
  }
  .staff {
    top: 0;
  }
  .keys button span {
    font-size: 17px;
  }
  .heading {
    flex-wrap: wrap;
  }
  .heading p {
    max-width: 65ch;
  }
}
@container (max-width:690px) {
  .spread,
  .gallery {
    grid-template-columns: 1fr;
    gap: 32px;
  }
  .spread {
    padding-block: 29px 40px;
  }
  .mark {
    padding: 14px 0;
  }
  .story {
    margin-top: 14px;
  }
  .invitation h1 {
    font-size: clamp(38px, 12.6cqw, 68px);
  }
  .welcome p {
    margin: 13px 0 9px;
    max-width: 50ch;
  }
  .desk {
    width: min(100%, 448px);
    margin: auto;
    padding-top: clamp(74px, 20cqw, 103px);
  }
  .instrument {
    width: 46%;
    top: 2%;
  }
  .staff {
    top: -4%;
  }
  .machine {
    padding: 32px 17px 17px;
  }
  .close {
    flex-wrap: wrap;
  }
  .close p {
    flex-basis: 60%;
  }
}
@media (prefers-reduced-motion: reduce) {
  .invitation * {
    animation: none !important;
    transition: none !important;
  }
  .keys button.playing {
    transform: none;
    outline: 2px solid #382642;
  }
  .gallery article:hover .print img {
    transform: none;
  }
}
</style>
