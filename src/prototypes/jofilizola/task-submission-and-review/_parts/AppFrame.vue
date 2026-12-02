<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'
import { computed, ref } from 'vue'
import { usePrototypeArtifactHref } from '#studio/prototype'
import UserAvatar from '~/components/Generic/UserAvatar.vue'
import { ADMIN, FACILITATOR, LEARNER } from './data'

// An approximation of the app's StudioSidebar, which can't take a new group: the proposed sidebar from Program
// Discovery (Workshop, the proposed Teach group for educators, which now holds Reviews, then Play, Learn and Make),
// drawn with StudioSidebar's own classes and colours (Workshop and Teach orange, Play purple, Learn blue), its 224px
// width, and its slide-over menu below 1024px. The unread count beside the avatar is proposed too.
const props = withDefaults(defineProps<{ role: 'learner' | 'facilitator' | 'admin'; page?: string; unread?: number }>(), {
  page: '',
  unread: 0,
})
const href = usePrototypeArtifactHref()

// From the app's components/App/StudioSidebar.vue.
const COLORS = {
  orange: { hover: 'hover:bg-slate-50 hover:text-orange-500', active: 'bg-orange-50 text-orange-600' },
  purple: { hover: 'hover:bg-slate-50 hover:text-purple-500', active: 'bg-purple-50 text-purple-500' },
  blue: { hover: 'hover:bg-slate-50 hover:text-blue-500', active: 'bg-blue-50 text-blue-500' },
}
type Colors = (typeof COLORS)[keyof typeof COLORS]
const LINK_BASE = 'gap-4 h-9 py-0.5 px-4 rounded-lg text-sm font-semibold'
const NO_MARKER = 'before:bg-transparent hover:before:bg-transparent'
const CHILD_BASE = `py-1.5 px-2.5 rounded-lg text-sm font-normal items-center ${NO_MARKER}`
const ICON_UI = { linkLeadingIcon: '!text-current size-5', linkLabel: 'flex-1 flex items-center justify-between' }
const state = (colors: Colors, active: boolean) => (active ? colors.active : `text-slate-700 ${colors.hover}`)

const label = (text: string, icon: string): NavigationMenuItem => ({
  type: 'label',
  label: text,
  icon,
  ui: { label: `${LINK_BASE} cursor-default text-slate-700 hover:text-slate-700 hover:bg-transparent`, ...ICON_UI },
})
const child = (text: string, colors: Colors, active = false, to?: string, badge?: number): NavigationMenuItem => ({
  label: text,
  to,
  active,
  badge: badge ? { label: String(badge), color: 'primary', variant: 'soft' } : undefined,
  ui: { item: 'ps-[42px]', link: `${CHILD_BASE} ${state(colors, active)}` },
})

const educator = computed(() => props.role !== 'learner')
const items = computed<NavigationMenuItem[][]>(() => [
  [
    { label: 'Workshop', icon: 'i-lucide-home', ui: { link: `${LINK_BASE} ${state(COLORS.orange, false)}`, ...ICON_UI } },
    ...(educator.value
      ? [
          label('Teach', 'i-lucide-presentation'),
          child('Reviews', COLORS.orange, props.page === 'reviews', href('2 Facilitator/Review queue'), 5),
          child('Cohorts', COLORS.orange),
          child('Tasks', COLORS.orange, props.page === 'tasks', href('3 Program admin/Task settings')),
        ]
      : []),
    label('Play', 'i-lucide-gamepad-2'),
    child('Explore Games', COLORS.purple),
    child('My Projects', COLORS.purple),
    label('Learn', 'i-lucide-brain'),
    child('Programs', COLORS.blue, props.page === 'programs', props.role === 'learner' ? href('1 Learner/Task') : undefined),
    child('Resources', COLORS.blue),
    { label: 'Make', icon: 'i-lucide-hammer', ui: { link: `${LINK_BASE} ${state(COLORS.orange, false)}`, ...ICON_UI } },
  ],
])
const MENU_UI = { root: 'gap-0', list: 'flex flex-col gap-2', link: 'no-underline', childLink: 'no-underline' }

const person = computed(() => ({ learner: LEARNER, facilitator: FACILITATOR, admin: ADMIN })[props.role])
const menuOpen = ref(false)
</script>

<template>
  <div class="flex min-h-screen">
    <aside class="sticky top-0 hidden h-screen w-56 flex-none flex-col bg-default lg:flex">
      <div class="mt-4 flex h-16 items-center px-4">
        <img src="~/assets/images/logo-endless-navbar.svg" alt="Endless Studios" class="ms-3" />
      </div>
      <div class="flex-1 overflow-y-auto px-4">
        <UNavigationMenu :items="items" orientation="vertical" variant="link" color="neutral" :ui="MENU_UI" />
      </div>
      <div class="flex items-center gap-3 px-4 pt-2 pb-6">
        <UChip :show="unread > 0" color="primary" position="top-left">
          <UserAvatar :alt="person.name" size="md" />
        </UChip>
        <div class="min-w-0 flex-1">
          <p class="truncate text-sm font-semibold text-highlighted">{{ person.name }}</p>
          <p class="truncate text-xs text-muted">{{ person.detail }}</p>
        </div>
        <UBadge v-if="unread" color="primary" variant="soft" :label="`${unread} new`" />
      </div>
    </aside>

    <div class="flex min-w-0 flex-1 flex-col">
      <!-- Below 1024px the sidebar becomes a menu behind the top bar, as in the app. -->
      <header class="sticky top-0 z-10 flex h-16 items-center justify-between gap-2 bg-default px-4 lg:hidden">
        <img src="~/assets/images/logo-endless-navbar.svg" alt="Endless Studios" />
        <div class="flex items-center gap-2">
          <UBadge v-if="unread" color="primary" variant="soft" :label="`${unread} new`" />
          <UChip :show="unread > 0" color="primary" position="top-left">
            <UserAvatar :alt="person.name" size="sm" />
          </UChip>
          <UButton icon="i-lucide-menu" color="neutral" variant="ghost" aria-label="Open menu" @click="menuOpen = true" />
        </div>
      </header>
      <USlideover v-model:open="menuOpen" side="left" title="Menu" :ui="{ content: 'max-w-64' }">
        <template #body>
          <UNavigationMenu :items="items" orientation="vertical" variant="link" color="neutral" :ui="MENU_UI" />
        </template>
      </USlideover>

      <main class="min-w-0 flex-1"><slot /></main>
    </div>
  </div>
</template>
