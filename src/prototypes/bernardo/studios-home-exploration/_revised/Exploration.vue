<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import Workbench from './Workbench.vue'
import {
  skills,
  orbit,
  quests,
  endstar,
  links,
  scenery,
  stream,
  domains,
  type Page,
} from './content'
const props = defineProps<{ page: Page }>()
const selected = ref(props.page === 3 ? 0 : 4)
const quest = ref(0)
const breakdown = ref(0)
const domain = ref<(typeof domains)[number]>('All')
const lab = ref(false)
const code = ref(false)
const station = ref<HTMLElement>()
const projects = ref<HTMLElement>()
const q = computed(() => quests[quest.value]!)
const s = computed(() => skills[selected.value]!)
const filtered = computed(() =>
  skills
    .map((v, i) => ({ ...v, i }))
    .filter((v) => domain.value === 'All' || v.domain === domain.value),
)
watch(domain, () => {
  const item = filtered.value[0]
  if (item && !filtered.value.some((v) => selected.value === v.i))
    selected.value = item.i
})
function open(i?: number) {
  if (i !== undefined) selected.value = i
  lab.value = true
}
function jump(el?: HTMLElement) {
  el?.scrollIntoView({ block: 'start' })
  el?.focus({ preventScroll: true })
}
function choose(i: number) {
  quest.value = i
  breakdown.value = 0
}
function step(i: number) {
  quest.value = (quest.value + i + quests.length) % quests.length
  breakdown.value = 0
}

const storyCuts = [
  [
    'Start with a search',
    'Give the player someone they want to find.',
    'Leave a trace of the missing dog. A clue gives the player something to follow.',
    'Put a memory in the path. A discovery only works when the player gets to make it.',
  ],
  [
    'Start with a place',
    'Give the player a destination: the far side of an icy pass.',
    'The cold makes reaching that place a problem to solve.',
    'Let the player weave a coat. Solving the problem becomes something they do.',
  ],
  [
    'Start with a feeling',
    'Give the player a reason to care about the lost souls.',
    'Build the choice around listening instead of fighting.',
    'Let the player see how their attention helped someone find a way forward.',
  ],
  [
    'Start with a struggle',
    'Give the player a problem they recognize: homework feels impossible.',
    'Make room for a friend to notice what’s wrong.',
    'Give the story room to change how Nora sees herself.',
  ],
] as const
</script>

<template>
  <div class="concept" :class="'v' + page">
    <section v-if="page === 0" class="prism hero">
      <div class="prism-light" aria-hidden="true" />
      <svg
        class="trails"
        viewBox="0 0 1160 520"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M15 415C255 428 201 119 398 125s212 68 252 5 204-63 490-110"
          stroke="#d9c7eb"
          stroke-width="1"
          stroke-dasharray="3 7"
        />
        <path
          d="M23 478C286 397 596 511 800 404s214-178 343-207"
          stroke="#e7d7ea"
          stroke-width="1"
          stroke-dasharray="3 7"
        />
        <circle cx="1036" cy="208" r="3" fill="#ed7ca1" />
        <circle cx="157" cy="404" r="4" fill="#ff965c" />
      </svg>
      <template v-for="(n, i) in orbit" :key="n">
        <button
          class="orb"
          :class="'orb' + i"
          :aria-pressed="selected === n"
          :aria-label="skills[n]!.name"
          @click="selected = n"
        >
          <img
            :src="skills[n]!.art"
            alt=""
            :style="{ '--part': skills[n]!.color }"
          />
          <span>{{ skills[n]!.name }}</span>
        </button>
      </template>
      <div class="prism-copy">
        <div class="eyebrow">
          <UIcon name="i-lucide-sparkles" /> Endless Studios
        </div>
        <h1>
          Your <em>creative</em> space<br />
          to make real games.
        </h1>
        <p>
          Play real projects, see how they were made, and try one small piece of
          making a game. You can start on your own.
        </p>
        <div class="pair">
          <UButton
            class="cta"
            trailing-icon="i-lucide-arrow-right"
            size="lg"
            @click="open()"
            >Try making something</UButton
          >
          <UButton
            color="neutral"
            variant="outline"
            icon="i-lucide-play"
            size="lg"
            @click="jump(projects)"
            >Explore learner games</UButton
          >
        </div>
      </div>
      <div class="prism-skill">
        <img :src="s.art" alt="" />
        <div aria-live="polite">
          <strong>{{ s.name }}</strong
          ><span>{{ s.prompt }}</span>
        </div>
        <button
          aria-label="Next skill"
          @click="
            selected = orbit[(orbit.indexOf(selected) + 1) % orbit.length]!
          "
        >
          <UIcon name="i-lucide-arrow-right" />
        </button>
      </div>
    </section>

    <section v-else-if="page === 1" class="release hero">
      <div
        class="release-window"
        :style="{ backgroundImage: 'url(' + scenery + ')' }"
        aria-hidden="true"
      />
      <div class="wide release-box">
        <div class="release-kicker">
          <span>01</span><span>Endless Studios<br />Featured game</span>
        </div>
        <div class="release-title">
          <p class="eyebrow">Game made in Godot · Open source</p>
          <h1>Threadbare<span>.</span></h1>
          <p>
            A world stitched from fabric is coming apart. There’s still room to
            sew in a story of your own.
          </p>
          <div class="pair">
            <UButton
              class="cta"
              :href="links.game"
              target="_blank"
              rel="noopener noreferrer"
              icon="i-lucide-play"
              size="lg"
              >Play Threadbare</UButton
            >
            <UButton
              color="neutral"
              variant="solid"
              trailing-icon="i-lucide-arrow-right"
              size="lg"
              @click="open(4)"
              >Draft a scene</UButton
            >
          </div>
          <span class="note">Free in your browser · Keyboard required</span>
        </div>
        <div class="credit">
          <UIcon name="i-lucide-scan-line" /> In-game view · Threadbare
        </div>
      </div>
    </section>

    <section v-else-if="page === 2" class="atlas hero">
      <div class="wide">
        <p class="eyebrow"><UIcon name="i-lucide-compass" /> The skill atlas</p>
        <h1>
          Games need <em>more than code.</em>
        </h1>
        <p class="intro">
          Make a sound, draw a world, or test a jump. Start with a piece that
          looks fun to you.
        </p>
        <div class="filters" role="group" aria-label="Filter by domain">
          <button
            v-for="d in domains"
            :key="d"
            :aria-pressed="domain === d"
            @click="domain = d"
          >
            {{ d }}
          </button>
        </div>
        <div class="atlas-work">
          <div class="skill-grid">
            <button
              v-for="item in filtered"
              :key="item.key"
              :aria-pressed="selected === item.i"
              :style="{ '--tile': item.color }"
              @click="selected = item.i"
            >
              <img :src="item.art" alt="" loading="lazy" />
              <span>{{ item.name }}</span>
            </button>
          </div>
          <div class="atlas-panel" :style="{ '--color': s.color }">
            <div class="atlas-orb">
              <img :src="s.art" alt="" :key="s.key" />
            </div>
            <div class="atlas-card" aria-live="polite">
              <small>{{ s.domain }}</small>
              <h2>{{ s.name }}</h2>
              <p>{{ s.prompt }}</p>
              <UButton
                color="neutral"
                size="lg"
                trailing-icon="i-lucide-arrow-right"
                @click="open()"
                >Try a starter</UButton
              >
              <span class="note">No account needed</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section v-else-if="page === 3" class="cut hero">
      <div class="wide">
        <div class="cut-title">
          <div>
            <p class="eyebrow"><UIcon name="i-lucide-film" /> Maker’s cut</p>
            <h1>
              From an idea<br />
              to a <em>real game.</em>
            </h1>
          </div>
          <p class="intro">
            Take a closer look at a story learners built for Threadbare. Then
            borrow one technique for your own.
          </p>
        </div>
        <div class="cut-body">
          <div class="cut-image">
            <img :src="q.art" :key="q.name" :alt="q.name + ' artwork'" />
            <span>0{{ quest + 1 }} / 04 · Learner StoryQuest</span>
          </div>
          <div class="cut-card">
            <small>{{ q.credit }}</small>
            <h2>{{ q.name }}</h2>
            <p>{{ q.pitch }}</p>
            <div class="cut-beats" role="group" aria-label="Story breakdown">
              <button
                v-for="(word, i) in ['Set up', 'Turn', 'Pay off']"
                :key="word"
                :aria-pressed="breakdown === i"
                @click="breakdown = i"
              >
                0{{ i + 1 }} {{ word }}
              </button>
            </div>
            <p class="beat" aria-live="polite">
              {{ storyCuts[quest]![breakdown + 1] }}
            </p>
            <div class="pair">
              <UButton
                class="cta"
                size="lg"
                trailing-icon="i-lucide-arrow-right"
                @click="open(4)"
                >Draft your opening</UButton
              >
              <a :href="links.book" rel="noopener noreferrer" target="_blank"
                >Find it in Threadbare <UIcon name="i-lucide-arrow-up-right"
              /></a>
            </div>
          </div>
        </div>
        <div class="cut-strip" role="group" aria-label="Choose a StoryQuest">
          <button
            v-for="(item, i) in quests"
            :key="item.name"
            :aria-pressed="quest === i"
            @click="choose(i)"
          >
            <img :src="item.art" alt="" /><span>{{ item.name }}</span>
          </button>
        </div>
      </div>
    </section>

    <section v-else class="sandbox hero">
      <div class="wide sandgrid">
        <div>
          <p class="eyebrow">
            <UIcon name="i-lucide-box" /> The open workbench
          </p>
          <h1>Make a move.<br /> <em>See what happens.</em></h1>
          <p class="intro">
            Change the jump and cross a gap. One rule can make the same level
            feel like a different game.
          </p>
          <div class="illustrated">
            <img :src="skills[5]!.art" alt="" />
            <div>
              <strong>Game feel &amp; UX</strong
              ><span>Try it right here. No account needed.</span>
            </div>
          </div>
          <div class="pair">
            <UButton
              class="cta"
              trailing-icon="i-lucide-arrow-right"
              size="lg"
              @click="open(5)"
              >Open the starter lab</UButton
            >
            <UButton
              color="neutral"
              variant="outline"
              size="lg"
              @click="jump(projects)"
              >See real projects</UButton
            >
          </div>
        </div>
        <div ref="station" class="station">
          <Workbench :skill="3" compact />
        </div>
      </div>
    </section>

    <section ref="projects" tabindex="-1" class="proof-section wide">
      <div class="proof-head">
        <div>
          <p class="eyebrow">
            <UIcon name="i-lucide-gamepad-2" /> Made to be played
          </p>
          <h2>
            {{
              page === 1
                ? 'Explore the Elder’s storybook'
                : 'See what learners made'
            }}
          </h2>
          <p>
            Four stories learners built into Threadbare. Find them in the
            Elder’s storybook on a computer with a keyboard.
          </p>
        </div>
        <UButton
          color="neutral"
          variant="outline"
          trailing-icon="i-lucide-arrow-up-right"
          :href="links.book"
          target="_blank"
          rel="noopener noreferrer"
          >View the storybook</UButton
        >
      </div>

      <div v-if="page === 1" class="proof-feature">
        <div class="proof-book">
          <img :src="q.art" :key="q.name" :alt="q.name + ' artwork'" />
          <div aria-live="polite">
            <small>{{ q.credit }}</small>
            <h3>{{ q.name }}</h3>
            <p>{{ q.pitch }}</p>
            <UButton
              trailing-icon="i-lucide-arrow-up-right"
              color="neutral"
              :href="links.book"
              target="_blank"
              rel="noopener noreferrer"
              >Find this StoryQuest</UButton
            >
          </div>
        </div>
        <div class="shelf-nav" role="group" aria-label="Choose a StoryQuest">
          <button
            v-for="(x, i) in quests"
            :key="x.name"
            :aria-pressed="quest === i"
            @click="quest = i"
          >
            <span>0{{ i + 1 }}</span
            >{{ x.name }}
          </button>
          <button
            class="next-story"
            aria-label="Next StoryQuest"
            @click="step(1)"
          >
            <UIcon name="i-lucide-arrow-right" />
          </button>
        </div>
      </div>
      <div v-else class="proof-grid">
        <a
          v-for="x in quests"
          :key="x.name"
          :href="links.book"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img :src="x.art" alt="" loading="lazy" /><span>{{ x.credit }}</span
          ><strong
            >{{ x.name }} <UIcon name="i-lucide-arrow-up-right"
          /></strong>
        </a>
      </div>

      <div class="make-grid">
        <article>
          <img :src="stream" alt="" loading="lazy" />
          <div>
            <small>Open-source game</small>
            <h3>Threadbare</h3>
            <p>
              Play and see how learners made room for their stories in an
              open-source adventure.
            </p>
            <UButton
              :href="links.game"
              target="_blank"
              rel="noopener noreferrer"
              color="neutral"
              trailing-icon="i-lucide-arrow-up-right"
              >Play Threadbare</UButton
            >
          </div>
        </article>
        <article>
          <img :src="endstar" alt="" loading="lazy" />
          <div>
            <small>3D game-making tool</small>
            <h3>Endstar</h3>
            <p>
              Make 3D worlds with friends. See how two students made
              <em>Dungeon Unexplorer</em> at ASU.
            </p>
            <div class="pair">
              <UButton
                :href="links.endstar"
                target="_blank"
                rel="noopener noreferrer"
                color="neutral"
                >Meet Endstar</UButton
              ><a
                :href="links.challenge"
                target="_blank"
                rel="noopener noreferrer"
                >Read the ASU story <UIcon name="i-lucide-arrow-up-right"
              /></a>
            </div>
          </div>
        </article>
      </div>
      <div class="side-links">
        <a :href="links.educators" target="_blank" rel="noopener noreferrer"
          >For educators <UIcon name="i-lucide-arrow-up-right"
        /></a>
        <button @click="code = true">
          {{ $t('i_have_a_code') }} <UIcon name="i-lucide-arrow-right" />
        </button>
      </div>
    </section>

    <UModal
      v-model:open="lab"
      :title="s.name"
      :description="s.prompt"
      :ui="{ content: 'max-w-xl' }"
    >
      <template #body><Workbench :skill="selected" /></template>
    </UModal>
    <UModal
      v-model:open="code"
      title="Join your program"
      description="Use the access code your educator gave you."
    >
      <template #body
        ><p class="mb-4">
          Log in or sign up in Endless Studios. Choose “I have a code” to join
          your group.
        </p>
        <UButton
          :href="links.login"
          target="_blank"
          rel="noopener noreferrer"
          color="neutral"
          >Open Endless Studios</UButton
        ></template
      >
    </UModal>
  </div>
</template>
<style scoped src="./exploration.css"></style>
