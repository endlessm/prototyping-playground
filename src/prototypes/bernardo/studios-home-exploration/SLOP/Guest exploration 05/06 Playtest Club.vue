<!-- @studio-id 3e7bgf02rxx161nj -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import { skills } from '../../_revised/content'
import SafeArtwork from '../../_hero04/shared/SafeArtwork.vue'
import {
  makerProof,
  links,
  saveLocal,
  focusSection,
  animatePointer,
} from '../../_community05/56/context'

const tests = [
  {
    id: 'workshop',
    label: 'Workshop pass',
    before: [3, 7, 4, 1, 5, 8],
    after: [3, 10, 4, 1, 9, 6],
  },
  {
    id: 'lantern',
    label: 'Lantern room',
    before: [4, 0, 2, 6, 10, 1],
    after: [11, 0, 2, 8, 10, 5],
  },
] as const
const names = [
  'Top left',
  'Top middle',
  'Top right',
  'Bottom left',
  'Bottom middle',
  'Bottom right',
]
const selected = ref<(typeof tests)[number]['id']>('workshop')
const current = computed(
  () => tests.find((x) => x.id === selected.value) ?? tests[0]!,
)
const drafts = ref(
  Object.fromEntries(
    tests.map((x) => [
      x.id,
      {
        marks: [] as number[],
        checked: undefined as number | undefined,
        notes: 0,
        clue: undefined as number | undefined,
        message:
          'Compare the two boards. Select a spot in Build B that changed.',
      },
    ]),
  ),
)
const progress = computed(() => drafts.value[current.value.id]!)
const count = computed(
  () =>
    current.value.after.filter((value, i) => value !== current.value.before[i])
      .length,
)
const win = computed(() => progress.value.marks.length === count.value)
const moved = ref(false)
const bench = ref<HTMLElement>()
const reportMessage = ref('')
function changed(i: number) {
  return current.value.before[i] !== current.value.after[i]
}
function asset(i: number) {
  return skills[i]?.art
}
function label(i: number) {
  return skills[i]?.name || 'Unlisted object'
}
function check(i: number, e: MouseEvent) {
  const p = progress.value
  if (p.marks.includes(i)) {
    p.message = names[i] + ' is already marked.'
    return
  }
  moved.value = animatePointer(e)
  p.checked = i
  p.clue = undefined
  p.notes++
  if (changed(i)) {
    p.marks.push(i)
    p.message = win.value
      ? 'All changes found. Your playtest report is ready.'
      : names[i] + ' changed. ' + (count.value - p.marks.length) + ' to go.'
  } else {
    p.message = names[i] + ' matches Build A. Try another spot.'
  }
}
function showClue() {
  const p = progress.value
  const next = current.value.after.findIndex(
    (_, i) => changed(i) && !p.marks.includes(i),
  )
  if (next < 0) return
  p.clue = next
  p.message = 'Compare the ' + names[next]?.toLowerCase() + ' spot.'
}
function swap(id: (typeof tests)[number]['id']) {
  selected.value = id
  moved.value = false
  reportMessage.value = ''
  focusSection(bench.value)
}
function restart() {
  const p = progress.value
  p.marks = []
  p.checked = undefined
  p.notes = 0
  p.clue = undefined
  p.message = 'Clean slate. Compare Build A with Build B.'
  moved.value = false
  reportMessage.value = ''
}
function exportNotes() {
  const p = progress.value
  const out = [
    'Endless Studios / Playtest Club',
    current.value.label,
    'Found ' +
      p.marks.length +
      ' of ' +
      count.value +
      ' differences in ' +
      p.notes +
      ' checks.',
    ...p.marks.map(
      (i) =>
        names[i] +
        ': ' +
        label(current.value.before[i]!) +
        ' → ' +
        label(current.value.after[i]!),
    ),
    'Original practice build. This is a private report.',
  ].join('\n')
  saveLocal('my-playtest-report.txt', 'text/plain;charset=utf-8', out)
  reportMessage.value = 'Your report is ready to save.'
}
</script>

<script lang="ts">
export const system = { user: null, shell: true }
</script>

<template>
  <div class="club">
    <section class="field">
      <div class="clubwrap">
        <div class="scoremark">
          <span><UIcon name="i-lucide-scan-search" /> ENDLESS STUDIOS</span
          ><span>PLAYTEST CLUB / CLAY EDITION</span>
        </div>
        <div class="mission">
          <div>
            <p class="tag"><i /> First playtest</p>
            <h1>Spot what changed.</h1>
            <p>
              Playtest two builds. Select the objects that changed and leave a
              report a game maker could use.
            </p>
          </div>
          <div class="stamp" aria-hidden="true">
            <SafeArtwork :src="skills[9]?.art" alt="" ratio="1" /><span
              >FIND IT • TEST IT</span
            >
          </div>
        </div>
        <div ref="bench" tabindex="-1" class="play" aria-label="Compare builds">
          <div class="tape">
            <span class="tag"><i /> Practice only</span>
            <strong>{{ current.label }}</strong>
            <span class="counter"
              >{{ progress.marks.length }} / {{ count }} found</span
            >
          </div>
          <div class="panels">
            <section aria-labelledby="buildA-title" class="build old">
              <div class="build-header">
                <b id="buildA-title">BUILD A</b><small>Reference</small>
              </div>
              <ul class="tiles">
                <li
                  v-for="(part, i) in current.before"
                  :key="i"
                  :aria-label="names[i] + ': ' + label(part)"
                >
                  <SafeArtwork :src="asset(part)" alt="" ratio="1" />
                </li>
              </ul>
            </section>
            <section aria-labelledby="buildB-title" class="build new">
              <div class="build-header">
                <b id="buildB-title">BUILD B</b><small>Find changes here</small>
              </div>
              <div class="tiles" :class="{ moved }">
                <button
                  v-for="(part, i) in current.after"
                  :key="i"
                  :aria-label="
                    names[i] +
                    ': ' +
                    label(part) +
                    (progress.marks.includes(i) ? ', change found' : '')
                  "
                  :class="{
                    found: progress.marks.includes(i),
                    miss: progress.checked === i && !changed(i),
                    clue: progress.clue === i,
                  }"
                  @click="check(i, $event)"
                >
                  <SafeArtwork :src="asset(part)" alt="" ratio="1" />
                  <span v-if="progress.marks.includes(i)" class="badge"
                    ><UIcon name="i-lucide-check"
                  /></span>
                  <span v-else-if="progress.clue === i" class="badge"
                    ><UIcon name="i-lucide-lightbulb"
                  /></span>
                  <span
                    v-else-if="progress.checked === i && !changed(i)"
                    class="badge"
                    ><UIcon name="i-lucide-minus"
                  /></span>
                </button>
              </div>
            </section>
          </div>
          <div class="prompts">
            <p role="status" :class="{ win }">
              <UIcon
                :name="win ? 'i-lucide-circle-check' : 'i-lucide-highlighter'"
              />{{ progress.message }}
            </p>
            <div>
              <button v-if="!win" class="subtle" @click="showClue">
                Give me a clue
              </button>
              <button v-if="progress.notes > 0" class="subtle" @click="restart">
                Restart
              </button>
              <UButton
                v-if="progress.marks.length"
                class="save"
                size="lg"
                icon="i-lucide-download"
                @click="exportNotes"
                >Save my report</UButton
              >
            </div>
            <span class="sr-only" role="status">{{ reportMessage }}</span>
          </div>
        </div>
        <div class="after-play">
          <p>Tap a spot, or Tab and press Enter. No sign-up or timer.</p>
          <button
            :aria-label="
              'Open ' +
              (selected === 'workshop' ? 'Lantern room' : 'Workshop pass')
            "
            @click="swap(selected === 'workshop' ? 'lantern' : 'workshop')"
          >
            Try another board <UIcon name="i-lucide-arrow-up-right" />
          </button>
        </div>
      </div>
    </section>
    <section class="clubwrap real" aria-labelledby="club-proofs">
      <p class="tag"><i /> Built by learners</p>
      <h2 id="club-proofs">Behind the finished game.</h2>
      <div v-if="makerProof.length" class="real-grid">
        <article v-for="item in makerProof" :key="item.id">
          <SafeArtwork
            :src="item.art"
            :alt="
              item.id === 'boss'
                ? 'Endstar platform artwork'
                : item.name + ' artwork'
            "
            ratio="2.1"
          />
          <div>
            <p class="tag">{{ item.label }}</p>
            <h3>
              <a
                v-if="item.source"
                :href="item.source"
                target="_blank"
                rel="noopener noreferrer"
                >{{ item.name }} <UIcon name="i-lucide-arrow-up-right" /></a
              ><span v-else>{{ item.name }}</span>
            </h3>
            <p v-if="item.credit">{{ item.credit }}</p>
            <p>{{ item.note }}</p>
          </div>
        </article>
      </div>
      <p v-else>
        There are no project references right now. The playtest above is still
        open.
      </p>
      <p class="educate">
        <a :href="links.educators" target="_blank" rel="noopener noreferrer"
          >For educators <UIcon name="i-lucide-arrow-up-right"
        /></a>
      </p>
    </section>
  </div>
</template>

<style scoped src="../../_community05/56/club.css"></style>
