<!-- @studio-id 054k7qr0wd0jdas6 -->
<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { quests, links, skills, endstar } from '../../_revised/content'
import Workbench from '../../_revised/Workbench.vue'

const index = ref(0)
const show = ref(false)
const exercise = ref<HTMLElement>()
const story = computed(() => quests[index.value]!)
function change(i: number) {
  index.value = i
  show.value = false
}
async function tryIt() {
  show.value = true
  await nextTick()
  exercise.value?.scrollIntoView({ block: 'start' })
  exercise.value?.focus({ preventScroll: true })
}
</script>

<script lang="ts">
export const system = { user: null, shell: true }
</script>

<template>
  <div class="open">
    <section class="intro">
      <div class="stagewide">
        <div class="invitation">
          <div class="kicker">
            <UIcon name="i-lucide-sparkles" /> Endless Studios
          </div>
          <h1>A place to make <em>real games.</em></h1>
          <p>
            Start with a story someone made here. Borrow one small idea, make it
            yours, and see what happens.
          </p>
          <div class="actions">
            <UButton
              class="orange"
              size="lg"
              trailing-icon="i-lucide-arrow-right"
              @click="tryIt()"
              >Make a scene</UButton
            >
            <a :href="links.book" target="_blank" rel="noopener noreferrer"
              >Explore the storybook <UIcon name="i-lucide-arrow-up-right"
            /></a>
          </div>
          <span class="note">2 min · No account needed</span>
        </div>
        <div class="exhibit">
          <img :src="skills[4]!.art" class="prop" alt="" />
          <div class="slip">
            Learner work <span>0{{ index + 1 }} / 04</span>
          </div>
          <div class="artwork">
            <img
              :key="story.name"
              :src="story.art"
              :alt="story.name + ' artwork'"
            />
          </div>
          <div class="caption" aria-live="polite">
            <div>
              <strong>{{ story.name }}</strong
              ><span>{{ story.credit }}</span>
            </div>
            <a
              :href="links.game"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Threadbare (requires a computer with a keyboard)"
              ><UIcon name="i-lucide-arrow-up-right"
            /></a>
          </div>
        </div>
      </div>
      <aside class="selection stagewide" aria-label="Learner stories">
        <button
          v-for="(item, i) in quests"
          :key="item.name"
          :aria-pressed="i === index"
          @click="change(i)"
          :title="item.name"
        >
          <img :src="item.art" alt="" /><span>{{ item.name }}</span>
        </button>
      </aside>
    </section>

    <section ref="exercise" tabindex="-1" class="studio stagewide">
      <div class="launch">
        <div class="kicker">
          <UIcon name="i-lucide-pencil-line" /> Try a design move
        </div>
        <h2>{{ story.hook }}</h2>
        <p>{{ story.pitch }}</p>
        <p class="lesson">{{ story.lesson }}</p>
        <p v-if="show" class="note">
          This private scene is a new example, not an edit to the published
          StoryQuest.
        </p>
      </div>
      <div v-if="!show" class="card">
        <img :src="skills[4]!.art" alt="" />
        <div>
          <strong>Two openings. One choice.</strong
          ><span>Change what the player hears, then play out the scene.</span>
          <UButton
            color="neutral"
            size="lg"
            trailing-icon="i-lucide-arrow-right"
            @click="tryIt()"
            >Try the studio</UButton
          >
        </div>
      </div>
      <Workbench v-else :skill="4" />
    </section>

    <section class="paths stagewide">
      <div>
        <p class="kicker">Keep making</p>
        <h2>Pick your next world</h2>
      </div>
      <div class="programs">
        <article class="thread">
          <img :src="quests[1]!.art" alt="El Abrigo artwork" />
          <div>
            <small>Open-source RPG</small>
            <h3>Threadbare</h3>
            <p>
              Try a community StoryQuest. In the game, speak to an Elder to open
              the storybook.
            </p>
            <a :href="links.game" target="_blank" rel="noopener noreferrer"
              >Play Threadbare <UIcon name="i-lucide-arrow-up-right"
            /></a>
          </div>
        </article>
        <article class="endstar">
          <img :src="endstar" alt="Endstar platform artwork" />
          <div>
            <small>3D game-making tool</small>
            <h3>Endstar</h3>
            <p>
              Build a world together. See what two ASU students made in their
              first game, Dungeon Unexplorer.
            </p>
            <a :href="links.challenge" target="_blank" rel="noopener noreferrer"
              >Read the student story <UIcon name="i-lucide-arrow-up-right"
            /></a>
          </div>
        </article>
      </div>
      <a
        class="educators"
        :href="links.educators"
        target="_blank"
        rel="noopener noreferrer"
        >For educators <UIcon name="i-lucide-arrow-up-right"
      /></a>
    </section>
  </div>
</template>

<style scoped src="../../_synthesis/dot/first-proof.css"></style>
