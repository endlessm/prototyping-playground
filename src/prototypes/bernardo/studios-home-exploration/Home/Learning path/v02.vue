<!-- @studio-id cch6zbn2f2vtpm8x -->
<!-- Folders: one folder per domain, its name on the tab, holding its skills and short lessons, with whole programs below. What you pick becomes Your path beside them: a course of your own with its time and what you'd make. -->
<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import KitSection from '../_kit/KitSection.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import KitAction from '../_kit/KitAction.vue'
import { createAccount } from '../_kit/actions'
import { useReducedMotion } from '../_kit/motion'
import { domainList, domains, type DomainId } from '../_kit/tokens'
import { kindLabel, piecesIn, programs, type Piece } from '../_learning-path/pieces'
import { createPath, formatTime, speakTime } from '../_learning-path/path'

const path = createPath()
const reduced = useReducedMotion()
const open = ref<DomainId>('game-design')
const said = ref('')

const folders = domainList.map((domain) => ({ ...domain, ...piecesIn(domain.id) }))

function folderCount(folder: (typeof folders)[number]) {
  const lessons = folder.lessons.length
  return lessons ? `${folder.skills.length} skills, ${lessons} lessons` : `${folder.skills.length} skills`
}

const pathPanel = ref<HTMLElement>()
// The dock only stands in for the path while the path itself is out of sight.
const pathOnScreen = ref(false)
let watcher: IntersectionObserver | undefined
// Which layout the cabinet shows, read from its own CSS (`--lp2-tabs`, set by the container query), so the roles always
// match what is on screen, also after a resize. Focus stays on the same folder button when the layout switches.
const cabinet = ref<HTMLElement>()
const tabbed = ref(false)
let sizes: ResizeObserver | undefined
function readLayout() {
  if (!cabinet.value) return
  const next = getComputedStyle(cabinet.value).getPropertyValue('--lp2-tabs').trim() === '1'
  if (next === tabbed.value) return
  const focused = (document.activeElement as HTMLElement | null)?.dataset.tab
  tabbed.value = next
  if (focused) nextTick(() => cabinet.value?.querySelector<HTMLElement>(`[data-tab="${focused}"]`)?.focus())
}
onMounted(() => {
  watcher = new IntersectionObserver(([entry]) => (pathOnScreen.value = Boolean(entry?.isIntersecting)))
  if (pathPanel.value) watcher.observe(pathPanel.value)
  readLayout()
  sizes = new ResizeObserver(readLayout)
  if (cabinet.value) sizes.observe(cabinet.value)
})
onBeforeUnmount(() => {
  watcher?.disconnect()
  sizes?.disconnect()
})

const pickedIn = (domain: DomainId) => path.list.value.filter((piece) => piece.domain === domain).length

// Arrow keys, Home and End move between the folder buttons and open the one they reach.
function moveTab(event: KeyboardEvent) {
  const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
  const at = folders.findIndex((folder) => folder.id === open.value)
  let next: number
  if (event.key in keys) next = (at + keys[event.key]! + folders.length) % folders.length
  else if (event.key === 'Home') next = 0
  else if (event.key === 'End') next = folders.length - 1
  else return
  event.preventDefault()
  const group = event.currentTarget as HTMLElement
  open.value = folders[next]!.id
  nextTick(() => group.querySelector<HTMLElement>(`[data-tab="${open.value}"]`)?.focus())
}

// Below desktop width the path sits under the folders: the dock jumps to it.
function showPath() {
  pathPanel.value?.scrollIntoView({ behavior: reduced.value ? 'auto' : 'smooth', block: 'start' })
  pathPanel.value?.focus({ preventScroll: true })
}

function tone(piece: Piece) {
  return piece.domain
    ? {
        '--lp2-color': domains[piece.domain].color,
        '--lp2-soft': domains[piece.domain].soft,
        '--lp2-ink': domains[piece.domain].ink,
      }
    : { '--lp2-color': '#94a3b8', '--lp2-soft': '#f1f5f9', '--lp2-ink': '#475569' }
}

function pick(piece: Piece) {
  path.toggle(piece.id)
  said.value = path.has(piece.id)
    ? `${piece.name} added. Your path is ${speakTime(path.minutes.value)}.`
    : `${piece.name} removed. Your path is ${speakTime(path.minutes.value)}.`
}

function drop(piece: Piece) {
  path.remove(piece.id)
  said.value = `${piece.name} removed. Your path is ${speakTime(path.minutes.value)}.`
}

function clear() {
  path.clear()
  said.value = 'Your path is empty.'
}

const counts = computed(() => {
  const kinds = { skill: 0, lesson: 0, program: 0 }
  for (const piece of path.list.value) kinds[piece.kind] += 1
  return [
    kinds.skill && `${kinds.skill} ${kinds.skill === 1 ? 'workshop' : 'workshops'}`,
    kinds.lesson && `${kinds.lesson} ${kinds.lesson === 1 ? 'lesson' : 'lessons'}`,
    kinds.program && `${kinds.program} ${kinds.program === 1 ? 'program' : 'programs'}`,
  ]
    .filter(Boolean)
    .join(' · ')
})

const shape = computed(() => {
  const fields = path.domainCount.value
  const withProgram = path.list.value.some((piece) => piece.kind === 'program')
  if (!fields) return 'A whole program'
  if (fields === 1) return withProgram ? 'One domain, plus a program' : 'Specializing in one domain'
  return `Branching out over ${fields} domains`
})
</script>

<template>
  <KitSection lines glow="left" :tints="[domains['go-to-market'].color, domains['game-design'].color]" :strength="0.3">
    <SectionHeading
      title="Make your own"
      highlight="learning path"
      lede="You can specialize in something or you can branch out and pursue multiple domains."
    />

    <div class="lp2-layout">
      <div class="lp2-shelf">
        <div ref="cabinet" class="lp2-cabinet" :class="tabbed ? 'lp2-tabbed' : 'lp2-accordion'">
          <!-- Desktop: the folder buttons are one tab group (arrows move between them) and the open folder follows it. -->
          <div v-if="tabbed" role="tablist" aria-label="Domains" class="lp2-tabs" @keydown="moveTab">
            <button
              v-for="folder in folders"
              :id="`lp2-tab-${folder.id}`"
              :key="folder.id"
              type="button"
              role="tab"
              class="lp2-tab"
              :class="{ 'lp2-tab-open': open === folder.id }"
              :style="{ '--lp2-color': folder.color, '--lp2-soft': folder.soft, '--lp2-ink': folder.ink }"
              :aria-selected="open === folder.id"
              :aria-controls="`lp2-folder-${folder.id}`"
              :tabindex="open === folder.id ? 0 : -1"
              :data-tab="folder.id"
              @click="open = folder.id"
            >
              <i class="lp2-pip" aria-hidden="true" />
              <span class="lp2-tab-words">
                <span class="lp2-tab-name">{{ folder.label }}</span>
                <span class="lp2-tab-count">{{ folderCount(folder) }}</span>
              </span>
              <span v-if="pickedIn(folder.id)" class="lp2-tab-picked">
                <UIcon name="i-lucide-check" class="size-3" aria-hidden="true" />
                {{ pickedIn(folder.id) }}<span class="sr-only"> in your path</span>
              </span>
            </button>
          </div>
          <template v-for="folder in folders" :key="folder.id">
            <!-- Phone: each folder opens right under its own button, an accordion. -->
            <button
              v-if="!tabbed"
              :id="`lp2-tab-${folder.id}`"
              type="button"
              class="lp2-tab"
              :class="{ 'lp2-tab-open': open === folder.id }"
              :style="{ '--lp2-color': folder.color, '--lp2-soft': folder.soft, '--lp2-ink': folder.ink }"
              :aria-expanded="open === folder.id"
              :aria-controls="`lp2-folder-${folder.id}`"
              :data-tab="folder.id"
              @click="open = folder.id"
            >
              <i class="lp2-pip" aria-hidden="true" />
              <span class="lp2-tab-words">
                <span class="lp2-tab-name">{{ folder.label }}</span>
                <span class="lp2-tab-count">{{ folderCount(folder) }}</span>
              </span>
              <span v-if="pickedIn(folder.id)" class="lp2-tab-picked">
                <UIcon name="i-lucide-check" class="size-3" aria-hidden="true" />
                {{ pickedIn(folder.id) }}<span class="sr-only"> in your path</span>
              </span>
            </button>
            <div
              v-show="open === folder.id"
              :id="`lp2-folder-${folder.id}`"
              class="lp2-folder"
              :role="tabbed ? 'tabpanel' : 'region'"
              :aria-labelledby="`lp2-tab-${folder.id}`"
              :style="{ '--lp2-color': folder.color, '--lp2-soft': folder.soft, '--lp2-ink': folder.ink }"
            >
              <p class="lp2-folder-label">Workshops · 1 hour each</p>
              <ul class="lp2-skills">
                <li v-for="skill in folder.skills" :key="skill.id">
                  <button
                    type="button"
                    class="lp2-skill"
                    :class="{ 'lp2-on': path.has(skill.id) }"
                    :aria-pressed="path.has(skill.id)"
                    :data-piece="skill.id"
                    @click="pick(skill)"
                  >
                    <span class="lp2-skill-art"><img :src="skill.art" alt="" draggable="false" /></span>
                    <span class="lp2-skill-name">{{ skill.name }}</span>
                    <span class="lp2-skill-makes">{{ skill.makes }}</span>
                    <span class="lp2-add" aria-hidden="true">
                      <UIcon :name="path.has(skill.id) ? 'i-lucide-check' : 'i-lucide-plus'" class="size-3.5" />
                      {{ path.has(skill.id) ? 'Added' : 'Add' }}
                    </span>
                  </button>
                </li>
              </ul>
              <template v-if="folder.lessons.length">
                <p class="lp2-folder-label">Short lessons</p>
                <ul class="lp2-lessons">
                  <li v-for="lesson in folder.lessons" :key="lesson.id">
                    <button
                      type="button"
                      class="lp2-lesson"
                      :class="{ 'lp2-on': path.has(lesson.id) }"
                      :aria-pressed="path.has(lesson.id)"
                      :data-piece="lesson.id"
                      @click="pick(lesson)"
                    >
                      <span class="lp2-lesson-icon" aria-hidden="true"><UIcon :name="lesson.icon!" class="size-4" /></span>
                      <span class="lp2-lesson-words">
                        <span class="lp2-lesson-name">{{ lesson.name }}</span>
                        <span class="lp2-lesson-meta">{{ lesson.minutes }} min · {{ lesson.makes }}</span>
                      </span>
                      <span class="lp2-lesson-mark" aria-hidden="true">
                        <UIcon :name="path.has(lesson.id) ? 'i-lucide-check' : 'i-lucide-plus'" class="size-4" />
                      </span>
                    </button>
                  </li>
                </ul>
              </template>
            </div>
          </template>
        </div>

        <div class="lp2-programs">
          <h3 class="lp2-programs-title">Or take a whole program</h3>
          <ul class="lp2-program-list">
            <li v-for="program in programs" :key="program.id">
              <button
                type="button"
                class="lp2-program"
                :class="{ 'lp2-on': path.has(program.id) }"
                :aria-pressed="path.has(program.id)"
                :data-piece="program.id"
                @click="pick(program)"
              >
                <span class="lp2-program-art"><img :src="program.art" alt="" draggable="false" /></span>
                <span class="lp2-program-words">
                  <span class="lp2-program-name">{{ program.name }}</span>
                  <span class="lp2-program-meta">{{ program.shape }} · {{ program.age }}</span>
                  <span class="lp2-program-makes">{{ program.makes }}</span>
                  <span v-if="program.extra" class="lp2-program-extra">
                    <UIcon name="i-lucide-info" class="size-3.5 shrink-0" aria-hidden="true" />
                    {{ program.extra }}
                  </span>
                </span>
                <span class="lp2-add" aria-hidden="true">
                  <UIcon :name="path.has(program.id) ? 'i-lucide-check' : 'i-lucide-plus'" class="size-3.5" />
                  {{ path.has(program.id) ? 'Added' : 'Add' }}
                </span>
              </button>
            </li>
          </ul>
        </div>

        <Transition name="lp2-dock">
          <div v-if="path.list.value.length && !pathOnScreen" class="lp2-dock">
            <span class="lp2-dock-words">
              <span class="lp2-dock-total">{{ path.time.value }}</span>
              <span class="lp2-dock-count">{{ counts }}</span>
            </span>
            <UButton
              color="neutral"
              variant="solid"
              size="lg"
              trailing-icon="i-lucide-arrow-down"
              class="lp2-dock-go"
              @click="showPath"
            >
              See your path
            </UButton>
          </div>
        </Transition>
      </div>

      <aside ref="pathPanel" class="lp2-path" tabindex="-1" aria-labelledby="lp2-path-title">
        <div class="lp2-path-head">
          <h3 id="lp2-path-title" class="lp2-path-title">Your path</h3>
          <UButton
            v-if="path.list.value.length"
            color="neutral"
            variant="ghost"
            size="md"
            class="lp2-clear"
            @click="clear"
          >
            Clear
          </UButton>
        </div>
        <p class="lp2-total" :aria-label="`Total time ${speakTime(path.minutes.value)}`">{{ path.time.value }}</p>
        <p class="lp2-counts">{{ counts || 'A course of your own, built from the folders' }}</p>
        <template v-if="path.shares.value.length">
          <div class="lp2-mix" aria-hidden="true">
            <span
              v-for="share in path.shares.value"
              :key="share.id"
              :style="{ flexGrow: share.minutes, background: share.color }"
            />
          </div>
          <p class="lp2-shape">{{ shape }}</p>
        </template>

        <p v-if="!path.list.value.length" class="lp2-empty">
          Open a folder and add what you like. Stay in one domain, or mix a few.
        </p>
        <ol v-else class="lp2-steps" aria-label="Pieces in your path">
          <li v-for="(piece, index) in path.list.value" :key="piece.id" class="lp2-step" :style="tone(piece)">
            <span class="lp2-step-number" aria-hidden="true">{{ index + 1 }}</span>
            <span class="lp2-step-words">
              <span class="lp2-step-name">{{ piece.name }}</span>
              <span class="lp2-step-meta">{{ kindLabel[piece.kind] }} · {{ formatTime(piece.minutes) }}</span>
            </span>
            <UButton
              color="neutral"
              variant="ghost"
              size="sm"
              icon="i-lucide-x"
              class="lp2-remove"
              :aria-label="`Remove ${piece.name}`"
              @click="drop(piece)"
            />
          </li>
        </ol>

        <div v-if="path.list.value.length" class="lp2-makes">
          <p class="lp2-makes-title">You'd make</p>
          <ul>
            <li v-for="piece in path.list.value" :key="piece.id">{{ piece.makes }}</li>
          </ul>
        </div>

        <KitAction v-bind="createAccount" size="lg" block class="lp2-action" />
        <p class="lp2-keep">Create an account to keep your path.</p>
      </aside>
    </div>
    <p class="sr-only" aria-live="polite">{{ said }}</p>
  </KitSection>
</template>

<style scoped>
.lp2-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--kit-gap);
  margin-top: 40px;
}

.lp2-cabinet {
  --lp2-tabs: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 6px;
}

/* Phone: the open button and its folder are one piece: no gap, one border around both. */
.lp2-accordion .lp2-tab-open {
  border-bottom-color: var(--lp2-soft);
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
}

.lp2-accordion .lp2-tab-open + .lp2-folder {
  margin-top: -7px;
  border-top: 0;
  border-top-left-radius: 0;
  border-top-right-radius: 0;
}

/* The tab group lays its tabs straight into the cabinet's grid. */
.lp2-tabs {
  display: contents;
}

.lp2-tab {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 48px;
  padding: 10px 14px;
  border: 1px solid color-mix(in srgb, var(--lp2-color) 45%, #e2e8f0);
  border-radius: var(--kit-radius-md);
  background: color-mix(in srgb, var(--lp2-color) 12%, #fff);
  color: var(--kit-ink);
  font-size: 15px;
  font-weight: 600;
  text-align: start;
  cursor: pointer;
  transition:
    background-color 0.15s ease-out,
    transform 0.15s ease-out;
}

.lp2-tab:hover {
  background: color-mix(in srgb, var(--lp2-color) 20%, #fff);
}

.lp2-tab-picked {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 3px;
  align-self: center;
  padding: 2px 8px 2px 6px;
  border-radius: 999px;
  background: var(--lp2-ink);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.lp2-tab:focus-visible,
.lp2-skill:focus-visible,
.lp2-lesson:focus-visible,
.lp2-program:focus-visible {
  outline: 3px solid var(--kit-action);
  outline-offset: 2px;
}

/* A folder button's ring sits inside it, so it never draws a line between the button and its open folder. */
.lp2-tab:focus-visible {
  outline-offset: -6px;
}

.lp2-tab-open {
  border-color: var(--lp2-color);
  background: var(--lp2-soft);
  color: var(--lp2-ink);
}

.lp2-pip {
  flex: none;
  width: 10px;
  height: 10px;
  border-radius: 3px;
  background: var(--lp2-color);
}

.lp2-tab-words {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.lp2-tab-name {
  line-height: 1.2;
}

.lp2-tab-count {
  color: var(--kit-text);
  font-size: 12px;
  font-weight: 500;
}

.lp2-dock {
  position: sticky;
  bottom: 12px;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 20px;
  padding: 10px 10px 10px 16px;
  border: 1px solid var(--kit-line-strong);
  border-radius: var(--kit-radius-lg);
  background: #fff;
  box-shadow: 0 16px 40px -20px #0f172a59;
}

.lp2-dock-words {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.lp2-dock-total {
  color: var(--kit-ink);
  font-size: 17px;
  font-weight: 700;
}

.lp2-dock-count {
  color: var(--kit-muted);
  font-size: 13px;
}

.lp2-dock-enter-active,
.lp2-dock-leave-active {
  transition:
    opacity 0.2s ease-out,
    transform 0.2s ease-out;
}

.lp2-dock-enter-from,
.lp2-dock-leave-to {
  opacity: 0;
  transform: translateY(12px);
}

/* Touch-sized below desktop width, where the path sits under the folders. */
.lp2-dock-go,
.lp2-clear,
.lp2-remove {
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
}

.lp2-path:focus-visible {
  outline: 3px solid var(--kit-action);
  outline-offset: 3px;
}

.lp2-folder {
  padding: 16px;
  border: 1px solid var(--lp2-color);
  border-radius: var(--kit-radius-lg);
  background: var(--lp2-soft);
}

.lp2-folder-label {
  margin-bottom: 10px;
  color: var(--lp2-ink);
  font-size: 13px;
  font-weight: 600;
}

.lp2-folder-label + ul + .lp2-folder-label,
.lp2-skills + .lp2-folder-label {
  margin-top: 20px;
}

.lp2-skills,
.lp2-lessons,
.lp2-program-list {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.lp2-skills > li,
.lp2-lessons > li,
.lp2-program-list > li {
  display: flex;
}

.lp2-skill {
  position: relative;
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr) auto;
  grid-template-rows: auto 1fr;
  column-gap: 12px;
  row-gap: 4px;
  width: 100%;
  padding: 12px;
  border: 1px solid #0f172a14;
  border-radius: var(--kit-radius-md);
  background: #fff;
  color: var(--kit-ink);
  text-align: start;
  cursor: pointer;
  box-shadow: 0 1px 2px #0f172a0d;
  transition:
    transform 0.15s ease-out,
    box-shadow 0.15s ease-out;
}

.lp2-skill:hover,
.lp2-program:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 24px -14px #0f172a40;
}

.lp2-skill-art {
  display: grid;
  grid-row: 1 / span 2;
  place-items: center;
  width: 64px;
  height: 64px;
  border-radius: var(--kit-radius-sm);
  background: var(--lp2-soft);
}

.lp2-skill-art img {
  width: 82%;
  height: 82%;
  object-fit: contain;
}

.lp2-skill-name {
  grid-column: 2;
  grid-row: 1;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.25;
}

.lp2-skill-makes {
  grid-column: 2 / -1;
  color: var(--kit-muted);
  font-size: 13px;
  line-height: 1.35;
}

/* In the card's own column, so the name never runs under it. Add and Added keep one width. */
.lp2-add {
  display: inline-flex;
  align-items: center;
  align-self: start;
  justify-content: center;
  gap: 4px;
  min-width: 74px;
  padding: 2px 8px 2px 6px;
  border: 1px solid var(--kit-line-strong);
  border-radius: 999px;
  background: #fff;
  color: var(--kit-text);
  font-size: 12px;
  font-weight: 600;
}

.lp2-skill .lp2-add {
  grid-column: 3;
  grid-row: 1;
}

.lp2-program .lp2-add {
  position: absolute;
  top: 12px;
  right: 12px;
}

.lp2-skill.lp2-on,
.lp2-lesson.lp2-on,
.lp2-program.lp2-on {
  border-color: var(--lp2-color);
  box-shadow:
    0 0 0 1px var(--lp2-color),
    0 10px 24px -14px #0f172a40;
}

.lp2-on .lp2-add,
.lp2-on .lp2-lesson-mark {
  border-color: var(--lp2-ink);
  background: var(--lp2-ink);
  color: #fff;
}

.lp2-lesson {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #0f172a14;
  border-radius: var(--kit-radius-md);
  background: #ffffffd9;
  color: var(--kit-ink);
  text-align: start;
  cursor: pointer;
}

.lp2-lesson:hover {
  background: #fff;
}

.lp2-lesson-icon {
  display: grid;
  flex: none;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: var(--kit-radius-sm);
  background: var(--lp2-soft);
  color: var(--lp2-ink);
}

.lp2-lesson-words {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.lp2-lesson-name {
  font-size: 14px;
  font-weight: 600;
}

.lp2-lesson-meta {
  color: var(--kit-muted);
  font-size: 13px;
}

.lp2-lesson-mark {
  display: grid;
  flex: none;
  place-items: center;
  width: 28px;
  height: 28px;
  border: 1px solid var(--kit-line-strong);
  border-radius: 999px;
  background: #fff;
  color: var(--kit-text);
}

.lp2-programs {
  margin-top: 32px;
}

.lp2-programs-title {
  margin-bottom: 12px;
  color: var(--kit-ink);
  font-size: 18px;
  font-weight: 700;
}

.lp2-program {
  --lp2-color: #64748b;
  --lp2-ink: #334155;
  position: relative;
  display: flex;
  gap: 14px;
  width: 100%;
  padding: 14px;
  border: 1px solid var(--kit-line-strong);
  border-radius: var(--kit-radius-lg);
  background: #fff;
  color: var(--kit-ink);
  text-align: start;
  cursor: pointer;
  transition:
    transform 0.15s ease-out,
    box-shadow 0.15s ease-out;
}

.lp2-program-art {
  display: grid;
  flex: none;
  place-items: center;
  width: 72px;
  height: 72px;
  border-radius: var(--kit-radius-md);
  background: #f8fafc;
}

.lp2-program-art img {
  width: 84%;
  height: 84%;
  object-fit: contain;
}

.lp2-program-words {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.lp2-program-name {
  padding-right: 84px;
  font-size: 16px;
  font-weight: 700;
}

.lp2-program-meta {
  color: var(--kit-text);
  font-size: 13px;
  font-weight: 500;
}

.lp2-program-makes {
  color: var(--kit-muted);
  font-size: 13px;
  line-height: 1.35;
}

/* What else a program asks sits apart from what it makes, so the two never read as one sentence. */
.lp2-program-extra {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  margin-top: 8px;
  padding: 6px 8px;
  border-radius: var(--kit-radius-sm);
  background: #f1f5f9;
  color: var(--kit-text);
  font-size: 13px;
  line-height: 1.35;
}

.lp2-program-extra .iconify {
  margin-top: 2px;
}

.lp2-path {
  align-self: start;
  padding: 24px;
  border: 1px solid var(--kit-line-strong);
  border-radius: var(--kit-radius-xl);
  background: #fff;
  box-shadow: 0 24px 56px -36px #0f172a4d;
}

.lp2-path-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.lp2-path-title {
  color: var(--kit-ink);
  font-family: var(--font-heading, inherit);
  font-size: 22px;
  font-weight: 700;
}

.lp2-total {
  margin-top: 10px;
  color: var(--kit-ink);
  font-family: var(--font-heading, inherit);
  font-size: 44px;
  font-weight: 700;
  line-height: 1.05;
}

.lp2-counts {
  margin-top: 4px;
  color: var(--kit-muted);
  font-size: 14px;
}

.lp2-mix {
  display: flex;
  gap: 2px;
  height: 10px;
  margin-top: 14px;
  overflow: hidden;
  border-radius: 999px;
}

.lp2-shape {
  margin-top: 8px;
  color: var(--kit-text);
  font-size: 13px;
  font-weight: 600;
}

.lp2-empty {
  margin-top: 18px;
  padding: 16px;
  border: 1.5px dashed var(--kit-line-strong);
  border-radius: var(--kit-radius-md);
  color: var(--kit-muted);
  font-size: 14px;
}

.lp2-steps {
  display: grid;
  gap: 6px;
  margin: 18px 0 0;
  padding: 0;
  list-style: none;
}

.lp2-step {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 4px 6px 6px;
  border-radius: var(--kit-radius-md);
  background: var(--lp2-soft);
}

.lp2-step-number {
  display: grid;
  flex: none;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: var(--kit-radius-sm);
  background: var(--lp2-ink);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
}

.lp2-step-words {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
}

.lp2-step-name {
  color: var(--kit-ink);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.25;
}

.lp2-step-meta {
  color: var(--kit-muted);
  font-size: 12px;
}

.lp2-makes {
  margin-top: 18px;
}

.lp2-makes-title {
  color: var(--kit-ink);
  font-size: 14px;
  font-weight: 700;
}

.lp2-makes ul {
  display: grid;
  gap: 4px;
  margin: 6px 0 0;
  padding-left: 18px;
  list-style: disc;
  color: var(--kit-text);
  font-size: 14px;
}

.lp2-action {
  margin-top: 22px;
}

.lp2-keep {
  margin-top: 8px;
  color: var(--kit-muted);
  font-size: 13px;
  text-align: center;
}

@container kit-section (min-width: 640px) {
  /* A sixth, narrow column keeps the last tab off the folder's rounded corner. */
  .lp2-cabinet {
    --lp2-tabs: 1;
    grid-template-columns: repeat(5, minmax(0, 1fr)) 14px;
    align-items: end;
    gap: 0 6px;
  }

  /* Closed folders are shorter and tucked behind the open one: their bodies run under its top edge. */
  .lp2-tab {
    grid-row: 1;
    z-index: 0;
    align-items: flex-start;
    min-height: 62px;
    margin-bottom: -14px;
    padding-bottom: 24px;
    border-bottom: 0;
    border-radius: var(--kit-radius-lg) var(--kit-radius-lg) 0 0;
    box-shadow: inset 0 -16px 14px -14px #0f172a1f;
  }

  .lp2-tab:not(.lp2-tab-open):hover {
    transform: translateY(-3px);
  }

  /* A closed folder shows only its name (and what you picked from it); its count is still read out. */
  .lp2-tab:not(.lp2-tab-open) {
    min-height: 0;
    font-size: 13px;
  }

  .lp2-tab:not(.lp2-tab-open) .lp2-tab-count {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .lp2-tab:not(.lp2-tab-open) .lp2-pip {
    margin-top: 3px;
  }

  .lp2-tab-open {
    z-index: 2;
    min-height: 0;
    margin-bottom: -1px;
    padding-top: 14px;
    padding-bottom: 14px;
    border-color: var(--lp2-color);
    background: var(--lp2-soft);
    color: var(--lp2-ink);
    box-shadow: none;
  }

  .lp2-tab-open .lp2-tab-count {
    color: var(--kit-text);
  }

  .lp2-pip {
    margin-top: 4px;
  }

  .lp2-tab-picked {
    position: absolute;
    top: -9px;
    right: 10px;
    box-shadow: 0 0 0 2px #fff;
  }

  .lp2-folder {
    position: relative;
    z-index: 1;
    grid-row: 2;
    grid-column: 1 / -1;
    padding: 20px;
    box-shadow:
      0 -6px 14px -10px #0f172a40,
      0 24px 48px -36px #0f172a40;
  }

  /* Game Design's tab always stands over the folder's top left corner, open or closed, so that corner is square. */
  .lp2-folder {
    border-top-left-radius: 0;
  }

  .lp2-skills {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .lp2-lessons {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .lp2-program-list {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .lp2-program {
    flex-direction: column;
  }
}

@container kit-section (min-width: 1024px) {
  .lp2-layout {
    grid-template-columns: minmax(0, 1fr) 340px;
    gap: 32px;
    margin-top: 48px;
  }

  .lp2-path {
    position: sticky;
    top: 24px;
    padding: 28px;
  }

  .lp2-dock {
    display: none;
  }

  .lp2-clear,
  .lp2-remove {
    min-width: 32px;
    min-height: 32px;
  }
}

@container kit-section (min-width: 1280px) {
  .lp2-layout {
    grid-template-columns: minmax(0, 1fr) 360px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .lp2-skill,
  .lp2-program,
  .lp2-tab {
    transition: none;
  }

  .lp2-skill:hover,
  .lp2-program:hover,
  .lp2-tab:not(.lp2-tab-open):hover {
    transform: none;
  }

  .lp2-dock-enter-active,
  .lp2-dock-leave-active {
    transition: none;
  }
}
</style>
