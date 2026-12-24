<!-- @studio-id dzn11mddb9rpzqye -->
<script lang="ts">
export const system = { user: null, shell: true }
</script>
<script setup lang="ts">
import { computed, ref } from 'vue'
import AppPage from '~/components/App/AppPage.vue'
import { links, skills, quests } from '../../_revised/content'
import Chart from '../../_community05/910/Chart.vue'
import Island from '../../_community05/910/Island.vue'
import SafeArtwork from '../../_hero04/shared/SafeArtwork.vue'

const roles = [
  {
    name: 'Draw',
    skill: 'aesthetics-visual-design',
    question: 'How will players spot the safe trail?',
    options: ['Paint blue footprints', 'Hang little lanterns'],
  },
  {
    name: 'Write',
    skill: 'narrative-storytelling',
    question: 'Who needs to cross the icy pass?',
    options: ['A lost shepherd', 'A courier with a secret'],
  },
  {
    name: 'Code',
    skill: 'gameplay-systems-programming',
    question: 'What gets players over the ice?',
    options: ['A dash between rocks', 'A bridge that melts'],
  },
  {
    name: 'Compose',
    skill: 'music-sound',
    question: 'What tells players the ice is thin?',
    options: ['A single low note', 'A crack underfoot'],
  },
  {
    name: 'Test',
    skill: 'quality-assurance-playtesting',
    question: 'What would you ask a first-time player?',
    options: ['Where did you get lost?', 'When did you feel safe?'],
  },
] as const
const story = quests.find((q) => q.name === 'El Abrigo')
const places = roles.map((role) => ({
  ...role,
  art: skills.find((s) => s.key === role.skill)?.art,
}))
const selected = ref(0)
const current = computed(() => places[selected.value]!)
const notes = ref<Record<string, string>>({})
const ideas = computed(() => places.filter((role) => notes.value[role.name]))
const brief = computed(
  () =>
    'data:text/plain;charset=utf-8,' +
    encodeURIComponent(
      [
        'My game idea: The icy pass',
        'A private exercise inspired by El Abrigo, a StoryQuest in Threadbare.',
        '',
        ...ideas.value.map(
          (role) =>
            role.name + ': ' + role.question + ' ' + notes.value[role.name],
        ),
        '',
        'Try your idea with a classmate. Ask what they would change.',
        links.book,
      ].join('\n'),
    ),
)
function move(event: KeyboardEvent, index: number) {
  const step = ['ArrowRight', 'ArrowDown'].includes(event.key)
    ? 1
    : ['ArrowLeft', 'ArrowUp'].includes(event.key)
      ? -1
      : 0
  if (!step) return
  event.preventDefault()
  selected.value = (index + step + places.length) % places.length
  ;(event.currentTarget as HTMLElement).parentElement
    ?.querySelectorAll('button')
    [selected.value]?.focus({ preventScroll: true })
}
</script>
<template>
  <AppPage>
    <main class="atlas">
      <section class="ocean" aria-labelledby="isles-head">
        <header>
          <svg
            viewBox="0 0 100 100"
            fill="none"
            aria-hidden="true"
            class="rose"
          >
            <circle cx="50" cy="50" r="38" stroke="currentColor" />
            <circle
              cx="50"
              cy="50"
              r="34"
              stroke="currentColor"
              stroke-dasharray="1 3"
            />
            <g
              v-for="i of 4"
              :key="i"
              :transform="'rotate(' + i * 90 + ' 50 50)'"
            >
              <path d="M50 5L60 50H40Z" fill="ivory" stroke="currentColor" />
              <path d="M50 5L60 50H50Z" fill="currentColor" />
              <path d="M27 27L48 40L40 48Z" fill="currentColor" />
            </g>
            <circle
              cx="50"
              cy="50"
              r="6"
              fill="#f7ba4d"
              stroke="currentColor"
              stroke-width="2"
            />
          </svg>
          <h1 id="isles-head">Make a quest together.</h1>
          <p>
            Pick an island. Give a game team your idea for crossing an icy pass.
          </p>
        </header>
        <div class="map" role="group" aria-label="Choose a role">
          <Chart />
          <button
            v-for="(place, i) of places"
            :key="place.name"
            type="button"
            class="island"
            :aria-pressed="selected === i"
            :aria-label="place.name + (notes[place.name] ? ', idea added' : '')"
            aria-controls="brief"
            @click="selected = i"
            @keydown="move($event, i)"
          >
            <Island
              :label="place.name"
              :index="i"
              :art="place.art"
              :marked="Boolean(notes[place.name])"
            />
          </button>
        </div>
      </section>
      <section class="paper" id="brief" aria-label="Your quest idea">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <p class="index">
            <UIcon name="i-lucide-notebook-pen" aria-hidden="true" />{{
              current.name
            }}
            / Your quest brief
          </p>
          <span class="index" aria-live="polite"
            >{{ ideas.length }} of {{ places.length }} roles tried</span
          >
        </div>
        <h2 aria-live="polite">{{ current.question }}</h2>
        <div class="flex flex-wrap items-center gap-3">
          <UButton
            v-for="opt in current.options"
            :key="opt"
            size="xl"
            color="neutral"
            :variant="notes[current.name] === opt ? 'solid' : 'outline'"
            :icon="
              notes[current.name] === opt ? 'i-lucide-check' : 'i-lucide-plus'
            "
            :aria-pressed="notes[current.name] === opt"
            @click="notes[current.name] = opt"
            >{{ opt }}</UButton
          >
          <a
            v-if="ideas.length"
            :href="brief"
            download="icy-pass.txt"
            class="save"
            ><UIcon name="i-lucide-download" />Keep my brief</a
          >
        </div>
        <p v-if="ideas.length" class="hint" role="status">
          Your ideas stay on this page. Pick another island or download your
          brief to share with a teammate.
        </p>
      </section>
      <section class="original">
        <SafeArtwork
          v-if="story?.art"
          :src="story.art"
          ratio="1.55"
          class="sample"
          alt="The woven world of El Abrigo"
        />
        <div class="min-w-0 grow">
          <h2>In the students’ version, you weave a coat.</h2>
          <p>
            Students in Explore and Core made <em>El Abrigo</em> for Threadbare.
            Their solution to the icy pass inspired this exercise.
          </p>
        </div>
        <UButton
          external
          target="_blank"
          rel="noopener noreferrer"
          :to="links.game"
          trailing-icon="i-lucide-arrow-up-right"
          size="xl"
          color="neutral"
          >{{ $t('play') }} Threadbare</UButton
        >
      </section>
    </main>
  </AppPage>
</template>
<style scoped>
.atlas {
  --ink: #133945;
  container-type: inline-size;
  overflow-wrap: anywhere;
  background: #fffaeb;
  color: var(--ink);
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
}
.ocean {
  background-color: #8adad7;
  background-image:
    linear-gradient(160deg, #cbefe2, transparent 46%),
    linear-gradient(90deg, #267e8311 1px, transparent 1px),
    linear-gradient(#267e8311 1px, transparent 1px);
  background-size:
    auto,
    6.25cqw 6.25cqw,
    6.25cqw 6.25cqw;
  position: relative;
  isolation: isolate;
  overflow: hidden;
}
.ocean:after {
  content: '';
  position: absolute;
  inset: auto 0 0;
  height: 12px;
  background: radial-gradient(
      ellipse at center bottom,
      #fffaeb 69%,
      transparent 71%
    )
    0 0/44px 16px repeat-x;
}
header {
  position: relative;
  padding: clamp(32px, 3.6cqw, 62px) 10% 0;
  text-align: center;
}
h1 {
  font:
    bold clamp(2.6rem, 6.2cqw, 7rem)/1 Georgia,
    serif;
  letter-spacing: -0.05em;
  text-wrap: balance;
}
header p {
  font-size: clamp(1rem, 1.5cqw, 1.25rem);
  margin: 0.9em auto 0;
  max-width: 60ch;
  text-wrap: balance;
  font-weight: 540;
}
.rose {
  position: absolute;
  width: 8%;
  height: auto;
  right: 3%;
  top: 35%;
  transform: rotate(13deg);
}
.map {
  position: relative;
  aspect-ratio: 100/33;
  margin: 0 auto;
  width: 100%;
}
.island {
  position: absolute;
  cursor: pointer;
  touch-action: manipulation;
  width: 19%;
  aspect-ratio: 200/181;
  margin: -8.6% 0 0 -9.5%;
  top: 60%;
  border-radius: 35%;
}
.island:nth-of-type(1) {
  left: 12%;
}
.island:nth-of-type(2) {
  left: 30%;
  top: 31%;
}
.island:nth-of-type(3) {
  left: 50%;
}
.island:nth-of-type(4) {
  left: 70%;
  top: 31%;
}
.island:nth-of-type(5) {
  left: 88%;
}
.island:focus-visible,
.save:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 3px;
}
.paper {
  padding: clamp(22px, 2.8cqw, 46px) 6%;
  border-bottom: 1px dashed #8ea091;
}
.index,
.save {
  display: flex;
  align-items: center;
  gap: 0.55em;
  font-weight: 700;
  font-size: 0.9rem;
}
.index {
  color: #336065;
}
.index :deep(span) {
  font-size: 1.25rem;
}
.save {
  text-decoration: underline;
  text-underline-offset: 0.25em;
  min-height: 44px;
}
h2 {
  font-size: clamp(1.65rem, 3.1cqw, 3.5rem);
  font-weight: 750;
  letter-spacing: -0.04em;
  line-height: 1.1;
  margin: 0.5em 0 0.65em;
  text-wrap: balance;
}
.hint {
  margin-top: 1em;
  font-size: 0.95rem;
}
.original {
  padding: 3cqw 6%;
  display: flex;
  align-items: center;
  gap: 2.5cqw;
}
.original h2 {
  font-size: clamp(1.25rem, 2.1cqw, 2rem);
  margin: 0 0 0.4em;
}
.original p {
  max-width: 65ch;
  line-height: 1.55;
}
.original .sample {
  flex: none;
  width: 17%;
  border-radius: 0.35rem;
}
.original a {
  flex: none;
}
.atlas :deep(button:not(.island)),
.original a {
  min-height: 44px;
  white-space: normal;
}
@container (max-width:640px) {
  header {
    padding: 26px 5% 0;
  }
  .rose {
    display: none;
  }
  .map {
    aspect-ratio: 340/382;
  }
  .island {
    width: 39%;
    margin: -17.65% 0 0 -19.5%;
  }
  .island:nth-of-type(1) {
    left: 23%;
    top: 20%;
  }
  .island:nth-of-type(2) {
    left: 77%;
    top: 20%;
  }
  .island:nth-of-type(3) {
    left: 50%;
    top: 49%;
  }
  .island:nth-of-type(4) {
    left: 23%;
    top: 79%;
  }
  .island:nth-of-type(5) {
    left: 77%;
    top: 78%;
  }
  .index {
    font-size: 0.8rem;
  }
  .original {
    display: grid;
    padding: 24px 6%;
    gap: 16px;
    justify-items: start;
  }
  .original .sample {
    width: 100%;
    max-width: 270px;
  }
}
</style>
