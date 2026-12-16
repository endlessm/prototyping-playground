<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useIsPrototypeArtifact, usePrototypeNavigate } from '#studio/prototype'
import symbol from '~/assets/images/logo-endless.svg'
import { inCourse } from './lessons'
import { useOnboarding } from './useOnboarding'
import { avatarFor } from './avatars'

// Proposed: a cleaner sidebar, after SchoolAI's (Mobbin), with only the Endless symbol on top. One flat list:
// Workshop (home), Play, Learn, Make, Contribute (Joana, 15 Dec 2026). Earn sits inside Contribute, and Contribute's icon
// is a puzzle piece: it means adding a piece to a game, not charity. Learn and Contribute open to their pages;
// the row you're on is a quiet raised chip, with no colour per section. It collapses to an icon rail (the button
// beside the symbol); collapsed, the symbol itself expands it; collapsed, rows show their name on hover and Learn and Contribute open as a menu. Built on the app's
// USidebar and UNavigationMenu; rows navigate to this prototype's views.
const navigate = usePrototypeNavigate()
const { $auth } = useNuxtApp()
const { s } = useOnboarding()

const on = {
  Home: useIsPrototypeArtifact('Home'),
  Games: useIsPrototypeArtifact('Games'),
  Collection: useIsPrototypeArtifact('Collection'),
  Game: useIsPrototypeArtifact('Game'),
  Programs: useIsPrototypeArtifact('Programs'),
  Program: useIsPrototypeArtifact('Program'),
  Cohort: useIsPrototypeArtifact('Cohort'),
  Task: useIsPrototypeArtifact('Task'),
  Resources: useIsPrototypeArtifact('Resources'),
  Start: useIsPrototypeArtifact('Start'),
  Lessons: useIsPrototypeArtifact('Lessons'),
  Lesson: useIsPrototypeArtifact('Lesson'),
  Make: useIsPrototypeArtifact('Make'),
  Contribute: useIsPrototypeArtifact('Contribute'),
  Collaborate: useIsPrototypeArtifact('Collaborate'),
}
const LINK = 'gap-3 h-9 px-3 rounded-lg text-sm font-medium before:bg-transparent hover:before:bg-transparent'
const ACTIVE = 'bg-default text-highlighted ring-1 ring-default shadow-xs'
const IDLE = 'text-toned hover:bg-default/60 hover:text-highlighted'
const UI = { linkLeadingIcon: '!text-current size-[18px]', linkTrailingIcon: 'text-dimmed size-4', linkLabelExternalIcon: 'text-current size-3.5 shrink-0' }
const row = (label: string, icon: string, to: string, active: boolean): NavigationMenuItem => ({ label, icon, onSelect: () => navigate(to), ui: { link: `${LINK} ${active ? ACTIVE : IDLE}`, ...UI } })
const sub = (label: string, to: string, active: boolean): NavigationMenuItem => ({ label, onSelect: () => navigate(to), active, ui: { childLink: `${active ? 'text-highlighted font-semibold' : 'text-muted hover:text-highlighted'}` } })
const group = (label: string, icon: string, children: NavigationMenuItem[]): NavigationMenuItem => ({
  label,
  icon,
  defaultOpen: children.some((c) => c.active),
  children,
  ui: { link: `${LINK} ${IDLE}`, ...UI },
})

const items = computed<NavigationMenuItem[]>(() => [
  row('Workshop', 'i-lucide-house', 'Home', on.Home),
  row('Play', 'i-lucide-gamepad-2', 'Games', on.Games || on.Game || on.Collection),
  group('Learn', 'i-lucide-graduation-cap', [sub('Start here', 'Start', on.Start || (on.Lesson && inCourse(s.lessonId))), sub('Lessons', 'Lessons', on.Lessons || (on.Lesson && !inCourse(s.lessonId))), sub('Programs', 'Programs', on.Programs || on.Program || on.Cohort || on.Task), sub('Resources', 'Resources', on.Resources)]),
  row('Make', 'i-lucide-hammer', 'Make', on.Make),
  group('Contribute', 'i-lucide-puzzle', [
    sub('Collaborate', 'Collaborate', on.Collaborate),
    sub('Open tasks', 'Contribute', on.Contribute),
    { label: 'Earn', to: 'https://contributions.endlessstudios.com/', target: '_blank', ui: { childLink: 'text-muted hover:text-highlighted' } },
  ]),
])

// Open and collapsed are two things: on small screens the sidebar is a slideover (the app's shared mobile state); on
// wide screens it's expanded or collapsed to the icon rail, and that choice is kept across views for the session.
const mobileOpen = useState<boolean>('mobile-menu-open', () => false)
const KEY = 'onboarding-flows:sidebar-expanded'
const expanded = ref(true)
const wide = ref(true)
let mq: MediaQueryList | undefined
const onMq = () => (wide.value = !!mq?.matches)
onMounted(() => {
  mq = window.matchMedia('(min-width: 64rem)')
  onMq()
  mq.addEventListener('change', onMq)
  expanded.value = sessionStorage.getItem(KEY) !== '0'
})
onBeforeUnmount(() => mq?.removeEventListener('change', onMq))
watch(expanded, (v) => sessionStorage.setItem(KEY, v ? '1' : '0'))
const open = computed({
  get: () => (wide.value ? expanded.value : mobileOpen.value),
  set: (v: boolean) => (wide.value ? (expanded.value = v) : (mobileOpen.value = v)),
})
const navMenuUi = { root: 'gap-0', list: 'flex flex-col gap-0.5', link: 'no-underline', childLink: 'no-underline text-sm py-1.5', childList: 'ms-[1.4rem] border-s border-default ps-2', childLinkLabelExternalIcon: 'ms-1 inline-block size-3.5 align-[-2px] text-dimmed' }
</script>

<template>
  <USidebar
    v-model:open="open"
    collapsible="icon"
    mode="slideover"
    :menu="{ ui: { content: 'ring-transparent divide-transparent' } }"
    :ui="{
      root: '[--sidebar-width:224px] [--sidebar-width-icon:4.25rem]',
      inner: 'bg-muted divide-transparent border-e border-default',
      header: 'mt-3 min-h-14 px-3',
      body: 'gap-0 px-3 py-2',
      footer: 'flex-col items-stretch gap-1 px-3 pt-2 pb-5',
    }"
  >
    <template #header="{ state, close }">
      <div class="flex w-full items-center justify-between gap-2" :class="state === 'collapsed' ? 'flex-col' : ''">
      <UTooltip v-if="state === 'collapsed'" text="Expand the menu" :content="{ side: 'right' }">
        <button type="button" class="mx-auto flex items-center rounded-md p-2 transition-colors duration-150 hover:bg-default/60 focus-visible:outline-2 focus-visible:outline-primary motion-reduce:transition-none" aria-label="Expand the menu" aria-expanded="false" @click="expanded = true">
          <img :src="symbol" alt="" class="h-5 w-auto" />
        </button>
      </UTooltip>
      <button v-else type="button" class="ms-1 flex items-center rounded-md p-1.5 focus-visible:outline-2 focus-visible:outline-primary" aria-label="The Workshop, home" @click="navigate('Home')">
        <img :src="symbol" alt="" class="h-5 w-auto" />
      </button>
      <UButton class="lg:hidden" icon="i-lucide-x" color="neutral" variant="ghost" :aria-label="$t('close')" @click="close()" />
      <UTooltip v-if="state !== 'collapsed'" text="Collapse the menu" :content="{ side: 'right' }">
        <UButton class="hidden lg:inline-flex" color="neutral" variant="ghost" icon="i-lucide-panel-left-close" aria-label="Collapse the menu" aria-expanded="true" @click="expanded = false" />
      </UTooltip>
      </div>
    </template>

    <template #default="{ state }">
      <UNavigationMenu :items="items" orientation="vertical" variant="link" color="neutral" :collapsed="state === 'collapsed'" tooltip popover external-icon="i-lucide-arrow-up-right" :ui="navMenuUi" />
    </template>

    <template #footer="{ state }">
      <div class="hidden lg:contents">
        <template v-if="$auth.loggedIn && $auth.user">
          <div v-if="state !== 'collapsed'" class="flex items-center gap-3 px-3 py-1.5 text-sm text-toned">
            <span class="flex size-6 items-center justify-center rounded-full text-[11px] font-semibold ring-1 ring-accented">L{{ Math.floor(s.xp / 1000) }}</span>
            Level {{ Math.floor(s.xp / 1000) }}<span class="ms-auto text-xs text-muted tabular-nums">{{ s.xp }} XP</span>
          </div>
          <div class="flex items-center gap-3 px-3 py-1.5" :class="state === 'collapsed' ? 'justify-center px-0' : ''">
            <UAvatar :src="$auth.user.metadata?.image_url || s.avatar || avatarFor(s.name)" :alt="$t('profile')" size="xs" />
            <span v-if="state !== 'collapsed'" class="flex-1 truncate text-sm font-semibold text-highlighted">{{ $auth.user.username }}</span>
          </div>
        </template>
        <template v-else>
          <div v-if="state !== 'collapsed'" class="flex items-center justify-center gap-3">
            <UButton variant="ghost" color="neutral" :label="$t('login')" @click="$auth.startLogin()" />
            <UButton color="primary" class="font-bold" :label="$t('sign_up')" @click="$auth.startSignup()" />
          </div>
          <UTooltip v-else :text="$t('sign_up')" :content="{ side: 'right' }">
            <UButton color="primary" icon="i-lucide-user-plus" class="mx-auto" :aria-label="$t('sign_up')" @click="$auth.startSignup()" />
          </UTooltip>
        </template>

      </div>
    </template>
  </USidebar>
</template>
