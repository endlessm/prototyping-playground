<script setup lang="ts">
import { computed, ref } from 'vue'
import Changelog from './Changelog.vue'
import UpdatesButton from './UpdatesButton.vue'
import s from './wire.module.css'

// The Prototypes page in the desktop app: one section per author (you first, then the others by name),
// filtered by people chips beside the search. All shows everyone; each person's chip toggles, so
// choosing several shows several, and turning the last one off goes back to All. The chips work here.
// Prototypes and component versions (the Lab's "<Component> versions" prototypes) are separate tabs;
// the chips filter both. Titles come from the studio's real prototypes; Ana is the sample colleague.
// Nothing arrives by itself: the updates button (UpdatesButton) checks, lists what's new on hover
// and brings it in. Until then, items marked new stay out (`pulled: false`). The whole cycle works here.
const props = withDefaults(
  defineProps<{
    only?: string[]
    tab?: 'prototypes' | 'components'
    pulled?: boolean
    updates?: 'idle' | 'found' | 'current'
    /** Keeps the updates list open, as if the pointer rested on the button. */
    hover?: boolean
    changelog?: boolean
  }>(),
  { only: () => [], tab: 'prototypes', pulled: true, updates: 'idle', hover: false, changelog: false },
)

const authors = [
  {
    name: 'You',
    initials: 'BC',
    items: [
      ['Studio App Sharing', 'Today'],
      ['Studios Home Exploration', 'Dec 8'],
      ['Role Onboarding v2', 'Dec 2'],
      ['Educator Onboarding', 'Oct 29'],
    ],
  },
  {
    name: 'Ana',
    initials: 'AL',
    items: [
      ['Badges Exploration', 'Today', 'new'],
      ['Cohort Calendar', 'Yesterday', 'new'],
    ],
  },
  {
    name: 'Jo',
    initials: 'JF',
    items: [
      ['Program Discovery', 'Dec 9'],
      ['Learner First Run', 'Dec 4'],
      ['Profile Page', 'Nov 30'],
      ['Sending Work Back', 'Nov 27'],
    ],
  },
] as const

const componentAuthors = [
  {
    name: 'You',
    initials: 'BC',
    items: [
      ['Program tile', '3 versions'],
      ['Feed post card', '2 versions'],
      ['Game info card', '2 versions'],
      ['Dashboard / Onboarding card', '1 version'],
      ['Shared / Access code', '1 version'],
    ],
  },
  { name: 'Ana', initials: 'AL', items: [['Studio sidebar', '2 versions', 'new']] },
  { name: 'Jo', initials: 'JF', items: [] },
] as const

const chosen = ref<string[]>([...props.only])
const current = ref(props.tab)

const pulled = ref(props.pulled)
const changelogOpen = ref(props.changelog)

function visible(items: readonly (readonly string[])[]) {
  return items.filter((item) => pulled.value || item[2] !== 'new')
}

function toggle(name: string) {
  chosen.value = chosen.value.includes(name) ? chosen.value.filter((n) => n !== name) : [...chosen.value, name]
}

// People with nothing in the open tab keep their chip but get no empty section.
const shown = computed(() =>
  (current.value === 'prototypes' ? authors : componentAuthors)
    .map((a) => ({ ...a, items: visible(a.items) }))
    .filter((a) => a.items.length && (!chosen.value.length || chosen.value.includes(a.name))),
)
const count = (list: typeof authors | typeof componentAuthors) => list.reduce((n, a) => n + visible(a.items).length, 0)
</script>

<template>
  <div :class="s.page">
    <div :class="s.window">
      <div :class="s.titleBar">
        <span>Endless Prototyping Playground</span>
        <span :class="s.windowButtons">— ▢ ✕</span>
      </div>
      <div :class="s.studio" style="grid-template-columns: 52px minmax(0, 1fr)">
        <div :class="s.rail">
          <span :class="s.railDot" />
          <span :class="[s.railDot, s.railDotActive]" />
          <span :class="s.railDot" />
          <span :class="s.railDot" />
        </div>
        <div :class="s.gallery">
          <div :class="s.row">
            <span :class="s.popoverTitle">Prototypes</span>
            <span :class="s.actions">
              <button type="button" :class="[s.button, s.ghost]" @click="changelogOpen = !changelogOpen">Changelog</button>
              <UpdatesButton :state="updates" :pulled="pulled" :hover="hover" @pulled="pulled = true" />
              <span :class="[s.button, s.primary]">New prototype</span>
            </span>
          </div>
          <div :class="s.tabs" role="tablist">
            <button
              type="button"
              role="tab"
              :aria-selected="current === 'prototypes'"
              :class="[s.tab, current === 'prototypes' && s.tabOn]"
              @click="current = 'prototypes'"
            >
              Prototypes <span :class="s.muted">{{ count(authors) }}</span>
            </button>
            <button
              type="button"
              role="tab"
              :aria-selected="current === 'components'"
              :class="[s.tab, current === 'components' && s.tabOn]"
              @click="current = 'components'"
            >
              Component versions <span :class="s.muted">{{ count(componentAuthors) }}</span>
            </button>
          </div>
          <div :class="s.row" style="justify-content: flex-start">
            <span :class="s.input" style="width: 200px">Search prototypes</span>
            <span :class="s.peopleFilter">
              <button
                type="button"
                :class="[s.personChip, s.allChip, !chosen.length && s.personChipOn]"
                :aria-pressed="!chosen.length"
                @click="chosen = []"
              >
                All
              </button>
              <button
                v-for="author in authors"
                :key="author.name"
                type="button"
                :class="[s.personChip, chosen.includes(author.name) && s.personChipOn]"
                :aria-pressed="chosen.includes(author.name)"
                @click="toggle(author.name)"
              >
                <span :class="s.avatar">{{ author.initials }}</span> {{ author.name }}
              </button>
            </span>
            <span :class="s.button" style="margin-left: auto">Filters</span>
            <span :class="[s.button, s.ghost]">▦ ☰</span>
          </div>
          <span v-if="!shown.length" :class="s.muted">
            No {{ current === 'prototypes' ? 'prototypes' : 'component versions' }} by {{ chosen.join(' or ') }} yet.
          </span>
          <section v-for="author in shown" :key="author.name" :class="s.authorSection">
            <div :class="s.row" style="justify-content: flex-start">
              <span :class="s.avatar">{{ author.initials }}</span>
              <b>{{ author.name }}</b>
              <span :class="s.muted">{{ author.items.length }}</span>
            </div>
            <div :class="s.cardGrid">
              <div v-for="item in author.items" :key="item[0]" :class="s.protoCard">
                <div :class="s.protoThumb">
                  <span v-if="item[2]" :class="s.newTag">New</span>
                </div>
                <span>{{ item[0] }}</span>
                <span :class="[s.muted, s.small]">
                  {{ item[1] }}<template v-if="current === 'components'"> · Open in Lab</template>
                </span>
              </div>
            </div>
          </section>
        </div>
      </div>
      <Changelog v-if="changelogOpen" :pulled="pulled" @close="changelogOpen = false" />
    </div>
  </div>
</template>
