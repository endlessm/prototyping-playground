<!-- @studio-id wsj77hjmjj5fw1b9 -->
<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import Terrain from '../../_hero04/23/Terrain.vue'
import { spans, doors } from '../../_hero04/23/routes'
import { endstar, links, skills } from '../../_revised/content'
const span = ref(0)
const door = ref(1)
const progress = ref(0)
const running = ref(false)
const previous = ref<{ span: number; door: number; story: string } | null>(null)
const used = computed(
  () => spans[span.value]!.charge + doors[door.value]!.charge,
)
const clears = computed(() => used.value <= 1)
const feedback = computed(() =>
  clears.value
    ? spans[span.value]!.verb +
      ', ' +
      doors[door.value]!.verb +
      ' and reached daylight.'
    : 'The spring pad spent your only charge. The gate stayed shut.',
)
const currentTest = computed(() =>
  previous.value?.span === span.value && previous.value.door === door.value
    ? previous.value
    : null,
)
const notes = computed(() =>
  currentTest.value
    ? 'data:text/plain;charset=utf-8,' +
      encodeURIComponent(
        'Endless Studios: Daylight Run\n\nYour route\n' +
          spans[span.value]!.label +
          ' + ' +
          doors[door.value]!.label +
          '\nCharge used: ' +
          used.value +
          ' of 1\n\nPlaytest\n' +
          currentTest.value.story,
      )
    : undefined,
)
const artBroken = ref(false)
const toolBroken = ref(false)
let pending = 0
function stop() {
  running.value = false
  cancelAnimationFrame(pending)
}
onBeforeUnmount(stop)
function edit(which: 'span' | 'door', index: number) {
  if ((which === 'span' ? span.value : door.value) === index) return
  stop()
  progress.value = 0
  if (which === 'span') span.value = index
  else door.value = index
}
function run(viaKey = false) {
  stop()
  previous.value = null
  progress.value = 0
  function finish() {
    progress.value = 1
    running.value = false
    previous.value = {
      span: span.value,
      door: door.value,
      story: feedback.value,
    }
  }
  if (viaKey || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    finish()
    return
  }
  running.value = true
  const start = performance.now()
  function next(t: number) {
    progress.value = Math.min(1, (t - start) / 1800)
    if (progress.value >= 1) finish()
    else pending = requestAnimationFrame(next)
  }
  pending = requestAnimationFrame(next)
}
</script>
<script lang="ts">
export const system = { user: null, shell: true }
</script>
<template>
  <div class="day-run">
    <section class="canyon">
      <div class="canyon-inner">
        <header>
          <div class="eyebrow">
            <UIcon name="i-lucide-mountain-snow" /> Endless Studios · Build a
            level
          </div>
          <h1>Even the boss <em>wants out.</em></h1>
          <p>
            Put the pieces in place and guide a final boss to daylight. You have
            one charge to get there.
          </p>
          <small>About 1 min · No account needed</small>
        </header>
        <div class="map-side">
          <div class="map-art">
            <Terrain
              :span="span"
              :door="door"
              :frame="progress"
              :pass="clears"
            />
            <span class="practice"
              ><UIcon name="i-lucide-flask-conical" /> Original practice
              level</span
            >
            <span class="charge" :class="{ over: used > 1 }" aria-live="polite"
              ><UIcon name="i-lucide-battery-charging" /> {{ used }} / 1 charge
              used</span
            >
          </div>
          <div class="controls">
            <fieldset>
              <legend>Cross the gap</legend>
              <button
                v-for="(item, i) in spans"
                :key="item.label"
                :aria-pressed="span === i"
                @click="edit('span', i)"
              >
                {{ item.label
                }}<span>{{ item.charge ? '1 charge' : 'Free' }}</span>
              </button>
            </fieldset>
            <fieldset>
              <legend>Open the gate</legend>
              <button
                v-for="(item, i) in doors"
                :key="item.label"
                :aria-pressed="door === i"
                @click="edit('door', i)"
              >
                {{ item.label
                }}<span>{{ item.charge ? '1 charge' : 'Free' }}</span>
              </button>
            </fieldset>
            <UButton
              size="xl"
              class="run-button"
              icon="i-lucide-play"
              @click="run($event.detail === 0)"
              >{{ running ? 'Restart' : 'Test my route' }}</UButton
            >
          </div>
          <p class="feedback" role="status">
            {{
              currentTest?.story ||
              (running
                ? 'Testing the route…'
                : 'Try both tools. Some combinations use more charge than you have.')
            }}
          </p>
          <a
            v-if="notes && !running"
            class="notes"
            :href="notes"
            download="daylight-run.txt"
            ><UIcon name="i-lucide-download" /> Keep my tested route</a
          >
        </div>
      </div>
    </section>
    <section class="proof">
      <figure>
        <div class="game-art">
          <img
            v-if="endstar && !artBroken"
            :src="endstar"
            alt="Endstar world-building tool artwork"
            @error="artBroken = true"
          />
          <div v-else class="fallback">
            <UIcon name="i-lucide-mountain" /><span>Endstar</span>
          </div>
        </div>
        <figcaption>Endstar <span>3D game-making tool</span></figcaption>
      </figure>
      <div>
        <div class="eyebrow">The real games that spark ideas</div>
        <h2>In their game, the boss was the player.</h2>
        <p>
          Two Arizona State University students made
          <strong>Dungeon Unexplorer</strong> in Endstar. Their final boss
          solves puzzles to reach the surface. Daylight Run is a separate
          practice level inspired by that idea.
        </p>
        <a :href="links.challenge" target="_blank" rel="noopener noreferrer"
          >Read their story <UIcon name="i-lucide-arrow-up-right"
        /></a>
        <a :href="links.endstar" target="_blank" rel="noopener noreferrer"
          >Explore Endstar <UIcon name="i-lucide-arrow-up-right"
        /></a>
      </div>
      <img
        v-if="skills[3]?.art && !toolBroken"
        :src="skills[3].art"
        alt=""
        class="clay-tool"
        @error="toolBroken = true"
      />
    </section>
  </div>
</template>
<style scoped src="../../_hero04/23/run.css"></style>
