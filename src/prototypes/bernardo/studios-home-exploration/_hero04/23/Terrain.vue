<script setup lang="ts">
import { computed } from 'vue'
import { path, tileX, tileY } from './routes'
const props = defineProps<{
  span: number
  door: number
  frame: number
  pass: boolean
}>()
const tiles = Array.from({ length: 20 }, (_, n) => ({
  i: n % 4,
  j: Math.floor(n / 4),
})).sort((a, b) => a.i + a.j - b.i - b.j)
const trace = computed(() => path(props.span, props.door, props.pass))
const route = computed(() =>
  trace.value.map(([i, j]) => [tileX(i, j), tileY(i, j)].join(',')).join(' '),
)
const position = computed(() => {
  const cursor = Math.max(
    0,
    Math.min(trace.value.length - 1, (trace.value.length - 1) * props.frame),
  )
  const n = Math.min(trace.value.length - 2, Math.floor(cursor))
  const a = trace.value[n]!
  const v = trace.value[n + 1]!
  const mix = (u: number, z: number) => u + (z - u) * (cursor - n)
  const dx = mix(tileX(...a), tileX(...v))
  const dy = mix(tileY(...a), tileY(...v))
  const jump =
    props.span === 1 && n === 1 ? 20 * Math.sin(Math.PI * (cursor - n)) : 0
  return 'translate(' + dx + ' ' + (dy - jump) + ')'
})
</script>
<template>
  <svg
    class="terrain"
    viewBox="0 0 940 560"
    role="img"
    aria-label="Practice world with a route across a canyon to a daylight gate"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="r4-sky" x2="0" y2="1">
        <stop stop-color="#383466" />
        <stop offset=".5" stop-color="#7065a4" />
        <stop offset="1" stop-color="#f29f94" />
      </linearGradient>
      <linearGradient id="r4-stone" x2=".8" y2="1">
        <stop stop-color="#a389b5" />
        <stop offset="1" stop-color="#6e608e" />
      </linearGradient>
      <linearGradient id="r4-sunray" x2=".2" y2="1">
        <stop stop-color="#fff4bb" stop-opacity=".66" />
        <stop offset="1" stop-color="#ffaf70" stop-opacity="0" />
      </linearGradient>
      <radialGradient id="r4-haze">
        <stop stop-color="#ffeead" stop-opacity=".87" />
        <stop offset="1" stop-color="#ffb68e" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="r4-moss">
        <stop stop-color="#bdcbbe" />
        <stop offset="1" stop-color="#78938e" />
      </radialGradient>
    </defs>
    <path d="M0 0h940v560H0z" fill="url(#r4-sky)" />
    <circle cx="527" cy="129" r="217" fill="url(#r4-haze)" />
    <circle cx="527" cy="129" r="79" fill="#ffd9a9" />
    <path
      d="M625 0 545 0 244 426 406 416ZM785 0 701 0 478 392 572 416"
      fill="url(#r4-sunray)"
    />
    <path
      d="M0 314 108 248 168 254 293 183 336 230 459 212 520 248 665 183 711 215 791 164 940 236v324H0z"
      fill="#b192af"
    />
    <path
      d="M0 342l157-57 75 19 173-55 101 24 179-65 99 41 156-13v324H0Z"
      fill="#8e789f"
    />
    <path
      d="M0 398l174-85 100 27 96-17 114 23 134-49 114 14 208-56v305H0Z"
      fill="#595582"
    />
    <path
      d="M0 395Q216 520 364 404T631 372Q808 357 940 415v145H0Z"
      fill="#433e6b"
    />
    <path
      d="M0 0h290l-82 44-75 101-18 87-115 155ZM940 0H747l60 81 21 85 112 74Z"
      fill="#272347"
    />
    <path
      d="M0 94l196-71-3 32-69 85-12 49-112 47zm940-48L820 53l36 50 11 33 73 26"
      fill="#332953"
    />
    <path
      d="M0 513l162-60 59 29 92 78H0ZM726 560l58-68 156-83v151Z"
      fill="#29254a"
    />
    <g opacity=".45" fill="#ffe6b3">
      <circle
        v-for="i in 28"
        :key="i"
        :cx="72 + ((i * 29) % 815)"
        :cy="44 + ((i * i * 27) % 389)"
        :r="1 + (i % 3) * 0.4"
      />
    </g>
    <g
      v-for="{ i, j } in tiles"
      :key="i + '-' + j"
      :transform="'translate(' + tileX(i, j) + ' ' + tileY(i, j) + ')'"
    >
      <template v-if="!(i === 2 && j === 3 && span === 1)">
        <path d="M-65 0 0 35 65 0v37L0 72l-65-35Z" fill="#40345e" />
        <path d="M0 35 65 0v37L0 72Z" fill="#573f64" />
        <path
          d="M-65 0 0-35 65 0 0 35Z"
          :fill="(i + j) % 3 === 0 ? 'url(#r4-moss)' : 'url(#r4-stone)'"
          stroke="#3c3155"
          stroke-width="2"
        />
        <path
          d="M-54 0 0 29 54 0M0 37l65-37"
          stroke="#bba3ba"
          stroke-opacity=".48"
          fill="none"
        />
      </template>
      <template v-if="(i === 3 && j === 3) || (i === 2 && j === 2)">
        <path
          v-if="span === 0"
          d="M-26-11l15-8 43 25-14 8z"
          fill="#dc9963"
          stroke="#674046"
          stroke-width="3"
        />
        <path
          v-else
          d="M-29-2 0-18 29-2v6l-29 16-29-16z"
          fill="#7c4cd2"
          stroke="#4e3281"
          stroke-width="3"
        />
        <path
          v-if="span === 1"
          d="m-12 3 12-11 12 11"
          stroke="#fff5ce"
          stroke-width="3"
          stroke-linecap="round"
          fill="none"
        />
      </template>
      <template v-if="i === 1 && j === 2 && door === 0">
        <path
          fill="#ffcf78"
          stroke="#734c43"
          stroke-width="3"
          d="M-4-23a7 7 0 1 0 8 9v16h7v-4h-3v-5h-4v-7a7 7 0 0 0-8-9Z"
        />
      </template>
    </g>
    <g :transform="'translate(' + tileX(0, 0) + ' ' + tileY(0, 0) + ')'">
      <path d="M-32-55 0-75 39-55 0-34Z" fill="#c7a38b" />
      <path d="M-32-55 0-34v49L-32-4Z" fill="#685366" />
      <path d="M0-34 39-55v51L0 15Z" fill="#8c6a78" />
      <path d="M4-31 15-37 16 6 4 13ZM26-43l10-5v43l-10 6Z" fill="#664b5f" />
      <path
        d="M14-21q3-18 13-16l3 38-16 10Z"
        :fill="pass ? '#ffeaad' : '#423851'"
      />
      <circle
        v-if="pass"
        cx="21"
        cy="-14"
        r="64"
        fill="url(#r4-haze)"
        opacity=".6"
      />
    </g>
    <polyline
      :points="route"
      stroke="#32294b"
      stroke-opacity=".65"
      stroke-width="10"
      fill="none"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <polyline
      :points="route"
      :stroke="pass ? '#ffd484' : '#ffe5bc'"
      stroke-width="4"
      fill="none"
      stroke-dasharray="2 9"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <g :transform="position">
      <ellipse cx="0" cy="2" rx="21" ry="8" fill="#251840" opacity=".35" />
      <path d="M-18-29 1-38l23 13-23 15-19-12Z" fill="#ffe5ab" />
      <path d="M-18-29 1-19v22l-19-11Z" fill="#e67943" />
      <path d="M1-19 24-32v19L1 3Z" fill="#ffb367" />
      <path
        d="M-20-31-25-47l14 9m28 6 9-17-15 7"
        fill="#fff0ca"
        stroke="#482b4b"
        stroke-width="2"
      />
      <path
        d="M-9-22h3m13 1 6-4"
        stroke="#45304d"
        stroke-width="4"
        stroke-linecap="round"
      />
      <path
        d="M-11-7-14 2 3 10l16-10-1-9"
        fill="none"
        stroke="#493051"
        stroke-width="4"
        stroke-linecap="round"
      />
    </g>
  </svg>
</template>
<style scoped>
.terrain {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}
</style>
