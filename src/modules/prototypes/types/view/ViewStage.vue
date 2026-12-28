<script setup lang="ts">
import { fitScale, type ViewportSize } from '../../utils/viewportSize'

// The stage a view's frame stands on. At Fit to window (no `size`) the frame
// fills it. With a size, the frame gets that width and height as its own,
// so the document's breakpoints and `vh` answer to it, centred across on a
// grey ground and shrunk to fit the stage's own space, never enlarged. Its
// elements are the same either way, so the frame inside is never moved or
// recreated, which would reload its document. It measures only itself, so
// several can stand side by side.
const props = defineProps<{ size: ViewportSize | null }>()
/** How much the frame is shrunk now: 1 when it isn't, or at Fit to window. */
const scale = defineModel<number>('scale', { default: 1 })

// Room around the frame, for its edges and their handles.
const MARGIN = 24

const space = useTemplateRef('space')
const { width, height } = useElementSize(space)

const fitted = computed(() => {
  const size = props.size
  if (!size) return null
  const room = {
    width: width.value - MARGIN * 2,
    height: height.value - MARGIN * 2,
  }
  const factor = fitScale(size, room)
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
</script>

<template>
  <div
    ref="space"
    data-viewport-stage
    class="relative min-h-0 flex-1 overflow-hidden"
    :class="{ 'bg-muted': size }"
  >
    <div
      class="absolute overflow-hidden"
      :class="size ? 'ring-1 ring-default' : 'inset-0'"
      :style="box"
    >
      <div
        class="flex origin-top-left flex-col"
        :class="{ 'size-full': !size }"
        :style="page"
      >
        <slot />
      </div>
    </div>
  </div>
</template>
