<!-- @studio-id dafpsjmcyhddd0gj -->
<!-- The whole marketing home as one page, opened by the logo changing material, with a list beside it to switch each section's version, move, hide and reset sections. -->
<script setup lang="ts">
import { computed, defineAsyncComponent, nextTick, onBeforeUnmount, onMounted, ref, watch, type Component } from 'vue'
import TopBar from './_kit2/TopBar.vue'
import { providePage, provideSectionsOnPage } from './_kit/page'
import BuilderList from './_builder/BuilderList.vue'
import BuilderSection from './_builder/BuilderSection.vue'
import { useOpening } from './_builder/useOpening'
import LogoIntro from './_hero/r5-LogoIntro.vue'
import {
  lastSection,
  moveSection,
  readCatalog,
  setHidden,
  setVersion,
  shownVersion,
  type BuilderRow,
} from './_builder/arrangement'
import { useArrangement, type FontSet } from './_builder/useArrangement'

// Every section's version files, found by their folder: a new section or version shows up without editing this
// file. Each loads only when shown. versions.json is read as text, so a half-written one can't break the page.
const loaders = import.meta.glob('./*/v[0-9][0-9].vue') as Record<string, () => Promise<unknown>>
const records = import.meta.glob('./*/versions.json', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

const catalog = readCatalog(Object.keys(loaders), records)
const components = new Map<string, Component>(
  Object.entries(loaders).map(([file, load]) => [file, defineAsyncComponent(load as never)]),
)
const available = ref(Object.keys(catalog))

providePage()
const { arrangement, change, reset, listOpen, fonts, canSave } = useArrangement(available)

const versionName = (number: number) => `v${String(number).padStart(2, '0')}`
const slotId = (name: string) => `sb-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

const rows = computed<BuilderRow[]>(() =>
  arrangement.value.order.map((name) => ({
    name,
    versions: catalog[name]!,
    shown: shownVersion(catalog[name]!, arrangement.value.versions[name])!.number,
    hidden: arrangement.value.hidden.includes(name),
    locked: name === lastSection,
  })),
)

const page = computed(() =>
  rows.value
    .filter((row) => !row.hidden)
    .map((row) => {
      const entry = row.versions.find((version) => version.number === row.shown)!
      return {
        name: row.name,
        file: entry.file,
        component: components.get(entry.file)!,
        label: `${row.name} ${versionName(entry.number)}`,
        slotId: slotId(row.name),
      }
    }),
)
provideSectionsOnPage({
  names: computed(() => page.value.map((section) => section.name)),
  // Sections point down to each other; the page goes there as the list does, and focus moves to the section's
  // heading so a keyboard continues from there.
  go: async (name) => {
    const heading = (await goToSection(name))?.querySelector<HTMLElement>('h2')
    if (!heading) return
    heading.setAttribute('tabindex', '-1')
    heading.focus({ preventScroll: true })
  },
})

const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches

// Loads a version's code ahead of drawing it. Vue's async component remembers what its own loader returned, so a
// section preloaded this way draws in the same pass as its neighbours instead of arriving a moment later and
// pushing the sections below it down after they have started watching whether they are on screen.
function preload(file: string) {
  const component = components.get(file) as { __asyncLoader?: () => Promise<unknown> } | undefined
  return (component?.__asyncLoader ?? loaders[file]!)().catch(() => undefined)
}

// Mounting 11 sections at once stalls the first paint: they mount one by one, top first, each already loaded.
const mounted = ref(new Set<string>())
let mountTimer: ReturnType<typeof setTimeout> | undefined

async function mountNext() {
  const next = page.value.find((section) => !mounted.value.has(section.name))
  // The opening needs only the first section; the rest wait, so mounting them doesn't make it stutter.
  if (!next || (opening.on.value && mounted.value.size > 0)) return
  await preload(next.file)
  if (mounted.value.has(next.name)) return
  mounted.value = new Set([...mounted.value, next.name])
  await settle()
  clearTimeout(mountTimer)
  mountTimer = setTimeout(mountNext, 60)
}

async function mountAll() {
  clearTimeout(mountTimer)
  await Promise.all(page.value.map((section) => preload(section.file)))
  mounted.value = new Set([...mounted.value, ...page.value.map((section) => section.name)])
  await settle()
}

function settle() {
  return new Promise<void>((resolve) =>
    nextTick(() => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))),
  )
}

// Keeps one element where it is on screen while the sections around it change height, until the page settles
// or the person scrolls.
let holding = 0

function hold(element: HTMLElement, top: number, duration = 1400) {
  const id = ++holding
  const end = performance.now() + duration
  const stop = () => (holding = id === holding ? holding + 1 : holding)
  const inputs = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const
  inputs.forEach((type) => addEventListener(type, stop, { once: true, passive: true }))
  const step = () => {
    if (id !== holding || performance.now() > end || !element.isConnected) {
      inputs.forEach((type) => removeEventListener(type, stop))
      return
    }
    const drift = element.getBoundingClientRect().top - top
    if (Math.abs(drift) > 0.5) scrollBy({ top: drift, behavior: 'instant' })
    requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

// The topmost section still in view under the top bar: the one the page keeps in place.
function anchor() {
  for (const section of page.value) {
    const element = document.getElementById(section.slotId)
    if (element && element.getBoundingClientRect().bottom > 64) return element
  }
  return null
}

// What stays put when a section changes: the section itself when it starts on screen or lower, else the first
// section that starts on screen, else whatever fills the screen.
function anchorFor(changed: HTMLElement | null) {
  if (!changed) return anchor()
  const box = changed.getBoundingClientRect()
  if (box.top >= 63) return changed
  for (const section of page.value) {
    const element = document.getElementById(section.slotId)
    const top = element?.getBoundingClientRect().top ?? -1
    if (element && element !== changed && top >= 63 && top < innerHeight) return element
  }
  return box.bottom > 64 ? changed : anchor()
}

// A section near the end that gets shorter would pull the page down with it: the page keeps its height until the
// space it no longer needs is out of sight.
const pageEl = ref<HTMLElement>()
let releaseHeight: (() => void) | undefined

function freePageHeight() {
  if (pageEl.value) pageEl.value.style.minHeight = ''
  if (releaseHeight) removeEventListener('scroll', releaseHeight)
  releaseHeight = undefined
}

function keepPageHeight() {
  const element = pageEl.value
  if (!element) return
  freePageHeight()
  element.style.minHeight = `${element.offsetHeight}px`
  releaseHeight = () => {
    const content = element.lastElementChild?.getBoundingClientRect().bottom ?? 0
    if (content >= innerHeight) freePageHeight()
  }
  addEventListener('scroll', releaseHeight, { passive: true })
}

// The page opens with the hero's opening, over whichever section comes first. Coming back to the middle of the page
// (a reload, a new version landing) skips it.
const scrollKey = 'home-site-builder:scroll'
const savedScroll = Number(sessionStorage.getItem(scrollKey) ?? 0)
const opening = useOpening({
  page: pageEl,
  first: () => (page.value[0] ? document.getElementById(page.value[0].slotId) : null),
  play: !reduced && savedScroll === 0,
})

// Set once the first section is drawn; until then the opening is a white page with the logo on it.
const openingArea = ref<HTMLElement>()
watch(
  () => mounted.value.size > 0 && opening.take.value + 1,
  async (ready) => {
    if (!ready) return
    await nextTick()
    openingArea.value = opening.scene.area
  },
)

function openingDone() {
  opening.done()
  mountNext()
}

function replay() {
  freePageHeight()
  if (document.documentElement.clientWidth < 760) listOpen.value = false
  nextTick(opening.replay)
}

async function chooseVersion(name: string, number: number) {
  const entry = catalog[name]?.find((version) => version.number === number)
  if (!entry) return
  const slot = document.getElementById(slotId(name))
  const kept = anchorFor(slot)
  const keptTop = kept?.getBoundingClientRect().top ?? 0
  // The old version keeps its height until the new one is drawn, so the page doesn't collapse in between.
  if (slot) slot.style.minHeight = `${slot.offsetHeight}px`
  keepPageHeight()
  await preload(entry.file)
  change(setVersion(arrangement.value, name, number))
  if (kept) hold(kept, keptTop)
  await settle()
  await new Promise((resolve) => setTimeout(resolve, 80))
  if (slot) slot.style.minHeight = ''
}

function move(from: number, to: number) {
  freePageHeight()
  const kept = anchor()
  const keptTop = kept?.getBoundingClientRect().top ?? 0
  change({ ...arrangement.value, order: moveSection(arrangement.value.order, from, to) })
  if (kept) hold(kept, keptTop, 600)
}

// Passed to _kit/type.css, which every section and the top bar read their fonts from.
const fontStyle = computed(() =>
  fonts.value === 'allo' ? { '--home-title': "'Allo', sans-serif", '--home-body': "'Allo', sans-serif" } : undefined,
)

// The other fonts change every section's height, so what is on screen is held in place.
function chooseFonts(set: FontSet) {
  freePageHeight()
  const kept = anchor()
  const keptTop = kept?.getBoundingClientRect().top ?? 0
  fonts.value = set
  if (kept) hold(kept, keptTop)
}

function hide(name: string, hidden: boolean) {
  freePageHeight()
  change(setHidden(arrangement.value, name, hidden))
  if (!hidden) mounted.value = new Set([...mounted.value, name])
}

async function goToSection(name: string) {
  await mountAll()
  const element = document.getElementById(slotId(name))
  if (!element) return null
  element.scrollIntoView({ behavior: 'instant', block: 'start' })
  hold(element, 64)
  return element
}

async function go(name: string) {
  if (!(await goToSection(name))) return
  // On a narrow page the list covers the section it just went to.
  if (document.documentElement.clientWidth < 760) closeList()
}

function resetPage() {
  freePageHeight()
  reset()
  scrollTo({ top: 0, behavior: 'instant' })
}

const listButton = ref<{ $el: HTMLElement }>()

function closeList() {
  listOpen.value = false
  nextTick(() => listButton.value?.$el.focus())
}

function openList() {
  listOpen.value = true
  nextTick(() => document.querySelector<HTMLElement>('.sb-side .sb-handle, .sb-side button')?.focus())
}

// The page comes back where it was after the studio reloads this view (a new version landing reloads it).
let scrollFrame = 0

function remember() {
  cancelAnimationFrame(scrollFrame)
  scrollFrame = requestAnimationFrame(() => sessionStorage.setItem(scrollKey, String(scrollY)))
}

onMounted(async () => {
  if (savedScroll > 0) {
    await mountAll()
    scrollTo({ top: savedScroll, behavior: 'instant' })
  } else {
    mountNext()
  }
  addEventListener('scroll', remember, { passive: true })
})

onBeforeUnmount(() => {
  clearTimeout(mountTimer)
  holding++
  freePageHeight()
  removeEventListener('scroll', remember)
})
</script>

<template>
  <div class="sb-wrap">
    <LogoIntro
      v-if="opening.on.value"
      :key="opening.take.value"
      :metrics="opening.scene.metrics"
      :area="openingArea"
      :landing="opening.scene.landing"
      :from="opening.scene.from"
      :to="opening.scene.to"
      :inset="opening.inset.value"
      :materials="16"
      :pace="1"
      :hold="380"
      :logo-width="640"
      :opening="1100"
      :scatter="0.4"
      @open="opening.open"
      @land="opening.landed.value = true"
      @done="openingDone"
    />
    <div class="sb-root">
      <div class="sb-frame" :class="{ 'sb-open': listOpen }">
        <div v-if="listOpen" class="sb-side">
          <BuilderList
            :rows="rows"
            :fonts="fonts"
            :still="reduced"
            :kept="canSave"
            @move="move"
            @version="chooseVersion"
            @hide="hide"
            @go="go"
            @reset="resetPage"
            @replay="replay"
            @fonts="chooseFonts"
            @close="closeList"
          />
        </div>
        <div ref="pageEl" class="sb-page" :style="fontStyle" :class="{ 'sb-holding': opening.holding.value }" :data-still="reduced || undefined">
          <TopBar skip-to="home-main" lively :class="{ 'sb-bar-waiting': !opening.landed.value }" />
          <!-- The page's sections are its main content; the footer, always last, stays outside as the page's
               contentinfo. -->
          <main id="home-main" tabindex="-1" class="sb-main">
            <BuilderSection
              v-for="section in page.filter((entry) => entry.name !== lastSection)"
              :key="section.name"
              :name="section.name"
              :label="section.label"
              :component="section.component"
              :mounted="mounted.has(section.name)"
              :slot-id="section.slotId"
            />
            <p v-if="page.length === 0" class="sb-empty">Every section is hidden. Show one from the list.</p>
          </main>
          <BuilderSection
            v-for="section in page.filter((entry) => entry.name === lastSection)"
            :key="section.name"
            :name="section.name"
            :label="section.label"
            :component="section.component"
            :mounted="mounted.has(section.name)"
            :slot-id="section.slotId"
          />
        </div>
      </div>
    </div>
    <UTooltip v-if="!listOpen" text="Show list">
      <UButton
        ref="listButton"
        class="sb-show"
        color="neutral"
        variant="outline"
        size="lg"
        icon="i-lucide-panel-left-open"
        aria-label="Show list"
        @click="openList"
      />
    </UTooltip>
  </div>
</template>

<style scoped>
.sb-root {
  container-type: inline-size;
  min-height: 100dvh;
  background: #fff;
}

.sb-frame {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
}

.sb-frame.sb-open {
  grid-template-columns: 296px minmax(0, 1fr);
}

.sb-side {
  position: sticky;
  top: 0;
  align-self: start;
  height: 100dvh;
}

.sb-page {
  min-width: 0;
}

/* Until the ring sets off, the first section holds at its entrance's first frame. */
.sb-holding .sb-main :deep(.sb-slot:first-child *),
.sb-holding .sb-main :deep(.sb-slot:first-child *::before) {
  animation-play-state: paused !important;
}

/* The flying logo becomes the bar's mark; the name and the account actions come in beside it. */
.sb-page :deep(.k2-wordmark-words),
.sb-page :deep(.k2-bar-end) {
  transition:
    opacity 0.4s ease-out,
    transform 0.5s cubic-bezier(0.23, 1, 0.32, 1);
}

.sb-bar-waiting :deep(.k2-wordmark-mark),
.sb-bar-waiting :deep(.k2-wordmark-words),
.sb-bar-waiting :deep(.k2-bar-end) {
  opacity: 0;
}

/* The bar's mark is a disc: it grows from behind the logo that has just landed. */
.sb-page :deep(.k2-wordmark-mark) {
  transition:
    opacity 0.12s ease-out,
    transform 0.4s cubic-bezier(0.23, 1, 0.32, 1);
}

.sb-bar-waiting :deep(.k2-wordmark-mark) {
  transform: scale(0.5);
}

.sb-bar-waiting :deep(.k2-wordmark-words) {
  transform: translateX(-10px);
}

.sb-main:focus {
  outline: none;
}

.sb-empty {
  padding: 120px 24px;
  color: var(--ui-text-muted);
  text-align: center;
}

.sb-show {
  position: fixed;
  bottom: 16px;
  left: 16px;
  z-index: 50;
  border-radius: 999px;
  background: var(--ui-bg);
  box-shadow: 0 6px 20px rgb(15 23 42 / 0.14);
}

/* On a narrow page the list lies over the page instead of taking its width. */
@container (max-width: 759px) {
  .sb-frame.sb-open {
    grid-template-columns: minmax(0, 1fr);
  }

  .sb-side,
  .sb-page {
    grid-area: 1 / 1;
  }

  /* Above the page's sticky top bar (z-index 30). */
  .sb-side {
    z-index: 35;
    width: min(320px, 88%);
    box-shadow: 0 12px 40px rgb(15 23 42 / 0.2);
  }
}
</style>
