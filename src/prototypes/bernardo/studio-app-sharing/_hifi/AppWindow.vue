<script setup lang="ts">
import { onMounted } from 'vue'
import { usePrototypeNavigate } from '#studio/prototype'
import ChangeMark from './ChangeMark.vue'
import HomeScreen from './HomeScreen.vue'

// The studio running as a desktop app, maximized: a Windows title bar, the rail, the prototype's
// file tree, its top bar and the stage, in the Endless Studios design system. `share` draws the
// Share button and `shareTo` links it to the flow's next view; `version` names the open version and
// the `strip` slot goes under the stage; `chat` opens Claude's column on the right. `popover` opens
// beside the Share button, `toast` shows one, `page` replaces the tree and the stage (the Prototypes
// page), and `tree`, `canvas`, `comments` and `action` replace those regions.
const props = withDefaults(
  defineProps<{
    share?: 'never' | 'shared' | 'changes' | 'busy'
    changes?: number
    shareTo?: string
    /** Marks beside files changed since the last share. */
    marks?: Record<string, 'new' | 'edited'>
    viewer?: 'owner' | 'colleague'
    active?: string
    version?: string
    /** Replaces the version badge while two versions are compared, such as `v02 → v03`. */
    compare?: string
    /** Drops the top bar: Share moves under the prototype's name, the version beside the open file, and Claude, Comment and Preview to a toolbar floating over the stage. */
    bare?: boolean
    section?: 'prototypes'
    toast?: { title: string; avatar?: string; action?: { label: string; to: string } }
  }>(),
  { share: 'never', changes: 0, marks: () => ({}), viewer: 'owner', active: 'Home' },
)

const files = [
  { name: 'Home', icon: 'i-lucide-app-window' },
  { name: 'Program details', icon: 'i-lucide-app-window' },
  { name: 'Join a cohort', icon: 'i-lucide-app-window' },
  { name: 'Flow.excalidraw', icon: 'i-lucide-pen-tool' },
  { name: 'Brief', icon: 'i-lucide-file-text' },
]
const rail = [
  { icon: 'i-lucide-search', label: 'Search' },
  { icon: 'i-lucide-layers', label: 'Prototypes' },
  { icon: 'i-lucide-shapes', label: 'Systems' },
  { icon: 'i-lucide-flask-conical', label: 'Lab' },
  { icon: 'i-lucide-book-open', label: 'Documentation' },
]

const navigate = usePrototypeNavigate()
const toastApi = useToast()
onMounted(() => {
  if (!props.toast) return
  const { title, action } = props.toast
  toastApi.add({
    title,
    color: 'success',
    icon: 'i-lucide-circle-check',
    duration: 600000,
    actions: action ? [{ label: action.label, color: 'neutral', variant: 'outline', onClick: () => navigate(action.to) }] : undefined,
  })
})
</script>

<template>
  <div class="grid h-screen grid-rows-[36px_minmax(0,1fr)] overflow-hidden bg-default text-default">
    <div class="flex items-center justify-between border-b border-default bg-muted ps-3 text-xs text-muted">
      <span class="flex items-center gap-2">
        <span class="grid size-4 place-items-center rounded bg-inverted text-inverted">
          <UIcon name="i-lucide-layers" class="size-2.5" />
        </span>
        Endless Prototyping Playground
      </span>
      <span class="flex h-full text-toned">
        <span class="grid w-11 place-items-center"><UIcon name="i-lucide-minus" class="size-3.5" /></span>
        <span class="grid w-11 place-items-center"><UIcon name="i-lucide-square" class="size-3" /></span>
        <span class="grid w-11 place-items-center"><UIcon name="i-lucide-x" class="size-3.5" /></span>
      </span>
    </div>
    <div
      class="grid min-h-0"
      :class="
        $slots.page
          ? 'grid-cols-[52px_minmax(0,1fr)]'
          : $slots.chat
            ? 'grid-cols-[52px_240px_minmax(0,1fr)_352px]'
            : 'grid-cols-[52px_240px_minmax(0,1fr)]'
      "
    >
      <nav class="flex flex-col items-center gap-1 border-e border-default bg-muted py-2" aria-label="Studio">
        <UButton icon="i-lucide-panel-left" color="neutral" variant="ghost" aria-label="Toggle sidebar" />
        <UButton
          v-for="item in rail"
          :key="item.icon"
          :icon="item.icon"
          color="neutral"
          :variant="item.label === 'Prototypes' ? 'soft' : 'ghost'"
          :aria-label="item.label"
        />
        <span class="flex-1" />
        <UButton icon="i-lucide-users" color="neutral" variant="ghost" aria-label="Contributors" />
        <UButton icon="i-lucide-settings" color="neutral" variant="ghost" aria-label="Settings" />
      </nav>
      <slot name="page">
        <slot name="tree">
          <nav class="flex min-h-0 flex-col gap-0.5 overflow-auto border-e border-default p-3" aria-label="Files">
            <span class="flex items-center justify-between">
              <span class="font-heading text-sm font-semibold text-highlighted">Program discovery</span>
              <UButton icon="i-lucide-ellipsis" color="neutral" variant="ghost" size="xs" aria-label="Prototype menu" />
            </span>
            <span class="mb-3 text-xs text-muted">System · Endless Studios</span>
            <UButton
              v-if="bare"
              class="mb-3"
              block
              :loading="share === 'busy'"
              :icon="share === 'shared' ? 'i-lucide-check' : 'i-lucide-send'"
              color="neutral"
              :variant="share === 'shared' ? 'outline' : 'solid'"
              @click="shareTo && navigate(shareTo)"
            >
              {{ share === 'busy' ? 'Sharing…' : share === 'shared' ? 'Shared' : 'Share' }}
            </UButton>
            <span class="flex items-center justify-between px-2 py-1 text-xs font-medium text-muted">
              Artifacts
              <UIcon name="i-lucide-plus" class="size-3.5" />
            </span>
            <span
              v-for="file in files"
              :key="file.name"
              class="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm"
              :class="file.name === active ? 'bg-elevated font-medium text-highlighted' : 'text-toned'"
            >
              <UIcon :name="file.icon" class="size-4 shrink-0 text-muted" />
              <span class="truncate">{{ file.name }}</span>
              <UBadge v-if="bare && version && file.name === active" :label="version" color="neutral" variant="outline" size="sm" class="ms-auto" />
              <ChangeMark v-if="marks[file.name]" :mark="marks[file.name]!" />
            </span>
          </nav>
        </slot>
        <div
          class="relative grid min-h-0 min-w-0"
          :class="
            bare
              ? $slots.strip ? 'grid-rows-[minmax(0,1fr)_auto]' : 'grid-rows-[minmax(0,1fr)]'
              : $slots.strip ? 'grid-rows-[52px_minmax(0,1fr)_auto]' : 'grid-rows-[52px_minmax(0,1fr)]'
          "
        >
          <div v-if="!bare" class="flex items-center justify-between gap-3 border-b border-default px-4">
            <span class="flex min-w-0 items-center gap-2 text-sm font-medium text-highlighted">
              <UIcon name="i-lucide-app-window" class="size-4 text-muted" />
              {{ active }}
              <UBadge v-if="compare || version" :label="compare ?? version" color="neutral" variant="outline" size="sm" />
              <UBadge v-if="viewer === 'colleague'" label="View only" icon="i-lucide-eye" color="neutral" variant="soft" size="sm" />
            </span>
            <div class="flex items-center gap-1">
              <UButton
                icon="i-lucide-sparkles"
                label="Claude"
                color="neutral"
                :variant="$slots.chat ? 'soft' : 'ghost'"
                :ui="{ leadingIcon: 'text-primary' }"
              />
              <slot name="comments">
                <UButton icon="i-lucide-message-square-plus" label="Comment" color="neutral" variant="ghost" />
              </slot>
              <UButton v-if="!$slots.chat" icon="i-lucide-eye" color="neutral" variant="ghost" aria-label="Preview" />
              <slot name="action">
                <UPopover :open="!!$slots.popover" :dismissible="false" :content="{ align: 'end', sideOffset: 8, onOpenAutoFocus: (e: Event) => e.preventDefault() }">
                  <UButton
                    class="ms-1"
                    :loading="share === 'busy'"
                    :icon="share === 'shared' ? 'i-lucide-check' : 'i-lucide-send'"
                    color="neutral"
                    :variant="share === 'shared' ? 'outline' : 'solid'"
                    @click="shareTo && navigate(shareTo)"
                  >
                    {{ share === 'busy' ? 'Sharing…' : share === 'shared' ? 'Shared' : 'Share' }}
                    <span v-if="share === 'changes'" class="rounded-full bg-default/25 px-1.5 text-xs">{{ changes }}</span>
                  </UButton>
                  <template #content>
                    <div class="flex w-96 flex-col gap-4 p-4"><slot name="popover" /></div>
                  </template>
                </UPopover>
              </slot>
            </div>
          </div>
          <div class="relative min-h-0">
            <div class="h-full overflow-auto bg-muted p-8" :class="bare && 'pb-20'">
              <slot name="canvas"><HomeScreen /></slot>
            </div>
            <div
              v-if="bare"
              class="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-xl bg-default p-1 shadow-lg ring ring-default"
            >
              <UButton icon="i-lucide-sparkles" label="Claude" color="neutral" variant="ghost" :ui="{ leadingIcon: 'text-primary' }" />
              <slot name="comments">
                <UButton icon="i-lucide-message-square-plus" label="Comment" color="neutral" variant="ghost" />
              </slot>
              <UButton icon="i-lucide-eye" color="neutral" variant="ghost" aria-label="Preview" />
            </div>
          </div>
          <slot name="strip" />
          <slot />
        </div>
        <slot name="chat" />
      </slot>
    </div>
  </div>
</template>
