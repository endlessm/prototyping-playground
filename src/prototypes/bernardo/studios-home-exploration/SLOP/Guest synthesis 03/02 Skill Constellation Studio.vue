<!-- @studio-id kw924016f7z291ed -->
<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { skills, quests, links, endstar } from '../../_revised/content'
import Workbench from '../../_revised/Workbench.vue'

const stars = [
  {
    title: 'Story',
    skill: 4,
    story: 0,
    action: 'Shape a story',
    hook: 'How do you get a player to care?',
    lesson:
      'Give them someone to look for. Try two different first lines and see what happens when the player knocks.',
    wire: 'M148 75 Q227 8 344 109',
  },
  {
    title: 'Art',
    skill: 0,
    story: 3,
    action: 'Color a forest',
    hook: 'How big can a problem feel?',
    lesson:
      'Nora looks tiny beside her homework. Try another way to show a feeling: change the light in a forest.',
    wire: 'M852 75 Q758 2 656 109',
  },
  {
    title: 'Sound',
    skill: 2,
    story: 2,
    action: 'Try a sound cue',
    hook: 'What would a discovery sound like?',
    lesson:
      'Listening helps the player find a way forward. Try two melodies to decide which one could signal a clue.',
    wire: 'M148 285 Q218 365 344 248',
  },
  {
    title: 'Gameplay',
    skill: 3,
    story: 1,
    action: 'Design a jump',
    hook: 'What makes a crossing interesting?',
    lesson:
      'In El Abrigo, the cold makes the pass a puzzle. In your version, a gap changes which jump will work.',
    wire: 'M852 285 Q791 354 656 248',
  },
] as const

const active = ref(0)
const star = computed(() => stars[active.value]!)
const story = computed(() => quests[star.value.story]!)
const skill = computed(() => skills[star.value.skill]!)
const opened = ref(false)
const lab = ref<HTMLElement>()
const map = ref<HTMLElement>()
const buttons = ref<HTMLButtonElement[]>([])
function choose(index: number) {
  if (active.value !== index) {
    active.value = index
    opened.value = false
  }
}
function move(e: KeyboardEvent) {
  const direction = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -2, ArrowDown: 2 }[
    e.key
  ]
  if (!direction) return
  e.preventDefault()
  const from = buttons.value.indexOf(e.currentTarget as HTMLButtonElement)
  choose((from + stars.length + direction) % stars.length)
  buttons.value[active.value]?.focus({ preventScroll: true })
}
async function start() {
  opened.value = true
  await nextTick()
  lab.value?.focus({ preventScroll: true })
  lab.value?.scrollIntoView({ block: 'start' })
}
function back() {
  map.value?.scrollIntoView({ block: 'center' })
  buttons.value[active.value]?.focus({ preventScroll: true })
}
</script>
<script lang="ts">
export const system = { user: null, shell: true }
</script>
<template>
  <div class="constellation">
    <section class="sky" :style="{ '--tint': skill.color }">
      <header>
        <h1>Make games <em>your way.</em></h1>
        <p>
          Pick a skill to see what learners made in Threadbare. Then try it
          yourself.
        </p>
      </header>
      <div ref="map" class="map">
        <svg
          viewBox="0 0 1000 360"
          aria-hidden="true"
          class="wires"
          preserveAspectRatio="none"
        >
          <path v-for="s in stars" :key="s.title" :d="s.wire" />
          <path class="lit" :key="star.title" :d="star.wire" pathLength="1" />
        </svg>
        <div class="nodes" role="group" aria-label="Choose a skill">
          <button
            v-for="(s, i) in stars"
            :key="s.title"
            ref="buttons"
            :aria-pressed="active === i"
            @keydown="move"
            @click="choose(i)"
          >
            <img :src="skills[s.skill]!.art" alt="" />
            <span
              ><UIcon v-if="active === i" name="i-lucide-check" />{{
                s.title
              }}</span
            >
          </button>
        </div>
        <div class="poster" aria-live="polite" aria-atomic="true">
          <figure :key="story.name">
            <img :src="story.art" :alt="story.name + ' artwork'" />
            <figcaption>
              <strong>{{ story.name }}</strong>
              <span>{{ story.credit }}</span>
            </figcaption>
          </figure>
        </div>
      </div>
      <div class="try">
        <p :key="story.name">{{ story.pitch }}</p>
        <UButton
          class="cta"
          size="xl"
          :trailing-icon="
            opened ? 'i-lucide-arrow-down' : 'i-lucide-arrow-right'
          "
          @click="start"
          >{{ opened ? 'Continue' : star.action }}</UButton
        >
        <small>2 min · No account needed</small>
      </div>
    </section>
    <section
      v-if="opened"
      ref="lab"
      class="lab"
      tabindex="-1"
      aria-labelledby="task-head"
    >
      <div>
        <span class="kicker">{{ skill.name }}</span>
        <h2 id="task-head">{{ star.hook }}</h2>
        <p>{{ star.lesson }}</p>
        <p class="note">
          Your practice scene is private. It won’t change the StoryQuest.
        </p>
        <button class="switch" @click="back">
          <UIcon name="i-lucide-arrow-up" />Try another skill
        </button>
      </div>
      <Workbench :key="star.skill" :skill="star.skill" />
    </section>
    <section class="worlds">
      <div>
        <h2>Where learners build together</h2>
        <a :href="links.educators" target="_blank" rel="noopener noreferrer"
          >For educators <UIcon name="i-lucide-arrow-up-right"
        /></a>
      </div>
      <article>
        <img :src="quests[1]!.art" alt="" loading="lazy" />
        <div>
          <h3>Threadbare</h3>
          <p>Explore StoryQuests that learners added to a shared game.</p>
          <a :href="links.book" target="_blank" rel="noopener noreferrer"
            >Open the storybook <UIcon name="i-lucide-arrow-up-right"
          /></a>
        </div>
      </article>
      <article>
        <img :src="endstar" alt="" loading="lazy" />
        <div>
          <h3>Endstar</h3>
          <p>See how two students built Dungeon Unexplorer in 3D.</p>
          <a :href="links.challenge" target="_blank" rel="noopener noreferrer"
            >Meet the makers <UIcon name="i-lucide-arrow-up-right"
          /></a>
        </div>
      </article>
    </section>
  </div>
</template>
<style scoped src="../../_synthesis/23/constellation.css"></style>
