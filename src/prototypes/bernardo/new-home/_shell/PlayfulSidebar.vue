<script setup lang="ts">
import type { DropdownMenuItem, NavigationMenuItem } from '@nuxt/ui'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from 'vue'
import symbol from '~/assets/images/logo-endless.svg'
import profilePic from '~/assets/images/profile-pic.svg'
import Notifications from '~/components/Notifications/index.vue'
import ClayIcon, { type ClayIconName } from './ClayIcon.vue'
import { PEEK, PLAYFUL, SHELF, timing } from './motion'

// The floating clay sidebar (Sidebar.vue) with a playful movement: it opens and closes on a spring (motion.ts). On its
// own, or in Frame.vue, which tells it how the page beside it moves.
// One layout stays mounted and only its values change, so opening and closing can turn back halfway. The level's badge
// stays on the rail, so the footer's rows keep their height.
// `peek` leaves a tab showing from behind the closed card, beside the logo. The tab is then the button that opens it;
// the logo still answers a click. The groups' submenus slide out from behind the card as well, in the tab's style.
const { peek = false } = defineProps<{ peek?: boolean }>()

const { $auth } = useNuxtApp()
const { t } = useI18n()

// Sample progress: the 50 XP the system's sample notifications say Ana earned.
const XP = 50
const level = Math.floor(XP / 1000)
const avatar = computed(() => $auth.user?.metadata?.image_url || profilePic)

const { data: notificationsCount } = useNotificationsCount()
const notificationsOpen = ref(false)

// StudioSidebar's profile menu, item for item.
// It opens over the sidebar, which sits at z-10, so its content (like the notifications panel) needs z-20.
const profileItems = computed<DropdownMenuItem[][]>(() => [
  [
    {
      label: t('profile'),
      icon: 'i-lucide-user-round',
      to: `/profile/${$auth.user?.username}/`,
    },
    { label: t('settings'), icon: 'i-lucide-settings', to: '/profile/edit/' },
  ],
  [
    {
      label: t('support'),
      icon: 'i-lucide-message-circle-more',
      to: 'https://endlessstudios.notion.site/Endless-Studios-Platform-Support-b6f491acb5e4448aa312e5c13de82bd3?pvs=4',
      target: '_blank',
    },
    {
      label: t('about_us'),
      icon: 'i-lucide-info',
      to: 'https://about.endlessstudios.com',
      target: '_blank',
    },
  ],
  [{ label: t('logout'), icon: 'i-lucide-log-out', onSelect: () => $auth.startLogout() }],
])

const LINK =
  'gap-3 h-10 px-2.5 rounded-xl text-sm font-medium before:bg-transparent hover:before:bg-transparent'
const IDLE = 'text-toned hover:bg-elevated/60 hover:text-highlighted'
const FOOTER_ROW = `w-full h-10 justify-start gap-3 rounded-xl px-2.5 text-sm ${IDLE}`
// A guest's Log in and Sign up, their icons in line with the menu's, open and closed.
const GUEST_ROW =
  'w-full h-10 justify-start gap-3 overflow-hidden rounded-xl px-2.5 text-sm font-medium'
const UI = {
  linkTrailingIcon: 'text-dimmed size-4',
  linkLabelExternalIcon: 'text-current size-3.5 shrink-0',
}
const CLAY: Record<string, ClayIconName> = {
  Workshop: 'house',
  Play: 'gamepad',
  Learn: 'cap',
  Make: 'hammer',
  Contribute: 'puzzle',
}
const row = (label: string, icon: string, active = false): NavigationMenuItem => ({
  label,
  icon,
  ui: { link: `${LINK} ${active ? 'bg-elevated text-highlighted' : IDLE}`, ...UI },
})
const sub = (label: string): NavigationMenuItem => ({
  label,
  ui: { childLink: 'text-muted hover:text-highlighted' },
})
const group = (
  value: string,
  label: string,
  icon: string,
  children: NavigationMenuItem[],
): NavigationMenuItem => ({ value, label, icon, children, ui: { link: `${LINK} ${IDLE}`, ...UI } })

const items: NavigationMenuItem[] = [
  row('Workshop', 'i-lucide-house', true),
  row('Play', 'i-lucide-gamepad-2'),
  group('learn', 'Learn', 'i-lucide-graduation-cap', [
    sub('Start here'),
    sub('Lessons'),
    sub('Programs'),
    sub('Resources'),
  ]),
  row('Make', 'i-lucide-hammer'),
  group('contribute', 'Contribute', 'i-lucide-puzzle', [
    sub('Collaborate'),
    sub('Open tasks'),
    {
      label: 'Earn',
      to: 'https://contributions.endlessstudios.com/',
      target: '_blank',
      ui: { childLink: 'text-muted hover:text-highlighted' },
    },
  ]),
]
const MENU = {
  root: 'gap-0',
  list: 'flex flex-col gap-0.5',
  link: 'no-underline',
  childLink: 'no-underline text-sm py-1.5',
  childList: 'ms-[1.4rem] border-s border-default ps-2',
  childLinkLabelExternalIcon: 'ms-1 inline-block size-3.5 align-[-2px] text-dimmed',
}

const { open: OPEN, close: CLOSE, labels: LABELS, press: PRESS } = PLAYFUL
const way = timing(OPEN.card)
const back = timing(CLOSE.card)
const out = timing(PEEK)
const shelf = timing(SHELF)
const vars = {
  '--pls-open': `${way.ms}ms ${way.easing}`,
  '--pls-close': `${back.ms}ms ${back.easing}`,
  '--pls-peek': `${out.ms}ms ${out.easing}`,
  '--pls-shelf': `${shelf.ms}ms ${shelf.easing}`,
  '--pls-in': `${OPEN.labelFade}ms`,
  '--pls-in-delay': `${OPEN.labelDelay}ms`,
  '--pls-stagger': `${OPEN.stagger}ms`,
  '--pls-leave': `${CLOSE.labelFade}ms`,
  '--pls-shift': `${LABELS.slide}px`,
  '--pls-blur': `${LABELS.blur}px`,
  '--pls-press': String(PRESS.scale),
}
// The profile row's share of the stagger, the last one; the others are in the template and the styles.
const LAST_ROW = 4.5

// On wide screens the sidebar is expanded or collapsed to the icon rail; on small ones it's a slideover, always whole.
const mobileOpen = useState<boolean>('mobile-menu-open', () => false)
const expanded = ref(true)
const wide = ref(true)
let mq: MediaQueryList | undefined
const onMq = () => (wide.value = !!mq?.matches)
onMounted(() => {
  mq = window.matchMedia('(min-width: 64rem)')
  onMq()
  mq.addEventListener('change', onMq)
})
const open = computed({
  get: () => (wide.value ? expanded.value : mobileOpen.value),
  set: (v: boolean) => (wide.value ? (expanded.value = v) : (mobileOpen.value = v)),
})
const rail = computed(() => wide.value && !expanded.value)

// The menu's own collapsed mode (tooltips, groups as popovers) rebuilds its rows, so it only switches once the card
// has closed, and switches back before it opens.
const menuCollapsed = ref(false)
const opening = ref(false)
const openGroups = ref<string[]>([])

// A submenu starts 28px under the closed card, as the tab does, and its title lines up with the group's icon. It opens
// inside this component, so the styles below reach it.
const submenus = useTemplateRef<HTMLElement>('submenus')
const shelved = computed(() => peek && wide.value && menuCollapsed.value)
const popover = computed(() =>
  shelved.value
    ? {
        portal: submenus.value ?? true,
        content: { sideOffset: -16, alignOffset: 0 },
        // Long enough for the pointer to cut across the next icon on its way to the last items.
        closeDelay: 200,
      }
    : true,
)
const menuUi = computed(() =>
  shelved.value
    ? {
        ...MENU,
        content: 'pls-submenu z-9 min-w-44 rounded-s-none rounded-e-xl p-1.5 ps-[34px]',
        childList: '',
        childLabel: 'flex h-7 items-center px-2.5 text-sm font-medium text-highlighted',
        childLink: 'no-underline rounded-lg px-2.5 py-1.5 text-sm hover:bg-elevated/60',
      }
    : MENU,
)
let remembered: string[] = []
let timer: ReturnType<typeof setTimeout> | undefined
let reopen: ReturnType<typeof setTimeout> | undefined

const root = useTemplateRef<HTMLElement>('root')
const expandButton = useTemplateRef<HTMLButtonElement>('expandButton')
const peekButton = useTemplateRef<HTMLButtonElement>('peekButton')
const collapseButton = useTemplateRef<{ $el: HTMLElement }>('collapseButton')

// The header's tooltips answer only the mouse resting on their button. Left to themselves they also open on focus, which
// moves here after every click and comes back with the window, and then they stay. The tooltip keeps its own delay and
// only asks: a second timer here would open it first and make its entrance play over an open tooltip.
type Hint = 'tab' | 'logo' | 'collapse'
const hint = ref<Hint>()
let over: Hint | undefined

function dropHint() {
  over = undefined
  hint.value = undefined
}

const hover = (name: Hint) => ({
  onPointerenter: (event: PointerEvent) => {
    if (event.pointerType === 'mouse') over = name
  },
  onPointerleave: dropHint,
  onPointerdown: dropHint,
})

const tip = (name: Hint) => ({
  content: { side: 'right' as const },
  delayDuration: 400,
  open: hint.value === name,
  'onUpdate:open': (asked: boolean) => {
    if (asked && over === name) hint.value = name
    else if (hint.value === name) hint.value = undefined
  },
})

watch(expanded, async (isOpen) => {
  dropHint()
  clearTimeout(timer)
  clearTimeout(reopen)
  const hadFocus = root.value?.contains(document.activeElement)
  if (isOpen) {
    menuCollapsed.value = false
    opening.value = true
  } else {
    if (openGroups.value.length) remembered = openGroups.value
    openGroups.value = []
    opening.value = false
  }
  await nextTick()
  // The button that was pressed is leaving: its counterpart takes the focus.
  const expand = peek ? peekButton.value : expandButton.value
  if (hadFocus) (isOpen ? collapseButton.value?.$el : expand)?.focus()
  // Reduced motion has no travel to wait for, only a 150ms fade.
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (isOpen) {
    // Groups that were open come back a moment later, so they slide open instead of appearing.
    reopen = setTimeout(() => {
      openGroups.value = remembered
      remembered = []
    }, 40)
    const labels = OPEN.labelDelay + OPEN.stagger * LAST_ROW + OPEN.labelFade
    timer = setTimeout(() => (opening.value = false), still ? 160 : Math.max(way.ms, labels))
  } else {
    timer = setTimeout(
      () => (menuCollapsed.value = true),
      still ? 160 : Math.max(back.ms, CLOSE.labelFade),
    )
  }
})

function onGroups(value: unknown) {
  if (!menuCollapsed.value && Array.isArray(value)) openGroups.value = value
}

onBeforeUnmount(() => {
  mq?.removeEventListener('change', onMq)
  clearTimeout(timer)
  clearTimeout(reopen)
})
</script>

<template>
  <div ref="root" class="pls" :style="vars" :data-open="!rail" :data-opening="opening">
    <UTooltip v-if="peek" text="Expand the menu" v-bind="tip('tab')">
      <button
        ref="peekButton"
        v-bind="hover('tab')"
        type="button"
        class="pls-tab fixed z-9 hidden h-9 cursor-pointer items-center justify-end rounded-e-xl bg-default pe-2 text-muted hover:text-highlighted focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary lg:flex"
        aria-label="Expand the menu"
        aria-expanded="false"
        :inert="!rail"
        @click="expanded = true"
      >
        <UIcon name="i-lucide-panel-left-close" class="size-4.5" />
      </button>
    </UTooltip>
    <USidebar
      v-model:open="open"
      collapsible="icon"
      mode="slideover"
      variant="floating"
      :menu="{ ui: { content: 'ring-transparent divide-transparent' } }"
      :ui="{
        root: '[--sidebar-width:248px] [--sidebar-width-icon:58px]',
        container: 'p-6 pe-0 border-e-0',
        inner: 'bg-default divide-transparent rounded-surface shadow-(--ui-shadow-raised)',
        header: 'mt-3 min-h-14 px-3',
        body: 'gap-0 px-3 py-2',
        footer: 'flex-col items-stretch gap-1 px-3 pt-2 pb-5',
      }"
    >
      <template #header="{ close }">
        <div class="relative h-9 w-full">
          <UTooltip text="Expand the menu" v-bind="tip('logo')">
            <button
              ref="expandButton"
              v-bind="peek ? {} : hover('logo')"
              type="button"
              class="pls-expand absolute start-0 top-0 hidden h-9 w-11 cursor-pointer rounded-md hover:bg-elevated/60 focus-visible:outline-2 focus-visible:outline-primary lg:block"
              aria-label="Expand the menu"
              aria-expanded="false"
              :aria-hidden="peek || undefined"
              :tabindex="peek ? -1 : undefined"
              :inert="!rail"
              @click="expanded = true"
            />
          </UTooltip>
          <img
            :src="symbol"
            alt="Endless Studios"
            class="pls-logo pointer-events-none absolute start-2.5 top-2 h-5 w-auto max-w-none"
          />
          <UButton
            class="absolute end-0 top-0 lg:hidden"
            icon="i-lucide-x"
            color="neutral"
            variant="ghost"
            aria-label="Close"
            @click="close()"
          />
          <UTooltip text="Collapse the menu" v-bind="tip('collapse')">
            <UButton
              ref="collapseButton"
              v-bind="hover('collapse')"
              class="pls-collapse absolute end-0 top-0 hidden lg:inline-flex"
              color="neutral"
              variant="ghost"
              icon="i-lucide-panel-left-close"
              aria-label="Collapse the menu"
              aria-expanded="true"
              :inert="rail"
              @click="expanded = false"
            />
          </UTooltip>
        </div>
      </template>

      <UNavigationMenu
        :model-value="openGroups"
        :items="items"
        orientation="vertical"
        variant="link"
        color="neutral"
        :collapsed="menuCollapsed && wide"
        tooltip
        :popover="popover"
        external-icon="i-lucide-arrow-up-right"
        :ui="menuUi"
        @update:model-value="onGroups"
      >
        <template #item-leading="{ item }">
          <ClayIcon v-if="item.label && CLAY[item.label]" :name="CLAY[item.label]!" />
        </template>
      </UNavigationMenu>

      <template #footer>
        <div v-if="$auth.user" class="hidden lg:contents">
          <UTooltip
            :text="$t('notifications')"
            :content="{ side: 'right' }"
            :disabled="!rail || notificationsOpen"
          >
            <div>
              <UPopover
                v-model:open="notificationsOpen"
                :content="{ side: 'right', align: 'end', sideOffset: 8, collisionPadding: 16 }"
                :ui="{
                  content:
                    'z-20 sm:w-auto sm:min-w-110 w-full p-0 max-h-[calc(100dvh-2rem)] overflow-y-auto',
                }"
              >
                <UButton
                  color="neutral"
                  variant="ghost"
                  :aria-label="
                    notificationsCount
                      ? `${$t('notifications')}, ${notificationsCount}`
                      : $t('notifications')
                  "
                  :class="[FOOTER_ROW, 'font-medium']"
                >
                  <UChip :show="rail && !!notificationsCount" color="primary">
                    <ClayIcon name="bell" />
                  </UChip>
                  <span class="pls-label flex-1 truncate text-left" style="--pls-row: 3.75">{{
                    $t('notifications')
                  }}</span>
                  <UBadge
                    v-if="notificationsCount"
                    color="neutral"
                    variant="outline"
                    size="sm"
                    class="pls-label shrink-0 tabular-nums"
                    style="--pls-row: 3.75"
                    >{{ notificationsCount }}</UBadge
                  >
                </UButton>
                <template #content>
                  <Notifications @close="notificationsOpen = false" />
                </template>
              </UPopover>
            </div>
          </UTooltip>
          <UTooltip :text="`Level ${level}, ${XP} XP`" :content="{ side: 'right' }" :disabled="!rail">
            <div class="flex h-9 items-center gap-3 overflow-hidden px-2.5 text-sm text-toned">
              <span
                class="flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ring-1 ring-accented ring-inset"
                >L{{ level }}</span
              >
              <span class="pls-label flex-1 truncate" style="--pls-row: 4.125">Level {{ level }}</span>
              <span
                class="pls-label shrink-0 text-xs text-muted tabular-nums"
                style="--pls-row: 4.125"
                >{{ XP }} XP</span
              >
            </div>
          </UTooltip>
          <UDropdownMenu
            :items="profileItems"
            :content="{ side: 'top', align: 'start', sideOffset: 8 }"
            :ui="{
              content: 'z-20 w-(--reka-dropdown-menu-trigger-width) min-w-48',
              item: 'no-underline hover:no-underline',
            }"
          >
            <UButton
              color="neutral"
              variant="ghost"
              :aria-label="`${$t('profile')}, ${$auth.user.username}`"
              :class="FOOTER_ROW"
            >
              <UAvatar :src="avatar" alt="" size="xs" class="shrink-0" />
              <span
                class="pls-label flex-1 truncate text-left font-semibold text-highlighted"
                style="--pls-row: 4.5"
                >{{ $auth.user.username }}</span
              >
              <UIcon
                name="i-lucide-chevrons-up-down"
                class="pls-label size-4 shrink-0 text-dimmed"
                style="--pls-row: 4.5"
              />
            </UButton>
          </UDropdownMenu>
        </div>
        <div v-else class="hidden lg:contents">
          <UTooltip :text="$t('login')" :content="{ side: 'right' }" :disabled="!rail">
            <UButton
              :class="[GUEST_ROW, IDLE]"
              color="neutral"
              variant="ghost"
              :aria-label="$t('login')"
              @click="$auth.startLogin()"
            >
              <span class="grid size-6 shrink-0 place-items-center"><UIcon name="i-lucide-log-in" class="size-4.5" /></span>
              <span class="pls-label truncate" style="--pls-row: 3.75">{{ $t('login') }}</span>
            </UButton>
          </UTooltip>
          <UTooltip :text="$t('sign_up')" :content="{ side: 'right' }" :disabled="!rail">
            <UButton
              :class="GUEST_ROW"
              :aria-label="$t('sign_up')"
              @click="$auth.startSignup()"
            >
              <span class="grid size-6 shrink-0 place-items-center"><UIcon name="i-lucide-user-round-plus" class="size-4.5" /></span>
              <span class="pls-label truncate" style="--pls-row: 4.5">{{ $t('sign_up') }}</span>
            </UButton>
          </UTooltip>
        </div>
      </template>
    </USidebar>
    <div v-if="peek" ref="submenus" class="contents" />
  </div>
</template>

<style scoped>
.pls {
  display: contents;
  --pls-out: cubic-bezier(0.23, 1, 0.32, 1);
}

/* The spacer moves the page beside the card: with the page's own curve, which has no bounce. */
.pls :deep([data-slot='gap']) {
  transition: width var(--room-move, 0.36s cubic-bezier(0.32, 0.72, 0, 1));
}

.pls :deep([data-slot='container']) {
  transition: width var(--pls-open);
}

/* The theme's own spacer is 2px short of the closed card. */
.pls[data-open='false'] :deep([data-slot='gap']) {
  width: var(--sidebar-room, 92px);
}

.pls[data-open='false'] :deep([data-slot='container']) {
  transition: width var(--pls-close);
}

/* What comes out from behind the closed card: a shade where the card covers it, a hairline and a very short shadow. */
.pls-tab,
.pls :deep(.pls-submenu) {
  background-image: linear-gradient(
    to right,
    color-mix(in oklab, var(--ui-border) 55%, transparent) 28px,
    transparent 36px
  );
  background-repeat: no-repeat;
  background-size: 40px 100%;
  /* The cards' shadow falls 24px, too heavy under a piece this small. */
  box-shadow:
    0 0 0 1px color-mix(in oklab, var(--ui-border) 80%, transparent),
    0 1px 2px rgb(0 0 0 / 0.04);
}

/* The tab waits behind the card, whose z-index is 10. Closing uncovers its place first, then it springs out; opening
   puts it back before the card arrives. Its long end stays under the card, so a bounce never shows a gap. */
.pls-tab {
  top: 46px;
  left: 64px;
  width: 58px;
  transform: translateX(-36px);
  transition:
    transform 140ms var(--pls-out),
    color 150ms;
}

.pls[data-open='false'] .pls-tab {
  transform: none;
  transition:
    transform var(--pls-peek) 170ms,
    color 150ms;
}

/* It leans out under the pointer, and when the pointer is on the logo beside it. */
@media (hover: hover) and (pointer: fine) {
  .pls[data-open='false'] .pls-tab:hover,
  .pls[data-open='false']:has(:deep(.pls-expand:hover)) .pls-tab {
    transform: translateX(4px);
    transition:
      transform 180ms var(--pls-out),
      color 150ms;
  }
}

.pls[data-open='false'] .pls-tab:active {
  transform: translateX(-3px);
}

/* A submenu slides out by its own width. The clip moves the other way by the same amount, so its left edge holds still
   under the card and nothing shows on the card's other side. The shade holds still too. */
.pls :deep(.pls-submenu[data-state='open']) {
  animation: submenu-out var(--pls-shelf) both;
}

.pls :deep(.pls-submenu[data-state='closed']) {
  animation: submenu-back 140ms ease-in both;
}

@keyframes submenu-out {
  from {
    background-position: 100% 0;
    clip-path: inset(-8px -8px -8px 100%);
    transform: translateX(-100%);
  }

  to {
    background-position: 0% 0;
    clip-path: inset(-8px -8px -8px 0%);
    transform: translateX(0%);
  }
}

@keyframes submenu-back {
  from {
    background-position: 0% 0;
    clip-path: inset(-8px -8px -8px 0%);
    transform: translateX(0%);
  }

  to {
    background-position: 100% 0;
    clip-path: inset(-8px -8px -8px 100%);
    transform: translateX(-100%);
  }
}

@keyframes submenu-fade {
  from {
    opacity: 0;
  }
}

/* Rows answer the pointer at once: a fade on each one trails behind a cursor crossing the list. */
.pls :deep([data-slot='link']),
.pls :deep([data-slot='link'])::before {
  transition: none;
}

/* Labels, arrows and open groups leave before the card's edge reaches them, and come back behind it. */
.pls :deep(:is([data-slot='linkLabel'], [data-slot='childLinkLabel'], .pls-label)) {
  text-overflow: clip;
}

.pls :deep(:is([data-slot='linkLabel'], [data-slot='linkTrailing'], [data-slot='content']:not(.pls-submenu), .pls-label)) {
  --pls-wait: calc(var(--pls-in-delay) + var(--pls-stagger) * var(--pls-row, 0));
  transition:
    opacity var(--pls-in) var(--pls-out) var(--pls-wait),
    transform var(--pls-open) var(--pls-wait),
    filter var(--pls-in) var(--pls-out) var(--pls-wait);
}

.pls[data-open='false']
  :deep(:is([data-slot='linkLabel'], [data-slot='linkTrailing'], [data-slot='content']:not(.pls-submenu), .pls-label)) {
  opacity: 0;
  transition:
    opacity var(--pls-leave) var(--pls-out),
    transform var(--pls-leave) var(--pls-out),
    filter var(--pls-leave) var(--pls-out);
}

.pls[data-open='false'] :deep(:is([data-slot='linkLabel'], [data-slot='linkTrailing'], .pls-label)) {
  filter: blur(var(--pls-blur));
  transform: translateX(calc(-1 * var(--pls-shift)));
}

/* The menu's rows are rebuilt when the card opens, so their labels start from where the closed ones left. */
@starting-style {
  .pls[data-opening='true'] :deep(:is([data-slot='linkLabel'], [data-slot='linkTrailing'])) {
    filter: blur(var(--pls-blur));
    opacity: 0;
    transform: translateX(calc(-1 * var(--pls-shift)));
  }

  .pls[data-opening='true'] :deep([data-slot='content']:not(.pls-submenu)) {
    opacity: 0;
  }
}

/* Labels arrive from the top down, each a little sooner after the one before. */
.pls :deep([data-slot='item']:nth-child(2)) {
  --pls-row: 1;
}

.pls :deep([data-slot='item']:nth-child(3)) {
  --pls-row: 1.875;
}

.pls :deep([data-slot='item']:nth-child(4)) {
  --pls-row: 2.625;
}

.pls :deep([data-slot='item']:nth-child(5)) {
  --pls-row: 3.25;
}

/* One logo that travels between its two places, over the button that opens the rail. */
.pls :deep(.pls-logo) {
  transition:
    transform var(--pls-open),
    scale 140ms var(--pls-out);
}

.pls[data-open='false'] :deep(.pls-logo) {
  transform: translateX(-13px) scale(0.56);
  transition:
    transform var(--pls-close),
    scale 140ms var(--pls-out);
}

.pls :deep(.pls-collapse) {
  transition:
    opacity var(--pls-in) var(--pls-out) calc(var(--pls-in-delay) + var(--pls-in) / 2),
    transform 140ms var(--pls-out),
    color 150ms,
    background-color 150ms;
}

.pls[data-open='false'] :deep(.pls-collapse) {
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--pls-leave) var(--pls-out);
}

/* Pressing answers under the finger. */
.pls :deep(.pls-collapse:active) {
  transform: scale(var(--pls-press));
}

.pls :deep(.pls-expand:active + .pls-logo) {
  scale: var(--pls-press);
}

/* Reduced motion keeps the fades and drops everything that travels. */
@media (prefers-reduced-motion: reduce) {
  .pls :deep(.pls-submenu[data-state='open']) {
    animation: submenu-fade 150ms ease;
  }

  .pls :deep(.pls-submenu[data-state='closed']) {
    animation: none;
  }

  .pls-tab,
  .pls :deep(:is([data-slot='gap'], [data-slot='container'], .pls-logo)) {
    transition: none !important;
  }

  .pls
    :deep(
      :is(
        [data-slot='linkLabel'],
        [data-slot='linkTrailing'],
        [data-slot='content']:not(.pls-submenu),
        .pls-label,
        .pls-collapse
      )
    ) {
    filter: none !important;
    transform: none !important;
    transition: opacity 150ms ease !important;
  }
}
</style>
