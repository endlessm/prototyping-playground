<!-- @studio-id nr9myaj4jgbbthj9 -->
<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'
import Valley from '../../_synthesis/23/Valley.vue'
import { skills, quests, links } from '../../_revised/content'

const source = quests[2]!
const moments = ['Before the fork', 'At the fork', 'Past the fork'] as const
const editing = ref(false)
const cue = ref(true)
const time = ref(0)
const frame = ref(0.5)
const walking = ref(false)
const done = ref(false)
const heading = ref<HTMLElement>()
const lit = computed(
  () => cue.value && frame.value >= [0.2, 0.5, 0.7][time.value]!,
)
const home = computed(() => cue.value && time.value < 2)
const result = computed(() =>
  !cue.value
    ? 'No light. The traveler takes the left trail.'
    : !home.value
      ? 'The lanterns appeared after the turn. Try lighting them sooner.'
      : time.value === 0
        ? 'The path lit up before the fork. The traveler followed it home.'
        : 'Just in time! The traveler saw the light at the fork and turned right.',
)
const record = computed(
  () =>
    'data:text/plain;charset=utf-8,' +
    encodeURIComponent(
      'Endless Studios · My scene\nThe lantern trail\n\nGoal: Guide the traveler to the cabin on the right.\nCue: ' +
        moments[time.value] +
        '.\nPlaytest: ' +
        result.value +
        '\n\nAsk a playtester: When did you know which way to turn?',
    ),
)
let request = 0
function stop() {
  cancelAnimationFrame(request)
  walking.value = false
}
function reset() {
  stop()
  frame.value = 0.5
  done.value = false
}
onBeforeUnmount(stop)
function play(withLight: boolean) {
  stop()
  cue.value = withLight
  done.value = false
  function finish() {
    frame.value = 1
    walking.value = false
    done.value = true
  }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    finish()
    return
  }
  walking.value = true
  frame.value = 0
  const start = performance.now()
  function tick(t: number) {
    frame.value = Math.min(1, Math.max(0, (t - start) / 2200))
    if (frame.value < 1) request = requestAnimationFrame(tick)
    else finish()
  }
  request = requestAnimationFrame(tick)
}
async function mode(edit: boolean) {
  reset()
  editing.value = edit
  cue.value = true
  time.value = edit ? 2 : 0
  await nextTick()
  heading.value?.focus({ preventScroll: true })
  heading.value?.closest('section')?.scrollIntoView({ block: 'start' })
}
function choose(i: number) {
  reset()
  time.value = i
}
</script>
<script lang="ts">
export const system = { user: null, shell: true }
</script>
<template>
  <div class="trail">
    <section class="twilight">
      <div class="land">
        <div class="copy">
          <div class="eyebrow">
            <UIcon name="i-lucide-sparkles" />{{
              editing
                ? 'Your private scene'
                : 'Make a game with Endless Studios'
            }}
          </div>
          <h1 ref="heading" tabindex="-1">
            <template v-if="editing"
              >When should the lights <em>turn on?</em></template
            ><template v-else>Show the way <em>with light.</em></template>
          </h1>
          <template v-if="!editing">
            <p>
              Two trails. One way home. See what a little light can do, then
              design a clue of your own.
            </p>
            <UButton
              class="fire"
              size="xl"
              trailing-icon="i-lucide-arrow-right"
              @click="mode(true)"
              >Time the lights</UButton
            >
            <small>1 min · No account needed</small>
          </template>
          <template v-else>
            <p>
              Guide the traveler to the cabin on the right. Pick when the
              lanterns come on, then test the walk.
            </p>
            <div
              class="timing"
              role="group"
              aria-label="When the lanterns turn on"
            >
              <button
                v-for="(label, i) in moments"
                :key="label"
                :aria-pressed="time === i"
                @click="choose(i)"
              >
                {{ label }}
              </button>
            </div>
            <UButton
              class="fire"
              size="lg"
              :icon="walking ? 'i-lucide-rotate-ccw' : 'i-lucide-play'"
              @click="play(true)"
              >{{
                walking ? 'Restart walk' : done ? 'Test again' : 'Test my scene'
              }}</UButton
            >
            <button class="exit" @click="mode(false)">Back to example</button>
          </template>
        </div>
        <div class="valley-side">
          <div class="stage">
            <Valley :frame="frame" :lit="lit" :home="home" />
            <div class="scene-label">Practice scene · The lantern trail</div>
          </div>
          <div
            v-if="!editing"
            class="comparison"
            role="group"
            aria-label="Compare the practice scene"
          >
            <button :aria-pressed="!cue" @click="play(false)">
              <UIcon name="i-lucide-play" /> Before: no light
            </button>
            <button :aria-pressed="cue" @click="play(true)">
              <UIcon name="i-lucide-play" /> After: lights on
            </button>
          </div>
          <div v-else class="timeline" aria-hidden="true">
            <div>
              <span :style="{ width: frame * 100 + '%' }" /><i
                :style="{ left: [20, 50, 70][time] + '%' }"
              />
            </div>
            <div class="axis">
              <span>Start</span><span>Fork</span><span>Cabin</span>
            </div>
          </div>
          <p class="outcome" role="status">
            {{
              walking
                ? 'Walking the trail…'
                : done
                  ? result
                  : editing
                    ? 'The marker shows when your lights turn on.'
                    : 'Play both walks to see where the traveler goes.'
            }}
          </p>
          <a
            v-if="editing && done"
            :href="record"
            download="my-lantern-scene.txt"
            class="record"
            ><UIcon name="i-lucide-download" /> Keep my scene notes</a
          >
        </div>
      </div>
    </section>
    <section class="feature">
      <figure>
        <img
          class="print"
          :src="source.art"
          alt="Pixel artwork for Renya: Beyond Sorrow"
        />
        <figcaption>
          {{ source.name }}<span>{{ source.credit }}</span>
        </figcaption>
      </figure>
      <div>
        <div class="eyebrow">The idea behind this exercise</div>
        <h2>What if the clue was a sound?</h2>
        <p>
          In <strong>{{ source.name }}</strong
          >, a StoryQuest made by learners for Threadbare, listening helps lost
          souls find their way.
        </p>
        <p>
          Our practice scene uses light instead. It’s a new example, not a level
          from their game.
        </p>
        <a :href="links.book" target="_blank" rel="noopener noreferrer"
          >Explore learner StoryQuests <UIcon name="i-lucide-arrow-up-right"
        /></a>
      </div>
      <img :src="skills[1]!.art" class="prop" alt="" />
    </section>
    <aside class="further">
      <p>
        <strong>Try it with a friend.</strong> Ask them when they knew which way
        to turn. Adjust the light and try again.
      </p>
      <a :href="links.educators" target="_blank" rel="noopener noreferrer"
        >For educators <UIcon name="i-lucide-arrow-up-right"
      /></a>
    </aside>
  </div>
</template>
<style scoped src="../../_synthesis/23/trail.css"></style>
