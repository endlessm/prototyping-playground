<script setup lang="ts">
import type { PopoverProps } from '@nuxt/ui'
import type { ComponentPublicInstance } from 'vue'
import type { ViewportSizeOwner } from '../composables/useViewportSize'
import {
  clampViewportSide,
  matchPreset,
  readViewportSide,
  rotateViewport,
  VIEWPORT_PRESETS,
  type ViewportSize,
} from '../utils/viewportSize'

// Viewport size, in a view's top bar: at Fit to window an icon, with a size
// the size itself, its percentage when the view is shrunk, and an × back to
// Fit to window. It opens a panel rather than a menu, because a menu takes
// typed letters and arrow keys for itself and holds only items: the panel
// has the choices (Fit to window, the presets, Custom), the current one
// marked, then a width and a height field and Rotate. A turned preset still
// counts as that preset.
const props = defineProps<{ viewport: ViewportSizeOwner }>()
const { t } = useI18n()
const open = ref(false)
// The panel is a dialog, named here: the content's own props don't list
// attributes, which reach its element all the same.
const content = computed(
  () =>
    ({
      align: 'end',
      'aria-label': t('viewport.label'),
    }) as PopoverProps['content'],
)

const sizeLabel = ({ width, height }: ViewportSize) =>
  t('viewport.size', { width, height })
// Never "100%" for a view that is shrunk, however slightly.
const percent = computed(() => {
  const scale = props.viewport.scale.value
  return scale >= 1 ? null : Math.min(99, Math.round(scale * 100))
})
const label = computed(() => {
  const size = props.viewport.shown.value
  if (!size) return ''
  if (percent.value === null) return sizeLabel(size)
  return t('viewport.scaled', { size: sizeLabel(size), percent: percent.value })
})
// Said in words: "×" and "·" read poorly aloud.
const spoken = computed(() => {
  const size = props.viewport.shown.value
  if (!size) return t('viewport.label')
  return percent.value === null
    ? t('viewport.named', size)
    : t('viewport.namedScaled', { ...size, percent: percent.value })
})

const FIT = 'fit'
const CUSTOM = 'custom'
const current = computed(() => {
  const size = props.viewport.shown.value
  if (!size) return FIT
  return matchPreset(size)?.id ?? CUSTOM
})
// Three groups: Fit to window, the presets, Custom.
const choices = computed(() => [
  { id: FIT, label: t('viewport.fit'), description: '', starts: false },
  ...VIEWPORT_PRESETS.map((preset, index) => ({
    id: preset.id as string,
    label: t(`viewport.sizes.${preset.id}`),
    description: sizeLabel(preset.size),
    starts: index === 0,
  })),
  { id: CUSTOM, label: t('viewport.custom'), description: '', starts: true },
])

// What Custom starts from at Fit to window: the space inside the stage's
// margins, so every edge is in reach at once. Rounded down, since a half of
// Compare can have a fraction of a pixel that rounding up would overflow.
const roomSize = computed<ViewportSize>(() => {
  const room = props.viewport.room.value
  return room
    ? {
        width: clampViewportSide(Math.floor(room.width)),
        height: clampViewportSide(Math.floor(room.height)),
      }
    : VIEWPORT_PRESETS[1].size
})

const widthField = useTemplateRef('widthField')
async function choose(id: string) {
  if (id === CUSTOM) {
    if (!props.viewport.shown.value) props.viewport.set(roomSize.value)
    await nextTick()
    const input = widthField.value?.inputRef
    input?.focus()
    input?.select()
    return
  }
  open.value = false
  const preset = VIEWPORT_PRESETS.find((each) => each.id === id)
  props.viewport.set(preset ? preset.size : null)
}

// Up and down arrows walk the choices; Tab leaves them for the fields. The
// group's one tab stop is the choice the arrows reached, else the current.
const list = useTemplateRef('list')
const reached = ref<string | null>(null)
const tabStop = computed(() => reached.value ?? current.value)
watch(open, () => {
  reached.value = null
})
function walk(event: KeyboardEvent) {
  const buttons = [
    ...(list.value?.querySelectorAll<HTMLElement>('[data-viewport-choice]') ??
      []),
  ]
  const at = buttons.indexOf(document.activeElement as HTMLElement)
  const next = {
    ArrowDown: at + 1,
    ArrowUp: at - 1,
    Home: 0,
    End: buttons.length - 1,
  }[event.key]
  if (next === undefined || at < 0) return
  event.preventDefault()
  const target = buttons[(next + buttons.length) % buttons.length]
  reached.value = target?.dataset.viewportChoice ?? null
  target?.focus()
}

// The fields hold what is typed until it applies: on Enter, on leaving the
// field, or when the panel closes by any way but Escape, which throws it
// away. Whatever can't be read returns to the current size.
const drafts = reactive({ width: '', height: '' })
const typed = reactive({ width: false, height: false })
const sideText = (side: keyof ViewportSize) => {
  const size = props.viewport.shown.value
  return size ? String(size[side]) : ''
}
function reset() {
  drafts.width = sideText('width')
  drafts.height = sideText('height')
  typed.width = typed.height = false
}
watch(() => props.viewport.shown.value, reset, { immediate: true })
// Seen before the panel's own Escape handling closes it.
let escaped = false
useEventListener(
  window,
  'keydown',
  (event: KeyboardEvent) => {
    if (open.value && event.key === 'Escape') escaped = true
  },
  { capture: true },
)
watch(open, (now) => {
  if (now) {
    escaped = false
    reset()
  } else if (escaped) reset()
  else for (const side of ['width', 'height'] as const) apply(side)
})

function apply(side: keyof ViewportSize) {
  if (!typed[side]) return
  typed[side] = false
  const value = readViewportSide(drafts[side])
  const base = props.viewport.shown.value ?? roomSize.value
  if (value === null) {
    drafts[side] = sideText(side)
    return
  }
  drafts[side] = String(value)
  props.viewport.set({ ...base, [side]: value })
}

function rotate() {
  const size = props.viewport.shown.value
  if (size) props.viewport.set(rotateViewport(size))
}

// The button is where focus returns when the size's own controls go away
// with it, the × included.
const opener = useTemplateRef<ComponentPublicInstance>('opener')
watchEffect(() => {
  const element = opener.value?.$el
  props.viewport.setButton(element instanceof HTMLElement ? element : null)
})
onBeforeUnmount(() => props.viewport.setButton(null))
function fit() {
  props.viewport.button.value?.focus()
  props.viewport.set(null)
}
</script>

<template>
  <div class="flex shrink-0 items-center gap-0.5">
    <UPopover v-model:open="open" :content="content">
      <UTooltip :text="t('viewport.label')" :disabled="!!label || open">
        <UButton
          ref="opener"
          size="xs"
          color="neutral"
          variant="ghost"
          :icon="label ? undefined : 'i-lucide-monitor-smartphone'"
          :label="label || undefined"
          :aria-label="spoken"
          class="tabular-nums"
        />
      </UTooltip>
      <template #content>
        <div class="w-64 p-1">
          <div ref="list" class="flex flex-col" @keydown="walk">
            <template v-for="choice in choices" :key="choice.id">
              <USeparator v-if="choice.starts" decorative class="my-1" />
              <UButton
                :data-viewport-choice="choice.id"
                color="neutral"
                variant="ghost"
                size="sm"
                block
                class="justify-start"
                :tabindex="choice.id === tabStop ? 0 : -1"
                :aria-pressed="choice.id === current"
                @click="choose(choice.id)"
              >
                <span class="text-default">{{ choice.label }}</span>
                <span class="ms-auto text-xs text-muted tabular-nums">{{
                  choice.description
                }}</span>
                <UIcon
                  name="i-lucide-check"
                  class="size-4 shrink-0"
                  :class="{ invisible: choice.id !== current }"
                />
              </UButton>
            </template>
          </div>
          <USeparator class="my-1" />
          <div class="flex items-end gap-2 p-1.5">
            <UFormField
              :label="t('viewport.widthField')"
              size="xs"
              class="w-20"
            >
              <UInput
                ref="widthField"
                v-model="drafts.width"
                inputmode="numeric"
                autocomplete="off"
                class="tabular-nums"
                @update:model-value="typed.width = true"
                @keydown.enter.prevent="apply('width')"
                @blur="apply('width')"
              >
                <template #trailing>
                  <span class="text-xs text-dimmed">{{
                    t('viewport.unit')
                  }}</span>
                </template>
              </UInput>
            </UFormField>
            <UFormField
              :label="t('viewport.heightField')"
              size="xs"
              class="w-20"
            >
              <UInput
                v-model="drafts.height"
                inputmode="numeric"
                autocomplete="off"
                class="tabular-nums"
                @update:model-value="typed.height = true"
                @keydown.enter.prevent="apply('height')"
                @blur="apply('height')"
              >
                <template #trailing>
                  <span class="text-xs text-dimmed">{{
                    t('viewport.unit')
                  }}</span>
                </template>
              </UInput>
            </UFormField>
            <UTooltip :text="t('viewport.rotate')">
              <UButton
                size="sm"
                color="neutral"
                variant="ghost"
                icon="i-lucide-rotate-cw-square"
                :aria-label="t('viewport.rotate')"
                :disabled="!viewport.shown.value"
                class="ms-auto"
                @click="rotate"
              />
            </UTooltip>
          </div>
        </div>
      </template>
    </UPopover>
    <UTooltip v-if="label" :text="t('viewport.fit')">
      <UButton
        size="xs"
        color="neutral"
        variant="ghost"
        icon="i-lucide-x"
        :aria-label="t('viewport.fit')"
        @click="fit"
      />
    </UTooltip>
  </div>
</template>
