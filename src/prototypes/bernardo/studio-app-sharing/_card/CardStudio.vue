<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { threads } from '../_data/comments'
import CommentThread, { type Reply } from '../_hifi/CommentThread.vue'
import AlternatesPanel from './AlternatesPanel.vue'
import AskAlternates from './AskAlternates.vue'
import Chat from './Chat.vue'
import HomePage from './HomePage.vue'
import StateMap from './StateMap.vue'
import { canGrow, currentNode, firstRound, moreLike, partLabels, type AltNode, type Part, type ScreenState } from './model'

// The studio as a desktop app, laid out around the view: the view sits in a card with its own bar,
// the tools float along the top (Selector, State map, Alternates, Comments, Share), the views list
// on the left hides with one button, Claude talks on the right, and the studio's main menu folds
// into the hamburger. Alternates and Comments take the right column while they're open. The props
// only choose where a view starts; everything clicks from there.
const props = withDefaults(
  defineProps<{
    views?: boolean
    menu?: boolean
    stateMap?: boolean
    screen?: ScreenState
    tool?: 'selector' | 'alternates'
    /** Draws the picking outline on a part, for a still view of the tool. */
    hover?: Part
    ask?: Part
    askText?: string
    panel?: 'chat' | 'comments' | 'alternates'
    /** Rounds of alternates already made of the Access code. */
    rounds?: number
    preview?: string
    bubble?: number
  }>(),
  { views: true, screen: 'home', panel: 'chat', rounds: 0 },
)

const viewsOpen = ref(props.views)
const menuOpen = ref(props.menu)
const mapOpen = ref(props.stateMap)
const screenState = ref<ScreenState>(props.screen)
const pickMode = ref(props.tool)
const forcedHover = ref(props.hover)
const askingPart = ref(props.ask)
const rightPanel = ref(props.panel)
const version = ref<'v01' | 'v02' | 'v03'>('v03')
const phone = ref(false)
const chips = ref<string[]>([])

const columns = computed(() => {
  const wide = rightPanel.value === 'alternates'
  if (viewsOpen.value) return wide ? 'grid-cols-[200px_minmax(0,1fr)_472px]' : 'grid-cols-[200px_minmax(0,1fr)_360px]'
  return wide ? 'grid-cols-[minmax(0,1fr)_472px]' : 'grid-cols-[minmax(0,1fr)_360px]'
})

const files = [
  { name: 'Home', icon: 'i-lucide-app-window' },
  { name: 'Program details', icon: 'i-lucide-app-window' },
  { name: 'Join a cohort', icon: 'i-lucide-app-window' },
  { name: 'Flow', icon: 'i-lucide-pen-tool' },
  { name: 'Brief', icon: 'i-lucide-file-text' },
]
const menuItems = [
  [
    { label: 'Home', icon: 'i-lucide-house' },
    { label: 'Prototypes', icon: 'i-lucide-layers', type: 'checkbox' as const, checked: true },
    { label: 'Systems', icon: 'i-lucide-shapes' },
    { label: 'Lab', icon: 'i-lucide-flask-conical' },
    { label: 'Documentation', icon: 'i-lucide-book-open' },
  ],
  [{ label: 'Search', icon: 'i-lucide-search', kbds: ['meta', 'k'] }],
  [
    { label: 'Contributors', icon: 'i-lucide-users' },
    { label: 'Settings', icon: 'i-lucide-settings' },
  ],
]
const versionItems = computed(() => [
  [
    { label: 'v03 · In the running', icon: 'i-lucide-circle', onSelect: () => (version.value = 'v03') },
    { label: 'v02 · Picked', icon: 'i-lucide-circle-check', onSelect: () => (version.value = 'v02') },
    { label: 'v01 · Rejected', icon: 'i-lucide-circle-slash', onSelect: () => (version.value = 'v01') },
  ],
])
const stateNames: Record<ScreenState, string> = { home: 'Home', loading: 'Loading', error: 'Wrong code', joined: 'Joined' }

// Alternates: picking a part opens a box like a comment's; Make grows a round of three in the
// right column, and each one previews on the screen when clicked.
const nodes = ref<AltNode[]>(
  props.rounds ? [currentNode(), ...firstRound(), ...(props.rounds > 1 ? moreLike(firstRound()[0]!) : [])] : [],
)
const previewId = ref(props.preview ?? 'current')
const used = computed(() => nodes.value.find((n) => n.used))
const onScreen = computed(() => {
  const previewed = rightPanel.value === 'alternates' ? nodes.value.find((n) => n.id === previewId.value && !n.making) : undefined
  return previewed ?? used.value ?? currentNode()
})

const timers: number[] = []
function grow(made: AltNode[]) {
  nodes.value.push(...made.map((n) => ({ ...n, making: true })))
  timers.push(
    window.setTimeout(() => {
      for (const n of nodes.value) if (made.some((m) => m.id === n.id)) n.making = false
      previewId.value = made[0]!.id
    }, 1600),
  )
}

function make() {
  askingPart.value = undefined
  rightPanel.value = 'alternates'
  if (!nodes.value.length) {
    nodes.value = [currentNode()]
    grow(firstRound())
  } else if (canGrow(nodes.value, previewId.value)) {
    grow(moreLike(nodes.value.find((n) => n.id === previewId.value)!))
  }
}

function more(id: string) {
  if (canGrow(nodes.value, id)) grow(moreLike(nodes.value.find((n) => n.id === id)!))
}

const toast = useToast()
function use(id: string) {
  for (const n of nodes.value) n.used = n.id === id
  toast.add({
    title: `Made v04 of Home with ${nodes.value.find((n) => n.id === id)!.name}`,
    color: 'success',
    icon: 'i-lucide-circle-check',
  })
}

// The right column always shows its tabs, so Claude is one click away from Comments or Alternates.
const panelTabs = computed(() => [
  { label: 'Claude', value: 'chat', icon: 'i-lucide-sparkles' },
  { label: 'Comments', value: 'comments', icon: 'i-lucide-message-square', badge: { label: String(openThreads.length), color: 'neutral' as const, variant: 'soft' as const } },
  ...(nodes.value.length ? [{ label: 'Alternates', value: 'alternates', icon: 'i-lucide-layers' }] : []),
])

function toggleTool(tool: 'selector' | 'alternates') {
  pickMode.value = pickMode.value === tool ? undefined : tool
  forcedHover.value = undefined
  askingPart.value = undefined
}

function select(part: Part) {
  const tool = pickMode.value
  pickMode.value = undefined
  forcedHover.value = undefined
  if (tool === 'selector') {
    if (!chips.value.includes(partLabels[part])) chips.value.push(partLabels[part])
    rightPanel.value = 'chat'
  } else {
    askingPart.value = part
  }
}

function onKey(e: KeyboardEvent) {
  if (e.key !== 'Escape') return
  pickMode.value = undefined
  askingPart.value = undefined
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  timers.forEach(clearTimeout)
})

// Comments work as they do today: a pin opens its thread in a bubble, and the Comments panel lists
// them all, ticks several and sends them to Claude.
const openBubble = ref(props.bubble)
const openThread = ref(props.bubble ?? 2)
const openThreads = threads.filter((t) => !('resolved' in t))
const ticked = ref<number[]>([])
const allTicked = computed({
  get: () => ticked.value.length === openThreads.length,
  set: (on: boolean) => (ticked.value = on ? openThreads.map((t) => t.n) : []),
})
function tick(n: number) {
  ticked.value = ticked.value.includes(n) ? ticked.value.filter((x) => x !== n) : [...ticked.value, n]
}

const chat = ref<InstanceType<typeof Chat>>()
const replies = ref<Record<number, Reply[]>>({})
const busy = ref<number[]>([])
const fixes: Record<number, string> = {
  1: 'Shortened it to “Your cohort” in v04. It fits on one line at 360 px.',
  2: 'Join stays on one line now: less padding under 400 px. In v04.',
}

function sendToClaude(...ns: number[]) {
  ticked.value = []
  rightPanel.value = 'chat'
  busy.value = [...new Set([...busy.value, ...ns])]
  chat.value?.run(ns)
}

function answered(ns: number[]) {
  busy.value = busy.value.filter((n) => !ns.includes(n))
  for (const n of ns) replies.value[n] = [...(replies.value[n] ?? []), { from: 'claude', text: fixes[n] ?? 'Done in v04.' }]
}

function reply(n: number, text: string, toClaude: boolean) {
  replies.value[n] = [...(replies.value[n] ?? []), { from: 'you', text }]
  if (!toClaude || !replies.value[n].some((r) => r.from === 'claude')) return
  busy.value = [...busy.value, n]
  timers.push(
    window.setTimeout(() => {
      busy.value = busy.value.filter((x) => x !== n)
      replies.value[n] = [...replies.value[n]!, { from: 'claude', text: 'Done in v05, as you asked. v04 stays as it was.' }]
    }, 1400),
  )
}

function showInPanel(n: number) {
  openThread.value = n
  openBubble.value = undefined
  rightPanel.value = 'comments'
}
</script>

<template>
  <div class="flex h-screen flex-col overflow-hidden bg-muted text-default">
    <header class="flex h-12 shrink-0 items-center gap-1 ps-2.5">
      <UDropdownMenu v-model:open="menuOpen" :items="menuItems" :modal="false" :content="{ align: 'start', sideOffset: 6 }" :ui="{ content: 'w-56' }">
        <UButton icon="i-lucide-menu" color="neutral" :variant="menuOpen ? 'soft' : 'ghost'" aria-label="Main menu" />
      </UDropdownMenu>
      <UTooltip :text="viewsOpen ? 'Hide views' : 'Show views'">
        <UButton
          icon="i-lucide-panel-left"
          color="neutral"
          variant="ghost"
          :aria-label="viewsOpen ? 'Hide views' : 'Show views'"
          @click="viewsOpen = !viewsOpen"
        />
      </UTooltip>
      <span class="ms-1 truncate text-sm font-semibold text-highlighted">Program discovery</span>
      <span class="flex-1" />
      <div class="flex items-center gap-0.5">
        <UButton
          icon="i-lucide-mouse-pointer-2"
          label="Selector"
          color="neutral"
          :variant="pickMode === 'selector' ? 'soft' : 'ghost'"
          :aria-pressed="pickMode === 'selector'"
          @click="toggleTool('selector')"
        />
        <UPopover
          v-model:open="mapOpen"
          :content="{ align: 'center', sideOffset: 8, onOpenAutoFocus: (e: Event) => e.preventDefault() }"
        >
          <UButton icon="i-lucide-map" label="State map" color="neutral" :variant="mapOpen ? 'soft' : 'ghost'" :aria-pressed="mapOpen" />
          <template #content><StateMap v-model="screenState" /></template>
        </UPopover>
        <UButton
          icon="i-lucide-layers"
          label="Alternates"
          color="neutral"
          :variant="pickMode === 'alternates' || rightPanel === 'alternates' ? 'soft' : 'ghost'"
          :aria-pressed="pickMode === 'alternates'"
          @click="toggleTool('alternates')"
        />
        <UButton
          icon="i-lucide-message-square"
          label="Comments"
          color="neutral"
          :variant="rightPanel === 'comments' ? 'soft' : 'ghost'"
          :aria-pressed="rightPanel === 'comments'"
          @click="rightPanel = rightPanel === 'comments' ? 'chat' : 'comments'"
        />
        <USeparator orientation="vertical" class="mx-2 h-5" />
        <UButton icon="i-lucide-send" label="Share" color="neutral" />
      </div>
      <span class="ms-3 flex self-start text-toned" aria-hidden="true">
        <span class="grid h-9 w-11 place-items-center"><UIcon name="i-lucide-minus" class="size-3.5" /></span>
        <span class="grid h-9 w-11 place-items-center"><UIcon name="i-lucide-square" class="size-3" /></span>
        <span class="grid h-9 w-11 place-items-center"><UIcon name="i-lucide-x" class="size-3.5" /></span>
      </span>
    </header>

    <div class="grid min-h-0 flex-1 gap-3 px-3 pb-3" :class="columns">
      <nav v-if="viewsOpen" class="flex min-h-0 flex-col gap-0.5 overflow-auto pt-1" aria-label="Views">
        <span
          v-for="file in files"
          :key="file.name"
          class="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm"
          :class="file.name === 'Home' ? 'bg-default font-medium text-highlighted shadow-xs ring ring-default' : 'text-toned'"
        >
          <UIcon :name="file.icon" class="size-4 shrink-0 text-muted" />
          <span class="truncate">{{ file.name }}</span>
        </span>
      </nav>

      <section class="flex min-h-0 min-w-0 flex-col overflow-hidden rounded-xl bg-default shadow-lg ring ring-default" aria-label="View">
        <div class="flex h-11 shrink-0 items-center gap-0.5 border-b border-default px-2">
          <UButton icon="i-lucide-arrow-left" color="neutral" variant="ghost" size="sm" aria-label="Back" />
          <UButton icon="i-lucide-arrow-right" color="neutral" variant="ghost" size="sm" aria-label="Forward" disabled />
          <UButton icon="i-lucide-rotate-cw" color="neutral" variant="ghost" size="sm" aria-label="Reload" />
          <span class="ms-2 flex min-w-0 items-center gap-1 text-sm">
            <UIcon name="i-lucide-app-window" class="size-4 shrink-0 text-muted" />
            <span class="font-medium text-highlighted">Home</span>
            <UDropdownMenu :items="versionItems" :content="{ align: 'start' }">
              <UButton :label="version" trailing-icon="i-lucide-chevron-down" color="neutral" variant="ghost" size="xs" :aria-label="`Version ${version}`" />
            </UDropdownMenu>
            <UButton
              v-if="screenState !== 'home'"
              :label="stateNames[screenState]"
              trailing-icon="i-lucide-x"
              color="secondary"
              variant="soft"
              size="xs"
              :aria-label="`${stateNames[screenState]}, back to Home`"
              @click="screenState = 'home'"
            />
          </span>
          <span class="flex-1" />
          <UButton
            :icon="phone ? 'i-lucide-monitor' : 'i-lucide-smartphone'"
            color="neutral"
            variant="ghost"
            size="sm"
            :aria-label="phone ? 'Desktop size' : 'Phone size'"
            @click="phone = !phone"
          />
          <UButton icon="i-lucide-external-link" color="neutral" variant="ghost" size="sm" aria-label="Open in browser" />
        </div>
        <div class="relative min-h-0 flex-1 overflow-auto" :class="phone && 'bg-muted py-6'" @pointermove.once="forcedHover = undefined">
          <div :class="phone ? 'mx-auto min-h-[720px] w-[390px] overflow-hidden rounded-3xl bg-default shadow-md ring ring-default' : 'min-h-full'">
            <HomePage
              :version="version"
              :state="screenState"
              :base="onScreen.base"
              :tweaks="onScreen.tweaks"
              :pins="!pickMode && !askingPart && rightPanel !== 'alternates'"
              :open="openBubble"
              :busy="busy"
              :pick="!!pickMode"
              :pickable="pickMode === 'alternates' ? ['code'] : undefined"
              :hover="forcedHover"
              :selected="rightPanel === 'alternates' ? 'code' : undefined"
              :ask="askingPart"
              @pin="(n) => (openBubble = openBubble === n ? undefined : n)"
              @select="select"
            >
              <template #thread="{ thread }">
                <CommentThread
                  floating
                  :thread="thread"
                  :replies="replies[thread.n]"
                  :busy="busy.includes(thread.n)"
                  @claude="sendToClaude"
                  @reply="reply"
                  @panel="showInPanel"
                  @close="openBubble = undefined"
                />
              </template>
              <template #ask="{ part }">
                <AskAlternates :label="partLabels[part as Part]" :text="askText" @make="make" @cancel="askingPart = undefined" />
              </template>
            </HomePage>
          </div>
        </div>
      </section>

      <aside class="flex min-h-0 min-w-0 flex-col">
        <UTabs
          v-model="rightPanel"
          :items="panelTabs"
          :content="false"
          variant="link"
          size="sm"
          aria-label="Side panel"
          class="mb-2 shrink-0"
          :ui="{ list: 'border-b border-default' }"
        />
        <Chat
          v-show="rightPanel === 'chat'"
          ref="chat"
          class="min-h-0 flex-1"
          :chips="chips"
          @unchip="(label) => (chips = chips.filter((c) => c !== label))"
          @done="answered"
        />
        <section v-if="rightPanel === 'comments'" class="flex min-h-0 flex-1 flex-col" aria-label="Comments">
          <div class="relative flex min-h-0 flex-1 flex-col gap-3 overflow-auto pb-1">
            <div class="flex items-center justify-between">
              <UTabs
                :items="[
                  { label: 'Open', value: 'open' },
                  { label: 'Resolved', value: 'resolved' },
                ]"
                default-value="open"
                :content="false"
                size="xs"
              />
              <UButton icon="i-lucide-plus" label="On the whole view" color="neutral" variant="ghost" size="xs" />
            </div>
            <div class="flex items-center justify-between px-1">
              <span class="text-xs font-medium text-muted">Home · v03</span>
              <UCheckbox v-model="allTicked" label="Select all" size="sm" />
            </div>
            <div
              v-for="t in openThreads"
              :key="t.n"
              class="flex items-start gap-2 rounded-xl"
              :class="openThread === t.n && 'ring-2 ring-info/40'"
              @click="openThread = t.n"
            >
              <UCheckbox
                class="mt-3.5"
                :model-value="ticked.includes(t.n)"
                :aria-label="`Select comment ${t.n}`"
                @click.stop
                @update:model-value="tick(t.n)"
              />
              <CommentThread
                class="min-w-0 flex-1"
                :thread="t"
                :compact="openThread !== t.n"
                :replies="replies[t.n]"
                :busy="busy.includes(t.n)"
                @claude="sendToClaude"
                @reply="reply"
              />
            </div>
            <div
              v-if="ticked.length"
              class="sticky bottom-0 mt-auto flex items-center justify-between rounded-xl bg-default px-3 py-2 text-sm text-highlighted shadow-sm ring ring-default"
            >
              <span>{{ ticked.length }} selected</span>
              <span class="flex items-center gap-1">
                <UButton label="Clear" color="neutral" variant="ghost" size="sm" @click="ticked = []" />
                <UButton icon="i-lucide-sparkles" label="Send to Claude" size="sm" @click="sendToClaude(...ticked)" />
              </span>
            </div>
          </div>
        </section>
        <AlternatesPanel
          v-if="rightPanel === 'alternates'"
          class="min-h-0 flex-1"
          :nodes="nodes"
          :preview="previewId"
          :part="partLabels.code"
          @preview="(id) => (previewId = id)"
          @more="more"
          @use="use"
        />
      </aside>
    </div>
  </div>
</template>
