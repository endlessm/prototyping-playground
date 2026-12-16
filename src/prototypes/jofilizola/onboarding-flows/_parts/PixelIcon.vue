<script setup lang="ts">
import { computed } from 'vue'

// The Tailor workshops' icons, drawn as 12 × 12 pixel art in Pixel Stitch's style: a dark brown outline, and its warm
// spool palette (wood, cream fabric, thread reds, blues and greens). Each map is 12 rows of 12 characters; "." is empty.
const PALETTE: Record<string, string> = {
  o: '#4a3428', // outline
  w: '#c8874d', // wood
  W: '#96602f',
  c: '#f3e6cc', // fabric
  d: '#a5805e', // stitches
  r: '#d65a43',
  R: '#a8402f',
  b: '#5b86bd',
  B: '#3e6496',
  g: '#74b04f',
  G: '#548a37',
  y: '#edbd52',
  a: '#8d8784', // wolf grey
  s: '#c3c7cc',
  S: '#959ba3',
  t: '#4aa7a3',
  T: '#2f7f7b',
  p: '#e79aa8',
}

const ICONS: Record<string, string[]> = {
  // A stitched heart on fabric.
  'pixel-stitch': ['oooooooooooo', 'odcdcdcdcdco', 'occcccccccco', 'occrrccrrcco', 'ocrrrrrrrrco', 'ocrrrrrrrrco', 'occrrrrrrcco', 'occcrrrrccco', 'occccrrcccco', 'occcccccccco', 'odcdcdcdcdco', 'oooooooooooo'],
  // Four quilt patches.
  patchworkshop: ['oooooooooooo', 'oyyyyyoBbbbo', 'oywywyobBbbo', 'oyyyyyobbBbo', 'oywywyobbbBo', 'oyyyyyoBbbbo', 'oooooooooooo', 'ogGgGgorrrro', 'oGgGgGorccro', 'ogGgGgorccro', 'oGgGgGorrrro', 'oooooooooooo'],
  // A well with a red roof and a bucket of water.
  'whispering-well': ['..oooooooo..', '.orrrrrrrro.', 'orrrrrrrrrro', 'oooooooooooo', '.oW...o..Wo.', '.oW.oooo.Wo.', '.oW.obbo.Wo.', 'oooooooooooo', 'osssssssssso', 'osSsssSsssSo', 'ossSssssssSo', 'oooooooooooo'],
  // A spool of thread and a note.
  'melody-loom': ['oooooooo....', 'owwwwwwo..oo', 'oooooooo..oo', '.otttto...o.', '.oTtTto...o.', '.otttto...o.', '.oTtTto.ooo.', '.otttto.ooo.', 'oooooooo....', 'owwwwwwo....', 'oooooooo....', '............'],
  // A patched-up plush wolf.
  patches: ['.oo......oo.', 'oaao....oaao', 'oaaaooooaaao', 'oabbaaaaaaao', 'oaaoaaaaoaao', 'oaaaaaaaaaao', 'oaaaaccaaaao', 'oapacoocapao', 'oaaaccccaaao', '.oaaaaaaaao.', '..oooooooo..', '............'],
  // A hammer.
  'builders-bench': ['.oooooooooo.', '.osssssssSo.', '.osssssssSo.', '.oooooooooo.', '....owwo....', '....owWo....', '....owwo....', '....owWo....', '....owwo....', '....owWo....', '....oWWo....', '....oooo....'],
  // A treasure chest.
  'swag-lab': ['..oooooooo..', '.owwwwwwwwo.', 'owwwwwwwwwwo', 'oyyyyyyyyyyo', 'oooooyyooooo', 'owwwoyyowwwo', 'owwwwoowwwwo', 'owwwwwwwwwwo', 'oyyyyyyyyyyo', 'owwwwwwwwwwo', 'oooooooooooo', '............'],
}

const props = defineProps<{ name: string }>()
const cells = computed(() => {
  const rows = ICONS[props.name] ?? []
  const out: { x: number; y: number; fill: string }[] = []
  rows.forEach((row, y) =>
    [...row].forEach((ch, x) => {
      const fill = PALETTE[ch]
      if (fill) out.push({ x, y, fill })
    }),
  )
  return out
})
</script>

<template>
  <svg viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true">
    <rect v-for="(c, i) in cells" :key="i" :x="c.x" :y="c.y" width="1" height="1" :fill="c.fill" />
  </svg>
</template>
