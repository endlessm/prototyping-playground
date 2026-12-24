<!-- @studio-id e13zkt9ttyx6rpff -->
<script setup lang="ts">
import {
  computed,
  nextTick,
  onMounted,
  onUnmounted,
  reactive,
  ref,
  watch,
} from 'vue'
import SafeArtwork from '../../_hero04/shared/SafeArtwork.vue'
import {
  covers,
  quests,
  links,
  endstar,
  lift,
  range,
  timingSvg,
  initial,
  type Settings,
} from '../../_hero04/cover/motion'
const chosen = ref(0)
const cover = computed(() => covers[chosen.value] ?? covers[0])
const proof = computed(
  () => quests.find((q) => q.name === cover.value.proof) ?? quests[0],
)
const exhibit = ref<HTMLDivElement>()
const lab = ref<HTMLElement>()
const compare = ref(false)
const playing = ref(false)
const position = ref(0)
const reduced = ref(false)
const enter = ref(false)
const mode = ref<'pointer' | 'keys'>('keys')
let motionQuery: MediaQueryList | undefined
let frameId = 0,
  stageFrame = 0
type Study = { current: Settings; tested: Settings | null }
const drafts = reactive<Record<string, Study>>(
  Object.fromEntries(
    covers.map((c) => [c.id, { current: { ...initial }, tested: null }]),
  ),
)
const draft = computed(() => drafts[cover.value.id]!)
const settings = computed(() => draft.value.current)
const clean = computed(
  () =>
    draft.value.tested?.prep === settings.value.prep &&
    draft.value.tested?.height === settings.value.height,
)
const download = computed(() =>
  clean.value && draft.value.tested
    ? 'data:image/svg+xml;charset=utf-8,' +
      encodeURIComponent(timingSvg(cover.value, draft.value.tested))
    : undefined,
)
const status = ref('Change the timing, then test your version.')
const motion = () => {
  reduced.value = motionQuery?.matches ?? false
  if (reduced.value) {
    stop()
    clearTilt()
  }
}
const key = 'endless-cover-lab:v1'
function remember() {
  try {
    sessionStorage.setItem(key, JSON.stringify(drafts))
  } catch {}
}
onMounted(() => {
  motionQuery = matchMedia('(prefers-reduced-motion: reduce)')
  motionQuery.addEventListener('change', motion)
  motion()
  try {
    const cache = JSON.parse(sessionStorage.getItem(key) ?? '{}')
    for (const c of covers) {
      const v = cache[c.id]
      if (!v?.current) continue
      const cast = (s: Settings) => {
        const a = Number(s.prep),
          b = Number(s.height)
        return Number.isFinite(a) && Number.isFinite(b)
          ? { prep: range(a, 5, 70), height: range(b, 20, 100) }
          : null
      }
      draftFor(c.id).current = cast(v.current) ?? { ...initial }
      draftFor(c.id).tested = v.tested ? cast(v.tested) : null
    }
  } catch {}
})
function draftFor(id: string) {
  return drafts[id]!
}
watch(drafts, remember, { deep: true })
function stop() {
  cancelAnimationFrame(frameId)
  playing.value = false
}
function change(i: number, ev: MouseEvent | KeyboardEvent) {
  const n = (i + covers.length) % covers.length
  if (n === chosen.value) return
  stop()
  position.value = 0
  chosen.value = n
  mode.value =
    ev instanceof KeyboardEvent || ev.detail === 0 ? 'keys' : 'pointer'
  enter.value = mode.value === 'pointer' && !reduced.value
  if (stageFrame) cancelAnimationFrame(stageFrame)
  clearTilt()
  status.value = clean.value
    ? 'Your tested study is ready to download.'
    : 'Change the timing, then test your version.'
}
function tilt(e: PointerEvent) {
  if (reduced.value || e.pointerType !== 'mouse') return
  const el = exhibit.value
  if (!el) return
  const r = el.getBoundingClientRect()
  if (stageFrame) cancelAnimationFrame(stageFrame)
  stageFrame = requestAnimationFrame(() => {
    el.style.setProperty(
      '--tx',
      ((e.clientX - r.left) / r.width - 0.5) * 16 + 'px',
    )
    el.style.setProperty(
      '--ty',
      ((e.clientY - r.top) / r.height - 0.5) * 14 + 'px',
    )
  })
}
function clearTilt() {
  exhibit.value?.style.setProperty('--tx', '0px')
  exhibit.value?.style.setProperty('--ty', '0px')
}
function selectByKey(e: KeyboardEvent) {
  const delta = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0
  if (!delta) return
  e.preventDefault()
  change(chosen.value + delta, e)
  nextTick(() =>
    exhibit.value?.parentElement
      ?.querySelector<HTMLButtonElement>('.rail button[aria-pressed=true]')
      ?.focus(),
  )
}
function test() {
  if (playing.value) {
    stop()
    status.value = 'Stopped. Replay to complete the test.'
    return
  }
  const active = cover.value.id
  const tested = { ...settings.value }
  let t0: number | undefined
  const finish = () => {
    playing.value = false
    draftFor(active).tested = tested
    status.value = reduced.value
      ? 'Test complete. Final pose shown with reduced motion on.'
      : 'Test complete. Your timing study is ready to download.'
  }
  if (reduced.value) {
    position.value = 1
    finish()
    return
  }
  playing.value = true
  position.value = 0
  status.value = 'Playing your motion study.'
  const play = (t: number) => {
    t0 ??= t
    position.value = range((t - t0) / 1200, 0, 1)
    if (position.value < 1) frameId = requestAnimationFrame(play)
    else finish()
  }
  frameId = requestAnimationFrame(play)
}
function input(k: keyof Settings, e: Event) {
  stop()
  settings.value[k] = Number((e.target as HTMLInputElement).value)
  status.value = clean.value
    ? 'Your tested study is ready to download.'
    : 'Test this version before downloading.'
}
function scrub(e: Event) {
  stop()
  position.value = Number((e.target as HTMLInputElement).value) / 100
  status.value = clean.value
    ? 'Previewing the tested study.'
    : 'Scrubbing the movement. Test this version to download.'
}
async function openLab() {
  await nextTick()
  lab.value?.focus({ preventScroll: true })
  lab.value?.scrollIntoView({ block: 'start', behavior: 'instant' })
}
onUnmounted(() => {
  stop()
  cancelAnimationFrame(stageFrame)
  motionQuery?.removeEventListener('change', motion)
})
function pose(base = false) {
  const h = lift(position.value, base ? initial : settings.value)
  return {
    transform: 'translate3d(0,' + h + 'px,0) rotate(' + h * 0.17 + 'deg)',
  }
}
</script>

<script lang="ts">
export const system = { user: null, shell: true }
</script>

<template>
  <div
    class="cover-room"
    :style="{ '--accent': cover.tint, '--stage-accent': cover.color }"
  >
    <section class="top" aria-label="Cover lab">
      <div class="slab">
        <div class="tagline">
          <span><UIcon name="i-lucide-sparkle" /> Endless Studios</span
          ><span class="live-note"><i /> Studio notebook · Issue 01</span>
        </div>
        <h1>Start with what moves you.</h1>
        <p class="lead">
          Real games take all kinds of makers. Pick a skill and put one of its
          ideas in motion.
        </p>
        <div
          class="exhibit"
          ref="exhibit"
          @pointermove="tilt"
          @pointerleave="clearTilt"
        >
          <div class="poster-line">
            <span>Cover lab <b>/</b> 0{{ chosen + 1 }}</span>
            <span class="touch-copy">SELECT A SKILL BELOW</span>
          </div>
          <span class="backword" aria-hidden="true">{{ cover.title }}</span>
          <div :class="['portrait', { entered: enter }]" :key="cover.id">
            <div class="mount">
              <SafeArtwork :src="cover.skill?.art" alt="" ratio="1 / 1" />
            </div>
            <span class="cross c1">+</span><span class="cross c2">+</span>
          </div>
          <div class="poster-foot">
            <div aria-live="polite">
              <span class="overline">{{ cover.skill?.domain ?? 'Studio' }}</span
              ><strong>{{ cover.skill?.name ?? 'Game making' }}</strong>
            </div>
            <div class="pager">
              <button
                aria-label="Previous skill"
                @click="change(chosen - 1, $event)"
              >
                <UIcon name="i-lucide-arrow-left" />
              </button>
              <button
                aria-label="Next skill"
                @click="change(chosen + 1, $event)"
              >
                <UIcon name="i-lucide-arrow-right" />
              </button>
            </div>
          </div>
        </div>
        <div
          class="rail"
          role="group"
          aria-label="Select a skill"
          @keydown="selectByKey"
        >
          <button
            v-for="(c, i) in covers"
            :key="c.id"
            :style="{ '--chip': c.tint }"
            :aria-pressed="chosen === i"
            @click="change(i, $event)"
          >
            <SafeArtwork :src="c.skill?.art" ratio="1 / 1" alt="" />
            <span>{{ c.title }}</span
            ><UIcon name="i-lucide-arrow-up-right" aria-hidden="true" />
          </button>
        </div>
        <div class="cta-line">
          <button class="start" @click="openLab">
            Make it move <UIcon name="i-lucide-arrow-down" />
          </button>
          <span>1 minute · No account needed</span>
        </div>
      </div>
    </section>
    <section
      class="workshop"
      ref="lab"
      tabindex="-1"
      aria-labelledby="motion-title"
    >
      <div class="slab desk">
        <div class="coach">
          <span class="overline"
            ><UIcon name="i-lucide-scan" /> Private motion study</span
          >
          <h2 id="motion-title">{{ cover.sound }}</h2>
          <p>
            {{ cover.challenge }} Move the sliders and watch what changes. This
            is your own practice scene, not part of a published game.
          </p>
          <div v-if="proof" class="citation">
            <SafeArtwork
              :src="proof.art"
              :alt="proof.name ? proof.name + ' artwork' : ''"
              ratio="1 / 1"
            />
            <div>
              <small>Made by learners · Threadbare</small
              ><strong>{{ proof.name || 'Learner StoryQuest' }}</strong
              ><span v-if="proof.credit">{{ proof.credit }}</span>
              <a :href="links.book" target="_blank" rel="noopener noreferrer"
                >Explore the storybook <UIcon name="i-lucide-arrow-up-right"
              /></a>
            </div>
          </div>
        </div>
        <div class="editor">
          <div class="viewer" :class="{ split: compare }">
            <div v-if="compare" class="lane" aria-hidden="true">
              <small>Default</small>
              <div class="object" :style="pose(true)">
                <SafeArtwork :src="cover.skill?.art" ratio="1 / 1" alt="" />
              </div>
              <div class="axis" />
            </div>
            <div class="lane" aria-hidden="true">
              <small>Your version</small>
              <div class="object" :style="pose()">
                <SafeArtwork :src="cover.skill?.art" ratio="1 / 1" alt="" />
              </div>
              <div class="axis" />
            </div>
          </div>
          <div class="controls">
            <label class="time"
              >Frame position
              <input
                type="range"
                min="0"
                max="100"
                :value="Math.round(position * 100)"
                @input="scrub"
            /></label>
            <div class="sliders">
              <label
                ><span
                  >Wind-up <b>{{ settings.prep }}%</b></span
                ><input
                  type="range"
                  min="5"
                  max="70"
                  :value="settings.prep"
                  @input="input('prep', $event)"
              /></label>
              <label
                ><span
                  >Height <b>{{ settings.height }}%</b></span
                ><input
                  type="range"
                  min="20"
                  max="100"
                  :value="settings.height"
                  @input="input('height', $event)"
              /></label>
            </div>
            <div class="tools">
              <button class="start" @click="test">
                <UIcon
                  :name="playing ? 'i-lucide-square' : 'i-lucide-play'"
                />{{ playing ? 'Stop test' : 'Play test' }}
              </button>
              <button
                class="compare"
                :aria-pressed="compare"
                @click="compare = !compare"
              >
                <UIcon name="i-lucide-columns-2" /> Compare with default
              </button>
            </div>
            <p class="status" role="status">{{ status }}</p>
            <a
              v-if="download"
              class="download"
              :href="download"
              :download="'my-' + cover.id + '-motion-study.svg'"
              ><UIcon name="i-lucide-download" /> Download tested timing
              study</a
            >
          </div>
        </div>
      </div>
    </section>

    <section class="slab museum" aria-labelledby="proof-title">
      <div>
        <span class="overline">Real work · Open to explore</span>
        <h2 id="proof-title">Made to be played</h2>
        <p>
          See what learners built, then use it as inspiration for what you make
          next.
        </p>
      </div>
      <div class="pieces">
        <a
          v-for="q in quests.slice(0, 4)"
          :key="q.name"
          :href="links.book"
          target="_blank"
          rel="noopener noreferrer"
        >
          <SafeArtwork
            :src="q.art"
            :alt="q.name ? q.name + ' artwork' : ''"
            lazy
          />
          <div>
            <strong>{{ q.name || 'Learner StoryQuest' }}</strong
            ><small v-if="q.credit">{{ q.credit }}</small
            ><span
              >StoryQuest · Threadbare <UIcon name="i-lucide-arrow-up-right"
            /></span>
          </div>
        </a>
      </div>
      <div class="next">
        <article>
          <strong>Threadbare</strong>
          <p>
            Explore an open-source story RPG. Talk to an Elder to find the
            StoryQuests. Keyboard required to play.
          </p>
          <a :href="links.game" target="_blank" rel="noopener noreferrer"
            >Play Threadbare <UIcon name="i-lucide-arrow-up-right"
          /></a>
        </article>
        <article>
          <SafeArtwork
            :src="endstar"
            alt="Endstar platform artwork"
            ratio="1 / 1"
            lazy
          />
          <div>
            <strong>Endstar</strong>
            <p>
              See how two ASU students made Dungeon Unexplorer, their first 3D
              game.
            </p>
            <a :href="links.challenge" target="_blank" rel="noopener noreferrer"
              >Read the student story <UIcon name="i-lucide-arrow-up-right"
            /></a>
          </div>
        </article>
      </div>
      <a
        class="parents"
        :href="links.educators"
        target="_blank"
        rel="noopener noreferrer"
        >For educators <UIcon name="i-lucide-arrow-up-right"
      /></a>
    </section>
  </div>
</template>
<style scoped src="../../_hero04/cover/cover.css"></style>
