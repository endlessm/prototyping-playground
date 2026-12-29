<script setup lang="ts">
import type { DropdownMenuItem, NavigationMenuItem } from '@nuxt/ui'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import symbol from '~/assets/images/logo-endless.svg'
import profilePic from '~/assets/images/profile-pic.svg'
import Notifications from '~/components/Notifications/index.vue'
import ClayIcon, { type ClayIconName } from './ClayIcon.vue'

// Joana's proposed sidebar from Onboarding Flows (_parts/Sidebar.vue), as a signed-in learner sees it: one flat list,
// Workshop (home), Play, Learn, Make, Contribute, with the Workshop row on. Its other rows lead nowhere here.
// The footer adds what her sidebar leaves out and the app's has: Notifications and the profile menu.
// `floating` draws it as a card, 24px from the edges of the screen, with a UCard's radius and shadow. Its widths count
// the 24px at its left; collapsed, the theme adds 34px to the 58px here, so the card is 68px wide.
// `clay` swaps the line icons of the main rows and Notifications for clay ones, drawn to read at 24px.
const { floating = false, clay = false } = defineProps<{ floating?: boolean; clay?: boolean }>()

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

// On the white card the rows go grey instead of white, and rounder to follow its corners.
const HOVER = floating ? 'hover:bg-elevated/60' : 'hover:bg-default/60'
const ROUND = floating ? 'rounded-xl' : 'rounded-lg'
// The clay icons are 24px, 6px wider than the line ones: the padding shrinks so they still fit the collapsed rail.
const PAD = clay ? 'px-2.5' : 'px-3'
const FOOTER_ROW = `w-full gap-3 ${ROUND} ${PAD} text-sm text-toned ${HOVER} hover:text-highlighted`

const LINK = `gap-3 ${clay ? 'h-10' : 'h-9'} ${PAD} ${ROUND} text-sm font-medium before:bg-transparent hover:before:bg-transparent`
const ACTIVE = floating
  ? 'bg-elevated text-highlighted'
  : 'bg-default text-highlighted ring-1 ring-default shadow-xs'
const IDLE = `text-toned ${HOVER} hover:text-highlighted`
const UI = {
  linkLeadingIcon: '!text-current size-[18px]',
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
  ui: { link: `${LINK} ${active ? ACTIVE : IDLE}`, ...UI },
})
const sub = (label: string): NavigationMenuItem => ({
  label,
  ui: { childLink: 'text-muted hover:text-highlighted' },
})
const group = (label: string, icon: string, children: NavigationMenuItem[]): NavigationMenuItem => ({
  label,
  icon,
  children,
  ui: { link: `${LINK} ${IDLE}`, ...UI },
})

const items = computed<NavigationMenuItem[]>(() => [
  row('Workshop', 'i-lucide-house', true),
  row('Play', 'i-lucide-gamepad-2'),
  group('Learn', 'i-lucide-graduation-cap', [
    sub('Start here'),
    sub('Lessons'),
    sub('Programs'),
    sub('Resources'),
  ]),
  row('Make', 'i-lucide-hammer'),
  group('Contribute', 'i-lucide-puzzle', [
    sub('Collaborate'),
    sub('Open tasks'),
    {
      label: 'Earn',
      to: 'https://contributions.endlessstudios.com/',
      target: '_blank',
      ui: { childLink: 'text-muted hover:text-highlighted' },
    },
  ]),
])

// On wide screens the sidebar is expanded or collapsed to the icon rail; on small ones it's a slideover.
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
onBeforeUnmount(() => mq?.removeEventListener('change', onMq))
const open = computed({
  get: () => (wide.value ? expanded.value : mobileOpen.value),
  set: (v: boolean) => (wide.value ? (expanded.value = v) : (mobileOpen.value = v)),
})
const navMenuUi = {
  root: 'gap-0',
  list: 'flex flex-col gap-0.5',
  link: 'no-underline',
  childLink: 'no-underline text-sm py-1.5',
  childList: 'ms-[1.4rem] border-s border-default ps-2',
  childLinkLabelExternalIcon: 'ms-1 inline-block size-3.5 align-[-2px] text-dimmed',
}
</script>

<template>
  <USidebar
    v-model:open="open"
    collapsible="icon"
    mode="slideover"
    :variant="floating ? 'floating' : 'sidebar'"
    :menu="{ ui: { content: 'ring-transparent divide-transparent' } }"
    :ui="{
      root: floating
        ? '[--sidebar-width:248px] [--sidebar-width-icon:58px]'
        : '[--sidebar-width:224px] [--sidebar-width-icon:4.25rem]',
      container: floating ? 'p-6 pe-0 border-e-0' : '',
      inner: floating
        ? 'bg-default divide-transparent rounded-surface shadow-(--ui-shadow-raised)'
        : 'bg-muted divide-transparent border-e border-default',
      header: 'mt-3 min-h-14 px-3',
      body: 'gap-0 px-3 py-2',
      footer: 'flex-col items-stretch gap-1 px-3 pt-2 pb-5',
    }"
  >
    <template #header="{ state, close }">
      <div
        class="flex w-full items-center justify-between gap-2"
        :class="state === 'collapsed' ? 'flex-col' : ''"
      >
        <UTooltip v-if="state === 'collapsed'" text="Expand the menu" :content="{ side: 'right' }">
          <button
            type="button"
            class="mx-auto flex items-center rounded-md p-2 transition-colors duration-150 hover:bg-default/60 focus-visible:outline-2 focus-visible:outline-primary motion-reduce:transition-none"
            aria-label="Expand the menu"
            aria-expanded="false"
            @click="expanded = true"
          >
            <img :src="symbol" alt="" class="h-5 w-auto" />
          </button>
        </UTooltip>
        <span v-else class="ms-1 flex items-center p-1.5">
          <img :src="symbol" alt="Endless Studios" class="h-5 w-auto" />
        </span>
        <UButton
          class="lg:hidden"
          icon="i-lucide-x"
          color="neutral"
          variant="ghost"
          aria-label="Close"
          @click="close()"
        />
        <UTooltip v-if="state !== 'collapsed'" text="Collapse the menu" :content="{ side: 'right' }">
          <UButton
            class="hidden lg:inline-flex"
            color="neutral"
            variant="ghost"
            icon="i-lucide-panel-left-close"
            aria-label="Collapse the menu"
            aria-expanded="true"
            @click="expanded = false"
          />
        </UTooltip>
      </div>
    </template>

    <template #default="{ state }">
      <UNavigationMenu
        :items="items"
        orientation="vertical"
        variant="link"
        color="neutral"
        :collapsed="state === 'collapsed'"
        tooltip
        popover
        external-icon="i-lucide-arrow-up-right"
        :ui="navMenuUi"
      >
        <template v-if="clay" #item-leading="{ item }">
          <ClayIcon v-if="item.label && CLAY[item.label]" :name="CLAY[item.label]!" />
        </template>
      </UNavigationMenu>
    </template>

    <template #footer="{ state }">
      <div v-if="$auth.user" class="hidden lg:contents">
        <UTooltip
          :text="$t('notifications')"
          :content="{ side: 'right' }"
          :disabled="state !== 'collapsed' || notificationsOpen"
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
                :class="[FOOTER_ROW, clay ? 'h-10' : 'h-9', 'font-medium', state === 'collapsed' && 'justify-center']"
              >
                <UChip :show="state === 'collapsed' && !!notificationsCount" color="primary">
                  <ClayIcon v-if="clay" name="bell" />
                  <UIcon v-else name="i-lucide-bell" class="size-[18px]" />
                </UChip>
                <template v-if="state !== 'collapsed'">
                  <span class="flex-1 truncate text-left">{{ $t('notifications') }}</span>
                  <UBadge
                    v-if="notificationsCount"
                    color="neutral"
                    variant="outline"
                    size="sm"
                    class="tabular-nums"
                    >{{ notificationsCount }}</UBadge
                  >
                </template>
              </UButton>
              <template #content>
                <Notifications @close="notificationsOpen = false" />
              </template>
            </UPopover>
          </div>
        </UTooltip>
        <div
          v-if="state !== 'collapsed'"
          class="flex items-center gap-3 py-1.5 text-sm text-toned"
          :class="PAD"
        >
          <span
            class="flex size-6 items-center justify-center rounded-full text-[11px] font-semibold ring-1 ring-accented"
            >L{{ level }}</span
          >
          Level {{ level }}
          <span class="ms-auto text-xs text-muted tabular-nums">{{ XP }} XP</span>
        </div>
        <UDropdownMenu
          :items="profileItems"
          :content="{ side: 'top', align: 'start', sideOffset: 8 }"
          :ui="{ content: 'z-20 w-(--reka-dropdown-menu-trigger-width) min-w-48', item: 'no-underline hover:no-underline' }"
        >
          <UButton
            color="neutral"
            variant="ghost"
            :aria-label="`${$t('profile')}, ${$auth.user.username}`"
            :class="[FOOTER_ROW, 'h-10', state === 'collapsed' && 'justify-center']"
          >
            <UAvatar :src="avatar" alt="" size="xs" />
            <template v-if="state !== 'collapsed'">
              <span class="flex-1 truncate text-left font-semibold text-highlighted">{{
                $auth.user.username
              }}</span>
              <UIcon name="i-lucide-chevrons-up-down" class="size-4 shrink-0 text-dimmed" />
            </template>
          </UButton>
        </UDropdownMenu>
      </div>
    </template>
  </USidebar>
</template>
