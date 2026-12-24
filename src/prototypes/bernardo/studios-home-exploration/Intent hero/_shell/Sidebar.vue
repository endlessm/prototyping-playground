<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import symbol from '~/assets/images/logo-endless.svg'

// Joana's proposed sidebar from Onboarding Flows (_parts/Sidebar.vue), as a guest sees it on the home: one flat list,
// Workshop, Play, Learn, Make, Contribute, with the Workshop row on. It opens collapsed to its icon rail, as the
// 17 Dec check-in asked for the guest view; the symbol expands it. Rows lead nowhere in this prototype.
const LINK =
  'gap-3 h-9 px-3 rounded-lg text-sm font-medium before:bg-transparent hover:before:bg-transparent'
const ACTIVE = 'bg-default text-highlighted ring-1 ring-default shadow-xs'
const IDLE = 'text-toned hover:bg-default/60 hover:text-highlighted'
const UI = {
  linkLeadingIcon: '!text-current size-[18px]',
  linkTrailingIcon: 'text-dimmed size-4',
  linkLabelExternalIcon: 'text-current size-3.5 shrink-0',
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
const expanded = ref(false)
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
      />
    </template>

    <template #footer="{ state }">
      <div class="hidden lg:contents">
        <div v-if="state !== 'collapsed'" class="flex items-center justify-center gap-3">
          <UButton variant="ghost" color="neutral" label="Log in" />
          <UButton color="primary" class="font-bold" label="Sign up" />
        </div>
        <UTooltip v-else text="Sign up" :content="{ side: 'right' }">
          <UButton color="primary" icon="i-lucide-user-plus" class="mx-auto" aria-label="Sign up" />
        </UTooltip>
      </div>
    </template>
  </USidebar>
</template>
