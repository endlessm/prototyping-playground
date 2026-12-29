<script setup lang="ts">
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'
import bell from './art/notifications.webp'
import bellClapper from './art/notifications-clapper.webp'
import cap from './art/learn.webp'
import capTassel from './art/learn-tassel.webp'
import gamepad from './art/play.webp'
import gamepadButton from './art/play-button.webp'
import gamepadPad from './art/play-pad.webp'
import hammer from './art/make.webp'
import house from './art/workshop.webp'
import houseDoor from './art/workshop-door.webp'
import puzzle from './art/contribute.webp'

// A clay icon that plays one short gesture when the mouse enters its row (the closest link or button), not only the
// icon. A gesture always runs to its end, so leaving early never snaps it back, and re-entering can't restart it.
// Parts that move on their own are separate layers over the still art. Touch and reduced motion get the still icon.
export type ClayIconName = 'house' | 'gamepad' | 'cap' | 'hammer' | 'puzzle' | 'bell'

const { name } = defineProps<{ name: ClayIconName }>()

interface Motion {
  frames: Keyframe[]
  duration: number
  delay?: number
  origin: string
}
interface Layer {
  src: string
  motion?: Motion
}

// Symmetric within each keyframe, so swings slow down at their ends as weight does.
const SWING = 'cubic-bezier(0.45, 0, 0.55, 1)'
const OUT = 'cubic-bezier(0.23, 1, 0.32, 1)'
const turns = (...degrees: number[]): Keyframe[] =>
  degrees.map((degree) => ({ transform: `rotate(${degree}deg)`, easing: SWING }))
const press: Keyframe[] = [
  { transform: 'scale(1)', easing: OUT },
  { transform: 'scale(0.68)', easing: OUT },
  { transform: 'scale(1)' },
]

const ICONS: Record<ClayIconName, { whole?: Motion; layers: Layer[] }> = {
  // The door swings open and shuts.
  house: {
    layers: [
      { src: house },
      {
        src: houseDoor,
        motion: {
          frames: [
            { transform: 'perspective(60px) rotateY(0deg)', easing: OUT },
            { transform: 'perspective(60px) rotateY(-72deg)', offset: 0.4 },
            { transform: 'perspective(60px) rotateY(-72deg)', offset: 0.55, easing: SWING },
            { transform: 'perspective(60px) rotateY(0deg)' },
          ],
          duration: 700,
          origin: '34.5% 76%',
        },
      },
    ],
  },
  // Tilts as in a player's hands: left with the pad, right with the button.
  gamepad: {
    whole: { frames: turns(0, -13, 11, -4, 0), duration: 600, origin: '50% 60%' },
    layers: [
      { src: gamepad },
      { src: gamepadPad, motion: { frames: press, duration: 220, delay: 60, origin: '30% 45%' } },
      {
        src: gamepadButton,
        motion: { frames: press, duration: 220, delay: 240, origin: '70% 45.5%' },
      },
    ],
  },
  // Tossed up and caught; the tassel follows late.
  cap: {
    whole: {
      frames: [
        { transform: 'translateY(0) rotate(0deg)', easing: OUT },
        { transform: 'translateY(-5px) rotate(-12deg)', offset: 0.42, easing: SWING },
        { transform: 'translateY(1px) rotate(2deg)', offset: 0.8, easing: SWING },
        { transform: 'translateY(0) rotate(0deg)' },
      ],
      duration: 560,
      origin: '50% 60%',
    },
    layers: [
      { src: cap },
      {
        src: capTassel,
        motion: { frames: turns(0, 26, -20, 10, 0), duration: 800, delay: 60, origin: '80% 44%' },
      },
    ],
  },
  // Winds up, strikes and rebounds, held at the end of the handle.
  hammer: {
    whole: {
      frames: [
        { transform: 'rotate(0deg)', easing: SWING },
        { transform: 'rotate(-20deg)', offset: 0.38, easing: 'cubic-bezier(0.77, 0, 0.175, 1)' },
        { transform: 'rotate(20deg)', offset: 0.62, easing: OUT },
        { transform: 'rotate(8deg)', offset: 0.78, easing: SWING },
        { transform: 'rotate(0deg)' },
      ],
      duration: 580,
      origin: '18% 86%',
    },
    layers: [{ src: hammer }],
  },
  // Lifts out of its place, turned, and snaps back in.
  puzzle: {
    whole: {
      frames: [
        { transform: 'translate(0, 0) rotate(0deg) scale(1)', easing: OUT },
        { transform: 'translate(2px, -3px) rotate(16deg) scale(1.06)', offset: 0.45, easing: SWING },
        { transform: 'translate(0, 0) rotate(0deg) scale(0.9)', offset: 0.72, easing: OUT },
        { transform: 'translate(0, 0) rotate(0deg) scale(1)' },
      ],
      duration: 540,
      origin: '45% 60%',
    },
    layers: [{ src: puzzle }],
  },
  // Rings from its knob, the clapper lagging behind.
  bell: {
    whole: { frames: turns(0, 16, -13, 9, -5, 0), duration: 760, origin: '50% 6%' },
    layers: [
      {
        src: bellClapper,
        motion: {
          frames: [0, -3, 3, -2, 1, 0].map((x) => ({
            transform: `translateX(${x}px)`,
            easing: SWING,
          })),
          duration: 800,
          delay: 40,
          origin: '50% 50%',
        },
      },
      { src: bell },
    ],
  },
}

const root = useTemplateRef('root')
let row: Element | null = null
let playing: Animation[] = []

function play(event: Event) {
  if ((event as PointerEvent).pointerType !== 'mouse' || !root.value) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (playing.some((animation) => animation.playState === 'running')) return
  const { whole, layers } = ICONS[name]
  const parts = [...root.value.children] as HTMLElement[]
  const start = (element: HTMLElement, { frames, duration, delay, origin }: Motion) => {
    element.style.transformOrigin = origin
    return element.animate(frames, { duration, delay })
  }
  playing = layers.flatMap(({ motion }, index) => (motion ? [start(parts[index]!, motion)] : []))
  if (whole) playing.push(start(root.value, whole))
}

onMounted(() => {
  row = root.value?.closest('a, button') ?? root.value
  row?.addEventListener('pointerenter', play)
})
onBeforeUnmount(() => {
  row?.removeEventListener('pointerenter', play)
  playing.forEach((animation) => animation.cancel())
})
</script>

<template>
  <span ref="root" class="relative block size-6 shrink-0" aria-hidden="true">
    <img
      v-for="layer in ICONS[name].layers"
      :key="layer.src"
      :src="layer.src"
      alt=""
      width="24"
      height="24"
      class="absolute inset-0 size-6 max-w-none"
    />
  </span>
</template>
