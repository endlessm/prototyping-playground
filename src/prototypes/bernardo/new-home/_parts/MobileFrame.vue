<!--
  Shows another view's preview document at a phone's width, so the app's breakpoints answer to 390 px. It is scaled
  up to fill this document's width, so a 390-wide canvas item shows the phone layout at its own size.
-->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { usePrototypeArtifactHref } from '#studio/prototype'

const props = defineProps<{ view: string }>()

const PHONE_WIDTH = 390

const hrefOf = usePrototypeArtifactHref()

// The preview document's own address, opened alone (no session), pointed at the view's artifact.
const src = computed(() => {
  const href = hrefOf(props.view).split(/[?#]/)[0]!
  const artifact = href.slice(href.lastIndexOf('/') + 1)
  const query = new URLSearchParams({ artifact })
  if (new URLSearchParams(window.location.search).get('homeNav') === 'top') {
    query.set('homeNav', 'top')
  }
  return `${window.location.pathname}?${query}`
})

const frame = ref<HTMLIFrameElement>()
const contentHeight = ref(844)
const scale = ref(1)

let observer: ResizeObserver | undefined
let timer: number | undefined

function measure() {
  scale.value = window.innerWidth / PHONE_WIDTH
  const body = frame.value?.contentDocument?.body
  if (body) contentHeight.value = Math.max(844, body.scrollHeight)
}

function onLoad() {
  measure()
  const body = frame.value?.contentDocument?.body
  if (body) {
    observer?.disconnect()
    observer = new ResizeObserver(measure)
    observer.observe(body)
  }
}

onMounted(() => {
  measure()
  window.addEventListener('resize', measure)
  // Images and the feed settle after load; a slow poll catches what the observer misses in a hidden tab.
  timer = window.setInterval(measure, 1000)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  window.removeEventListener('resize', measure)
  window.clearInterval(timer)
})
</script>

<template>
  <div
    class="relative overflow-hidden"
    :style="{ height: `${contentHeight * scale}px` }"
  >
    <iframe
      ref="frame"
      :src="src"
      title="Home on a phone"
      class="absolute top-0 left-0 block border-0"
      :style="{
        width: `${PHONE_WIDTH}px`,
        height: `${contentHeight}px`,
        transform: `scale(${scale})`,
        transformOrigin: 'top left',
      }"
      @load="onLoad"
    />
  </div>
</template>
