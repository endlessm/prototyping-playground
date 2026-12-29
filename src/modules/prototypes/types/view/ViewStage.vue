<script setup lang="ts">
import type { ViewportSizeOwner } from '../../composables/useViewportSize'
import {
  dragViewport,
  fitScale,
  startViewportDrag,
  VIEWPORT_MAX,
  VIEWPORT_MIN,
  type ViewportEdge,
  type ViewportSize,
} from '../../utils/viewportSize'

// The stage a view's frame stands on. At Fit to window (no `size`) the frame
// fills it. With a size, the frame gets that width and height as its own,
// so the document's breakpoints and `vh` answer to it, centred across on a
// grey ground and shrunk to fit the stage's own space, never enlarged. Its
// elements are the same either way, so the frame inside is never moved or
// recreated, which would reload its document. It measures only itself, so
// several can stand side by side. With a size and the page's `viewport`,
// the frame's sides, bottom and bottom corners drag: the size shows live
// while dragging and reaches the address on release.
const props = defineProps<{
  size: ViewportSize | null
  viewport?: ViewportSizeOwner | null
  /** The version this frame shows while comparing, to name its edges. */
  name?: string
}>()
/** How much the frame is shrunk now: 1 when it isn't, or at Fit to window. */
const scale = defineModel<number>('scale', { default: 1 })
/** The space inside the margins, or null before it is measured. */
const room = defineModel<ViewportSize | null>('room', { default: null })
const { t } = useI18n()

// Room around the frame, for its edges and their handles.
const MARGIN = 24
// How far a handle reaches out from the frame's edge: inside the margin,
// never over the view.
const HIT = 16
// Keyboard steps, as the file list's edge takes them.
const STEP = 8
const BIG_STEP = 24

const space = useTemplateRef('space')
const { width, height } = useElementSize(space)
const inside = computed(() => ({
  width: width.value - MARGIN * 2,
  height: height.value - MARGIN * 2,
}))
watchEffect(() => {
  const { width, height } = inside.value
  room.value = width > 0 && height > 0 ? { width, height } : null
})

const fitted = computed(() => {
  const size = props.size
  if (!size) return null
  const factor = fitScale(size, inside.value)
  return {
    factor,
    width: size.width * factor,
    height: size.height * factor,
    left: Math.max(0, (width.value - size.width * factor) / 2),
  }
})
watchEffect(() => {
  scale.value = fitted.value?.factor || 1
})

const box = computed(() =>
  fitted.value
    ? {
        left: `${fitted.value.left}px`,
        top: `${MARGIN}px`,
        width: `${fitted.value.width}px`,
        height: `${fitted.value.height}px`,
      }
    : undefined,
)
const page = computed(() =>
  fitted.value && props.size
    ? {
        width: `${props.size.width}px`,
        height: `${props.size.height}px`,
        transform: `scale(${fitted.value.factor})`,
      }
    : undefined,
)

const CURSORS = {
  left: 'ew-resize',
  right: 'ew-resize',
  bottom: 'ns-resize',
  bottomLeft: 'nesw-resize',
  bottomRight: 'nwse-resize',
} as const satisfies Record<ViewportEdge, string>

const px = (value: number) => `${value}px`
const handles = computed(() => {
  const frame = fitted.value
  if (!frame || !props.viewport || frame.factor <= 0) return []
  const right = frame.left + frame.width
  const bottom = MARGIN + frame.height
  const place = (left: number, top: number, w: number, h: number) => ({
    left: px(left),
    top: px(top),
    width: px(w),
    height: px(h),
  })
  return [
    { edge: 'left', at: place(frame.left - HIT, MARGIN, HIT, frame.height) },
    { edge: 'right', at: place(right, MARGIN, HIT, frame.height) },
    { edge: 'bottom', at: place(frame.left, bottom, frame.width, HIT) },
    { edge: 'bottomLeft', at: place(frame.left - HIT, bottom, HIT, HIT) },
    { edge: 'bottomRight', at: place(right, bottom, HIT, HIT) },
  ] satisfies { edge: ViewportEdge; at: Record<string, string> }[]
})

const rounded = ({ width, height }: ViewportSize) => ({
  width: Math.round(width),
  height: Math.round(height),
})

// The handle being dragged, and how to end that drag.
const dragging = ref<ViewportEdge | null>(null)
let end: ((keep: boolean) => void) | null = null

function start(edge: ViewportEdge, event: PointerEvent) {
  const viewport = props.viewport
  const frame = fitted.value
  const size = props.size
  const stage = space.value?.getBoundingClientRect()
  if (event.button !== 0 || end || !viewport || !frame || !size || !stage)
    return
  const handle = event.currentTarget as HTMLElement
  // The pointer works against the stage's centre and the frame's top, so
  // the edge lands under it at whatever scale the new size has, with no
  // drift from summing movements.
  const centre = stage.left + stage.width / 2
  const top = stage.top + MARGIN
  const fromLeft = edge === 'left' || edge === 'bottomLeft'
  const reachAt = (x: number, y: number) => ({
    width: 2 * (fromLeft ? centre - x : x - centre),
    height: y - top,
  })
  // Where on the handle the pointer took hold, so the size doesn't jump.
  const held = reachAt(event.clientX, event.clientY)
  const grip = {
    width: held.width - frame.width,
    height: held.height - frame.height,
  }
  let pointer = { x: event.clientX, y: event.clientY }
  let drag = startViewportDrag(size, inside.value)
  let shown = size
  let moved = false
  let request = 0
  let last = 0

  function advance(now: number) {
    const reach = reachAt(pointer.x, pointer.y)
    drag = dragViewport(drag, {
      edge,
      room: inside.value,
      reach: {
        width: reach.width - grip.width,
        height: reach.height - grip.height,
      },
      // A frame held back, such as a hidden tab, doesn't grow in one leap.
      elapsed: Math.min(0.1, (now - last) / 1000),
    })
    last = now
    const next = rounded(drag.size)
    if (next.width !== shown.width || next.height !== shown.height) {
      shown = next
      viewport!.preview(next)
    }
  }
  function step(now: number) {
    advance(now)
    request = requestAnimationFrame(step)
  }
  const move = (next: PointerEvent) => {
    pointer = { x: next.clientX, y: next.clientY }
    if (moved) return
    moved = true
    last = performance.now()
    request = requestAnimationFrame(step)
  }
  // A last movement no frame has drawn yet still counts.
  const release = (next: PointerEvent) => {
    pointer = { x: next.clientX, y: next.clientY }
    if (moved) advance(performance.now())
    finish(true)
  }
  const cancel = () => finish(false)
  const key = (next: KeyboardEvent) => {
    if (next.key !== 'Escape') return
    next.preventDefault()
    next.stopPropagation()
    finish(false)
  }
  const { style } = document.body
  const before = { cursor: style.cursor, userSelect: style.userSelect }

  function finish(keep: boolean) {
    if (end !== finish) return
    end = null
    cancelAnimationFrame(request)
    handle.removeEventListener('pointermove', move)
    handle.removeEventListener('pointerup', release)
    handle.removeEventListener('pointercancel', cancel)
    handle.removeEventListener('lostpointercapture', cancel)
    window.removeEventListener('keydown', key, true)
    if (handle.hasPointerCapture(event.pointerId))
      handle.releasePointerCapture(event.pointerId)
    style.cursor = before.cursor
    style.userSelect = before.userSelect
    dragging.value = null
    if (keep && moved) viewport!.set(shown)
    else viewport!.cancel()
  }

  end = finish
  dragging.value = edge
  handle.setPointerCapture(event.pointerId)
  handle.addEventListener('pointermove', move)
  handle.addEventListener('pointerup', release)
  handle.addEventListener('pointercancel', cancel)
  handle.addEventListener('lostpointercapture', cancel)
  window.addEventListener('keydown', key, true)
  // While dragging, the cursor stays and text isn't selected anywhere.
  style.cursor = CURSORS[edge]
  style.userSelect = 'none'
}
onBeforeUnmount(() => end?.(false))
// Leaving the artifact mid-drag drops the drag at once: the outgoing page
// can stay on screen a moment, and a release there must not ask for a size.
const router = useRouter()
watch(
  () => router.currentRoute.value.params.artifactId,
  () => end?.(false),
)
// A size that goes away mid-drag, such as on Back to a view without one,
// takes its handles with it, and the drag ends there.
watch(
  () => props.size,
  (size) => {
    if (!size) end?.(false)
  },
)

// Back to Fit to window. The handles go with the size, so focus on one of
// them moves to the Viewport size button rather than falling to the page.
function fit() {
  const viewport = props.viewport
  if (!viewport) return
  if (space.value?.contains(document.activeElement))
    viewport.button.value?.focus()
  viewport.set(null)
}

function key(edge: ViewportEdge, event: KeyboardEvent) {
  const viewport = props.viewport
  const size = props.size
  if (!viewport || !size || end) return
  if (event.key === 'Enter') {
    event.preventDefault()
    fit()
    return
  }
  const side = edge === 'right' ? 'width' : 'height'
  const step = event.shiftKey ? BIG_STEP : STEP
  const steps: Record<string, number> =
    edge === 'right'
      ? { ArrowRight: step, ArrowLeft: -step }
      : { ArrowDown: step, ArrowUp: -step }
  const next =
    event.key === 'Home'
      ? VIEWPORT_MIN
      : event.key === 'End'
        ? VIEWPORT_MAX
        : steps[event.key] === undefined
          ? undefined
          : size[side] + steps[event.key]!
  if (next === undefined) return
  event.preventDefault()
  const held = Math.min(VIEWPORT_MAX, Math.max(VIEWPORT_MIN, next))
  viewport.set({ ...size, [side]: held })
}

const separators = {
  right: { side: 'width', label: 'width', orientation: 'vertical' },
  bottom: { side: 'height', label: 'height', orientation: 'horizontal' },
} as const
const edgeName = (label: 'width' | 'height') =>
  props.name
    ? t(`viewport.${label}Of`, { name: props.name })
    : t(`viewport.${label}`)
</script>

<template>
  <div
    ref="space"
    data-viewport-stage
    class="relative min-h-0 flex-1 overflow-hidden"
    :class="{ 'bg-muted': size }"
  >
    <!-- Before the frame, so the keyboard reaches the edges before the view's
    own controls. -->
    <template v-for="handle in handles" :key="handle.edge">
      <div
        v-if="handle.edge === 'right' || handle.edge === 'bottom'"
        role="separator"
        tabindex="0"
        :data-viewport-handle="handle.edge"
        :aria-label="edgeName(separators[handle.edge].label)"
        :aria-orientation="separators[handle.edge].orientation"
        :aria-valuenow="size?.[separators[handle.edge].side]"
        :aria-valuetext="
          t('viewport.pixels', { value: size?.[separators[handle.edge].side] })
        "
        :aria-valuemin="VIEWPORT_MIN"
        :aria-valuemax="VIEWPORT_MAX"
        :title="t('viewport.resizeHint')"
        class="group absolute z-10 flex touch-none items-center justify-center outline-none select-none"
        :class="
          handle.edge === 'right' ? 'cursor-ew-resize' : 'cursor-ns-resize'
        "
        :style="handle.at"
        @pointerdown="start(handle.edge, $event)"
        @dblclick="fit"
        @keydown="key(handle.edge, $event)"
      >
        <span
          class="rounded-full bg-inverted/50 ring-primary ring-offset-2 ring-offset-(--ui-bg-muted) transition-colors group-hover:bg-inverted/80 group-focus-visible:bg-primary group-focus-visible:ring-2"
          :class="[
            handle.edge === 'right' ? 'h-8 w-1' : 'h-1 w-8',
            { 'bg-primary group-hover:bg-primary': dragging === handle.edge },
          ]"
        />
      </div>
      <div
        v-else
        aria-hidden="true"
        :data-viewport-handle="handle.edge"
        class="group absolute z-10 flex touch-none items-center justify-center select-none"
        :class="{
          'cursor-ew-resize': handle.edge === 'left',
          'cursor-nesw-resize': handle.edge === 'bottomLeft',
          'cursor-nwse-resize': handle.edge === 'bottomRight',
        }"
        :style="handle.at"
        @pointerdown="start(handle.edge, $event)"
        @dblclick="fit"
      >
        <span
          class="rounded-full bg-inverted/50 transition-colors group-hover:bg-inverted/80"
          :class="[
            handle.edge === 'left' ? 'h-8 w-1' : 'size-1.5',
            { 'bg-primary group-hover:bg-primary': dragging === handle.edge },
          ]"
        />
      </div>
    </template>
    <div
      class="absolute overflow-hidden"
      :class="size ? 'ring-1 ring-default' : 'inset-0'"
      :style="box"
    >
      <div
        class="flex origin-top-left flex-col"
        :class="{ 'size-full': !size, 'pointer-events-none': dragging }"
        :style="page"
      >
        <slot />
      </div>
    </div>
  </div>
</template>
