<script setup lang="ts">
import { computed, ref } from 'vue'
import { people } from '../_data/people'
import Avatar from './Avatar.vue'
import Changelog from './Changelog.vue'
import Icon from './Icon.vue'
import UpdatesButton from './UpdatesButton.vue'
import s from './hifi.module.css'

// The Prototypes page in the desktop app, as the studio's gallery looks today plus this flow's
// additions: one section per author (you first), people chips beside the search (All, or several
// people at once), Prototypes and Component versions as separate tabs, the updates button and the
// changelog. Items marked new stay out until Get updates (`pulled: false`). Everything here works.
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

type Author = 'You' | 'Ana' | 'Jo'
type Item = readonly [title: string, meta: string, mark?: 'new']

const authors: { name: Author; items: readonly Item[] }[] = [
  {
    name: 'You',
    items: [
      ['Studio App Sharing', 'Today'],
      ['Studios Home Exploration', 'Dec 8'],
      ['Role Onboarding v2', 'Dec 2'],
      ['Educator Onboarding', 'Oct 29'],
    ],
  },
  {
    name: 'Ana',
    items: [
      ['Badges Exploration', 'Today', 'new'],
      ['Cohort Calendar', 'Yesterday', 'new'],
    ],
  },
  {
    name: 'Jo',
    items: [
      ['Program Discovery', 'Dec 9'],
      ['Learner First Run', 'Dec 4'],
      ['Profile Page', 'Nov 30'],
      ['Sending Work Back', 'Nov 27'],
    ],
  },
]

const componentAuthors: { name: Author; items: readonly Item[] }[] = [
  {
    name: 'You',
    items: [
      ['Program tile', '3 versions'],
      ['Feed post card', '2 versions'],
      ['Game info card', '2 versions'],
      ['Dashboard / Onboarding card', '1 version'],
      ['Shared / Access code', '1 version'],
    ],
  },
  { name: 'Ana', items: [['Studio sidebar', '2 versions', 'new']] },
  { name: 'Jo', items: [] },
]

const tints = ['#ede9fe', '#fce7f3', '#dbeafe', '#dcfce7', '#fef3c7', '#e0f2fe', '#f3e8ff', '#ffe4e6']

const chosen = ref<string[]>([...props.only])
const current = ref(props.tab)
const pulled = ref(props.pulled)
const changelogOpen = ref(props.changelog)

function visible(items: readonly Item[]) {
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
const count = (list: typeof authors) => list.reduce((n, a) => n + visible(a.items).length, 0)
const tint = (title: string) => tints[[...title].reduce((n, c) => n + c.charCodeAt(0), 0) % tints.length]
</script>

<template>
  <div :class="s.page">
    <div :class="s.window">
      <div :class="s.titleBar">
        <span :class="s.appName">
          <span :class="s.appMark"><Icon name="prototypes" :size="11" :stroke="2.2" /></span>
          Endless Prototyping Playground
        </span>
        <span :class="s.windowButtons">
          <span><Icon name="minus" :size="14" :stroke="1.5" /></span>
          <span><Icon name="square" :size="12" :stroke="1.5" /></span>
          <span><Icon name="x" :size="14" :stroke="1.5" /></span>
        </span>
      </div>
      <div :class="s.studio" style="grid-template-columns: 48px minmax(0, 1fr)">
        <div :class="s.rail">
          <span :class="s.railButton"><Icon name="panel-left" :size="18" /></span>
          <span
            v-for="icon in ['search', 'prototypes', 'shapes', 'flask', 'book']"
            :key="icon"
            :class="[s.railButton, icon === 'prototypes' && s.railButtonActive]"
          >
            <Icon :name="icon" :size="18" />
          </span>
          <span :class="s.railSpacer" />
          <span :class="s.railButton"><Icon name="users" :size="18" /></span>
          <span :class="s.railButton"><Icon name="settings" :size="18" /></span>
        </div>
        <div :class="s.gallery">
          <div :class="s.row" style="align-items: flex-start">
            <span style="display: flex; flex-direction: column; gap: 2px">
              <span :class="s.pageTitle">Prototypes</span>
              <span :class="s.muted">Explore ideas, build interactive prototypes, and document your thinking.</span>
            </span>
            <span :class="s.actions">
              <button type="button" :class="[s.button, changelogOpen ? s.pressed : s.ghost]" @click="changelogOpen = !changelogOpen">
                <Icon name="history" /> Changelog
              </button>
              <UpdatesButton :state="updates" :pulled="pulled" :hover="hover" @pulled="pulled = true" />
              <span :class="[s.button, s.primary]"><Icon name="plus" /> New prototype</span>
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
              Prototypes <span :class="s.tabCount">{{ count(authors) }}</span>
            </button>
            <button
              type="button"
              role="tab"
              :aria-selected="current === 'components'"
              :class="[s.tab, current === 'components' && s.tabOn]"
              @click="current = 'components'"
            >
              Component versions <span :class="s.tabCount">{{ count(componentAuthors) }}</span>
            </button>
          </div>
          <div :class="s.rowStart">
            <span :class="s.input" style="width: 220px; color: var(--dimmed)"><Icon name="search" :size="15" /> Search</span>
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
                <Avatar :who="author.name" small /> {{ author.name }}
              </button>
            </span>
            <span style="flex: 1" />
            <span :class="[s.button, s.iconButton]" title="Filters"><Icon name="filter" /></span>
            <span :class="[s.button, s.iconButton, s.pressed]" title="Grid"><Icon name="grid" /></span>
            <span :class="[s.button, s.ghost, s.iconButton]" title="List"><Icon name="list" /></span>
          </div>
          <span v-if="!shown.length" :class="s.muted" style="padding: 24px 0">
            No {{ current === 'prototypes' ? 'prototypes' : 'component versions' }} by {{ chosen.join(' or ') }} yet.
          </span>
          <section v-for="author in shown" :key="author.name" :class="s.authorSection">
            <div :class="s.authorHead">
              <Avatar :who="author.name" />
              {{ author.name === 'You' ? 'You' : people[author.name].name }}
              <span :class="s.tabCount">{{ author.items.length }}</span>
            </div>
            <div :class="s.cardGrid">
              <div v-for="item in author.items" :key="item[0]" :class="s.protoCard">
                <div :class="s.protoThumb" :style="{ background: tint(item[0]) }">
                  <span v-if="item[2]" :class="[s.badge, s.badgeNew]">New</span>
                  <div :class="s.protoScreen">
                    <span :class="s.thumbLine" style="width: 45%; height: 6px; margin-top: 0; background: #d4d4d4" />
                    <span :class="s.thumbLine" style="width: 80%" />
                    <span :class="s.thumbBlock" />
                  </div>
                </div>
                <div :class="s.protoBody">
                  <span :class="s.protoTitle">{{ item[0] }}</span>
                  <span :class="[s.updateMeta]">
                    <template v-if="current === 'components'">
                      {{ item[1] }} · <span style="color: var(--strong); font-weight: 500">Open in Lab</span>
                      <Icon name="arrow-up-right" :size="12" />
                    </template>
                    <template v-else>
                      <Avatar :who="author.name" small /> {{ people[author.name].name }} · {{ item[1] }}
                    </template>
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
      <Changelog v-if="changelogOpen" :pulled="pulled" @close="changelogOpen = false" />
    </div>
  </div>
</template>
