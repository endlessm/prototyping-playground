<!-- @studio-id 9r4a2mcsq1s9zc6g -->
<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import SafeArtwork from '../../_hero04/shared/SafeArtwork.vue'
import { stories, links, skills, endstar } from '../../_community05/lead/proof'
const shots = computed(() =>
  [...stories].sort(
    (a, b) => Number(b.name === 'Eldrune') - Number(a.name === 'Eldrune'),
  ),
)
const index = ref(0)
const playing = ref(false)
const pointerChange = ref(false)
const reduced = ref(false)
const item = computed(() => shots.value[index.value] ?? shots.value[0])
const ready = computed(() => shots.value.length > 1)
let timer: number | undefined
let mq: MediaQueryList | undefined
const noMotion = () => {
  reduced.value = !!mq?.matches
  if (reduced.value) pause()
}
onMounted(() => {
  mq = matchMedia('(prefers-reduced-motion: reduce)')
  mq.addEventListener('change', noMotion)
  noMotion()
})
function pause() {
  if (timer !== undefined) window.clearTimeout(timer)
  timer = undefined
  playing.value = false
}
function show(i: number, event?: MouseEvent) {
  if (!shots.value.length) return
  pause()
  pointerChange.value = !!event?.detail && !reduced.value
  index.value = (i + shots.value.length) % shots.value.length
}
function queue() {
  timer = window.setTimeout(() => {
    if (index.value === shots.value.length - 1) {
      pause()
      return
    }
    index.value++
    pointerChange.value = true
    queue()
  }, 2400)
}
function play() {
  if (playing.value) {
    pause()
    return
  }
  if (reduced.value) {
    show(index.value + 1)
    return
  }
  if (!ready.value) return
  if (index.value >= shots.value.length - 1) index.value = 0
  pointerChange.value = true
  playing.value = true
  queue()
}
function keys(e: KeyboardEvent) {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
  e.preventDefault()
  show(index.value + (e.key === 'ArrowRight' ? 1 : -1))
}
onUnmounted(() => {
  pause()
  mq?.removeEventListener('change', noMotion)
})
</script>
<script lang="ts">
export const system = { user: null, shell: true }
</script>

<template>
  <div class="screen-room">
    <div class="banner">
      <div class="wrap">
        <span>Endless Studios</span><span>STUDIO SCREEN / 01</span
        ><a :href="links.book" target="_blank" rel="noopener noreferrer"
          >Community archive <UIcon name="i-lucide-arrow-up-right"
        /></a>
      </div>
    </div>
    <section class="screen-hero wrap" aria-labelledby="screen-title">
      <div class="poster">
        <div class="poster-meta">
          <span>In the studio</span><span>THREADBARE</span>
        </div>
        <h1 id="screen-title">Small teams.<br />Real games.</h1>
        <p>
          See what learners have already put into Threadbare. Then play their
          stories and think about what you’d add.
        </p>
        <a
          :href="links.game"
          target="_blank"
          rel="noopener noreferrer"
          class="action"
          >Play Threadbare <UIcon name="i-lucide-arrow-up-right"
        /></a>
        <div class="poster-foot">
          <span>No account needed to play.</span
          ><span>See artists, designers and storytellers at work.</span>
        </div>
      </div>

      <div
        class="seat"
        role="group"
        aria-label="Learner StoryQuest stills"
        @keydown="keys"
      >
        <div class="marquee">
          <div class="marquee-meta">
            <span
              ><i /> <span v-if="item">On screen</span
              ><span v-else>Coming into focus</span></span
            ><span v-if="item"
              >{{ String(index + 1).padStart(2, '0') }} /
              {{ String(shots.length).padStart(2, '0') }}</span
            >
          </div>
          <div class="still" :class="{ cue: pointerChange }" :key="item?.name">
            <SafeArtwork
              :src="item?.art"
              :alt="
                item?.name ? item.name + ' — official StoryQuest artwork' : ''
              "
              ratio="12 / 7"
            />
          </div>
          <div class="credits" :aria-live="playing ? 'off' : 'polite'">
            <div v-if="item">
              <strong>{{ item.name }}</strong
              ><span>{{ item.credit }}</span>
            </div>
            <div v-else>
              <strong>Stories made by learners</strong
              ><span>Explore the official Threadbare storybook.</span>
            </div>
            <a
              :href="links.book"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Find the learner stories in the Threadbare storybook"
              ><UIcon name="i-lucide-arrow-up-right"
            /></a>
          </div>
        </div>
        <div v-if="ready" class="transport">
          <button aria-label="Previous still" @click="show(index - 1, $event)">
            <UIcon name="i-lucide-arrow-left" />
          </button>
          <button v-if="!reduced" class="play" @click="play">
            <UIcon :name="playing ? 'i-lucide-pause' : 'i-lucide-play'" />
            {{ playing ? 'Pause stills' : 'Play stills' }}
          </button>
          <button aria-label="Next still" @click="show(index + 1, $event)">
            <UIcon name="i-lucide-arrow-right" />
          </button>
        </div>
        <p class="caption">
          Official StoryQuest artwork · Still images, not gameplay footage
        </p>
      </div>
    </section>

    <section class="below" aria-labelledby="notes-title">
      <div class="wrap notes">
        <div>
          <div class="micro">AFTER THE SCREENING</div>
          <h2 id="notes-title">Look closer. Then try your own version.</h2>
          <p>
            Go from playing to asking how a moment works. Here’s one prompt to
            take into the next game you make.
          </p>
        </div>
        <div class="story-notes">
          <div v-if="item" class="reflection">
            <SafeArtwork :src="skills[4]?.art" alt="" ratio="1 / 1" />
            <div>
              <small>{{ item.genre }}</small
              ><strong>{{ item.name }}</strong>
              <p>{{ item.intro }}</p>
              <p class="prompt">{{ item.prompt }}</p>
            </div>
          </div>
          <div v-else class="reflection">
            <div>
              <strong>Start with one place</strong>
              <p>
                What could a player learn from the way you arrange a room,
                before anyone says a word?
              </p>
            </div>
          </div>
          <div class="paths">
            <a :href="links.book" target="_blank" rel="noopener noreferrer"
              >Find a StoryQuest <UIcon name="i-lucide-arrow-up-right"
            /></a>
            <a :href="links.challenge" target="_blank" rel="noopener noreferrer"
              >See what learners built with Endstar
              <UIcon name="i-lucide-arrow-up-right"
            /></a>
            <a :href="links.educators" target="_blank" rel="noopener noreferrer"
              >For educators <UIcon name="i-lucide-arrow-up-right"
            /></a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
<style scoped src="../../_community05/lead/screen.css"></style>
