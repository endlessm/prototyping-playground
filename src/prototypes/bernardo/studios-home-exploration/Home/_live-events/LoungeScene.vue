<script setup lang="ts">
import { computed } from 'vue'
import bushYellow from './art/bush-yellow.png'
import elder from './art/elder.png'
import flower from './art/flower.png'
import grassFill from './art/grass-fill.png'
import houseBlue from './art/house-blue.png'
import houseYellow from './art/house-yellow.png'
import musician from './art/musician.png'
import sheepWhite from './art/sheep-white.png'

// Threadbare's villagers gathered for the next Loom Lounge, drawn in the art's own pixels. The scene is its own size
// container and picks a whole-number pixel size from its width, so the art never blurs. The musician and the elder
// stand near the middle and stay whole at every width; the houses at the sides may be cut, as a frame would.
const props = withDefaults(
  defineProps<{ label?: string; height?: number; fill?: boolean }>(),
  {
    label:
      "Threadbare's villagers gather on the green for the next Loom Lounge: the musician plays, the elder listens and a sheep wanders over.",
    height: 200,
    fill: false,
  },
)

interface Piece {
  src: string
  w: number
  h: number
  frames?: number
  cx?: number
  x: number
  y: number
  fps?: number
  phase?: number
  flip?: boolean
  bob?: boolean
}

// x from the scene's centre, y where the piece stands, both in art pixels.
const pieces: Piece[] = [
  { src: houseYellow, w: 126, h: 131, x: -140, y: 128 },
  { src: houseBlue, w: 128, h: 129, x: 150, y: 120 },
  { src: bushYellow, w: 42, h: 38, frames: 4, x: -122, y: 152, fps: 4 },
  { src: flower, w: 32, h: 34, x: 100, y: 146 },
  { src: flower, w: 32, h: 34, x: -132, y: 190 },
  { src: musician, w: 94, h: 113, x: -52, y: 184, bob: true },
  { src: elder, w: 117, h: 133, x: 58, y: 186, flip: true },
  {
    src: sheepWhite,
    w: 55,
    h: 50,
    frames: 23,
    cx: 27,
    x: 102,
    y: 198,
    fps: 6,
    phase: 1.2,
    flip: true,
  },
]

const sprites = computed(() =>
  pieces.map((piece) => {
    const frames = piece.frames ?? 1
    const cx = piece.cx ?? Math.round(piece.w / 2)
    return {
      piece,
      frames,
      box: {
        left: `calc(50% + ${piece.x - cx} * var(--le-px))`,
        // The art spans 200 art pixels from top to bottom; it sits in the middle of a taller box.
        top: `calc(50% + ${piece.y - piece.h - 100} * var(--le-px))`,
        width: `calc(${piece.w} * var(--le-px))`,
        height: `calc(${piece.h} * var(--le-px))`,
        zIndex: String(piece.y),
        transform: piece.flip ? 'scaleX(-1)' : undefined,
      },
      strip: {
        width: `calc(${piece.w * frames} * var(--le-px))`,
        '--le-frames': String(frames),
        '--le-time': `${frames / (piece.fps ?? 6)}s`,
        '--le-delay': `${-(piece.phase ?? 0)}s`,
      },
    }
  }),
)
</script>

<template>
  <div
    class="le-scene"
    :class="{ 'le-fill': props.fill }"
    role="img"
    :aria-label="props.label"
  >
    <div
      class="le-world"
      :style="{
        height: props.fill
          ? '100%'
          : `calc(${Math.max(props.height, 200)} * var(--le-px))`,
        backgroundImage: `url(&quot;${grassFill}&quot;)`,
      }"
    >
      <span
        v-for="(sprite, index) in sprites"
        :key="index"
        class="le-sprite"
        :class="{ 'le-bob': sprite.piece.bob }"
        :style="sprite.box"
        aria-hidden="true"
      >
        <img
          :src="sprite.piece.src"
          alt=""
          class="le-strip"
          :class="{ 'le-moving': sprite.frames > 1 }"
          :style="sprite.strip"
          draggable="false"
        />
      </span>
    </div>
  </div>
</template>

<style scoped>
.le-scene {
  --le-px: 1px;
  container: le-scene / inline-size;
  position: relative;
  overflow: hidden;
}

.le-fill {
  height: 100%;
}

.le-world {
  position: relative;
  background-size: calc(64 * var(--le-px)) calc(64 * var(--le-px));
  background-position: center center;
  image-rendering: pixelated;
}

/* From here the villagers, who span 260 art pixels, still fit whole at two screen pixels per art pixel. */
@container le-scene (min-width: 520px) {
  .le-world {
    --le-px: 2px;
  }
}

.le-sprite {
  position: absolute;
  display: block;
  overflow: hidden;
  pointer-events: none;
}

.le-strip {
  display: block;
  max-width: none;
  height: 100%;
  image-rendering: pixelated;
}

.le-moving {
  animation: le-frames var(--le-time) steps(var(--le-frames)) var(--le-delay)
    infinite;
  animation-play-state: var(--kit-play, running);
}

.le-bob {
  animation: le-bob 0.9s steps(2) infinite;
  animation-play-state: var(--kit-play, running);
}

@keyframes le-frames {
  to {
    transform: translateX(-100%);
  }
}

@keyframes le-bob {
  50% {
    translate: 0 calc(-2 * var(--le-px));
  }
}

@media (prefers-reduced-motion: reduce) {
  .le-moving,
  .le-bob {
    animation: none;
  }
}
</style>
