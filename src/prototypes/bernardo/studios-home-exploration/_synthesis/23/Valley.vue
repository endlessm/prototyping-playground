<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ frame: number; lit: boolean; home: boolean }>()
// Screen space follows the shape of the trail. The traveler only turns at the fork.
const route = computed(() =>
  props.home
    ? [
        [386, 494],
        [417, 456],
        [417, 414],
        [374, 382],
        [393, 344],
        [451, 312],
        [486, 260],
        [538, 239],
        [560, 218],
      ]
    : [
        [386, 494],
        [417, 456],
        [417, 414],
        [374, 382],
        [393, 344],
        [314, 325],
        [248, 281],
        [219, 238],
        [186, 226],
      ],
)
const person = computed(() => {
  const point = Math.max(0, Math.min(8, props.frame * 8))
  const start = Math.min(7, Math.floor(point))
  const lerp = (ix: number) =>
    route.value[start]![ix]! +
    (route.value[start + 1]![ix]! - route.value[start]![ix]!) * (point - start)
  return (
    'translate(' +
    lerp(0) +
    ' ' +
    lerp(1) +
    ') scale(' +
    (1.04 - point * 0.063) +
    ')'
  )
})
const trees = Array.from({ length: 36 }, (_, i) => ({
  x: i * 21 - 10,
  y: 215 + 12 * Math.sin(i * 0.65) + 10 * Math.cos(i * 0.31),
  size: 0.32 + ((i * 11) % 9) * 0.035,
}))
</script>
<template>
  <svg
    viewBox="0 0 720 514"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    class="valley"
  >
    <defs>
      <linearGradient id="air" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#202050" />
        <stop offset=".27" stop-color="#7060be" />
        <stop offset=".425" stop-color="#ed8c94" />
        <stop offset=".6" stop-color="#ffb96c" />
      </linearGradient>
      <linearGradient id="hills" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#554e9c" />
        <stop offset="1" stop-color="#213266" />
      </linearGradient>
      <radialGradient id="lit">
        <stop stop-color="#fff4af" stop-opacity=".94" />
        <stop offset=".24" stop-color="#ffaf30" stop-opacity=".58" />
        <stop offset="1" stop-color="#ef6c29" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="moon">
        <stop stop-color="#fff2bb" stop-opacity=".5" />
        <stop offset="1" stop-color="#fa9696" stop-opacity="0" />
      </radialGradient>
      <g id="pine">
        <path
          d="M-4 0V-30h8V0zM0-112l-21 46 9-3-18 37 15-6-22 32L0-13 36-6 16-38l15 6-19-36 10 3Z"
        />
      </g>
      <g id="home">
        <path fill="#29224b" d="M-32-44h65V2h-65z" />
        <path fill="#46345c" d="M-32-42 0-66 32-42v37h-64z" />
        <path d="M20-58v-20h11v29" fill="#281d41" />
        <path fill="#281d41" d="M-46-40-3-79 47-40H29L-2-63-31-40Z" />
        <path
          d="M-46-41-4-81l50 40"
          fill="none"
          stroke="#fd9f76"
          stroke-width="4"
        />
        <path fill="#201935" d="M-9 0v-22a9 9 0 0 1 18 0V0" />
        <path fill="#1d1836" d="M-25-30h9v12h-9zM16-30h9v12h-9z" />
      </g>
      <path
        id="trail"
        d="M364 526Q442 453 410 413L380 388Q362 365 393 344L313 325 250 282 218 238 186 226M393 344 451 312 486 260 538 239 560 218"
      />
    </defs>
    <path fill="url(#air)" d="M0 0H720V514H0z" />
    <circle cx="422" cy="122" r="134" fill="url(#moon)" />
    <circle cx="422" cy="122" r="47" fill="#fff1dc" />
    <g fill="#ffe4db">
      <circle
        v-for="i in 57"
        :key="i"
        :cx="(i * 67.72) % 720"
        :cy="(i * i * 23.4) % 153"
        :r="0.65 + (i % 3) * 0.4"
      />
      <path
        d="M291 92l2-10 2 10 7 2-7 2-2 10-2-10-7-2ZM592 45l2-7 2 7 6 2-6 2-2 8-2-8-6-2ZM482 47l1-5 1 5 5 1-5 1-1 4-1-4-5-1Z"
      />
    </g>
    <path
      d="M175 154Q334 50 589 110"
      fill="none"
      stroke="#fff6de"
      stroke-dasharray="1 6"
      stroke-linecap="round"
      stroke-width="1.4"
      opacity=".65"
    />
    <path d="M220 128Q384 41 561 102" stroke="#fff" opacity=".25" fill="none" />
    <path
      fill="#ecb3b7"
      d="M0 212 153 157 211 186 350 120 424 165 493 130 527 161 616 80 720 166v130H0Z"
    />
    <path
      fill="#ae79a9"
      d="M0 216 146 159 198 195 328 148 380 190 477 143 527 172 610 99 720 148v130H0Z"
    />
    <path
      fill="#7057a0"
      d="M0 96 110 150 156 118 239 202 304 163 410 235 527 183 639 122 720 105V280H0Z"
    />
    <g fill="#514989">
      <use
        v-for="t in trees"
        :key="t.x"
        href="#pine"
        :transform="'translate(' + t.x + ' ' + t.y + ')scale(' + t.size + ')'"
      />
    </g>
    <path fill="url(#hills)" d="M0 210Q174 176 393 225T720 189V514H0Z" />
    <path
      fill="#665b9d"
      d="M0 230Q120 189 240 226L390 264 535 227 720 237V278L488 254 394 321 231 232Z"
    />
    <path fill="#39447f" d="M0 308Q96 219 257 296T536 284L720 214V514H0Z" />
    <path fill="#262962" d="M0 325Q96 269 255 338T537 338L720 257V514H0Z" />
    <use
      href="#trail"
      stroke="#262654"
      stroke-width="23"
      opacity=".55"
      fill="none"
    />
    <use
      href="#trail"
      stroke="#8a73ad"
      stroke-width="16"
      fill="none"
      stroke-linejoin="round"
    />
    <path d="M356 521Q446 431 384 394L425 417Q453 457 401 524" fill="#8a73ad" />
    <use href="#home" transform="translate(186 226) scale(.8)" />
    <use href="#home" transform="translate(560 218)" />
    <g fill="#302b60">
      <use href="#pine" transform="translate(133 247) scale(.95)" />
      <use href="#pine" transform="translate(282 243) scale(.62)" />
      <use href="#pine" transform="translate(316 263) scale(.84)" />
      <use href="#pine" transform="translate(614 245) scale(1.15)" />
      <use href="#pine" transform="translate(669 247) scale(1.5)" />
    </g>
    <g fill="#151d45">
      <path
        d="M0 181Q124 294 205 332T335 514H0ZM478 514Q534 345 624 333L720 286V514Z"
      />
      <use href="#pine" transform="translate(15 352) scale(2.5)" />
      <use href="#pine" transform="translate(91 369) scale(2.1)" />
      <use href="#pine" transform="translate(182 385) scale(1.25)" />
      <use href="#pine" transform="translate(243 432) scale(.93)" />
      <use href="#pine" transform="translate(565 422) scale(1.26)" />
      <use href="#pine" transform="translate(665 406) scale(2.1)" />
      <use href="#pine" transform="translate(721 376) scale(2.7)" />
    </g>
    <g fill="#101538">
      <use href="#pine" transform="translate(97 510) scale(2.6)" />
      <use href="#pine" transform="translate(259 530) scale(1.15)" />
      <use href="#pine" transform="translate(594 540) scale(1.8)" />
      <use href="#pine" transform="translate(680 530) scale(3)" />
    </g>
    <g fill="#fecd94">
      <circle
        v-for="i in 24"
        :key="i"
        :cx="(i * 103.72) % 695"
        :cy="295 + ((i * i * 25.4) % 221)"
        :r="0.78 + (i % 3) * 0.38"
      />
    </g>
    <g :opacity="lit ? 1 : 0" class="glow">
      <circle cx="560" cy="199" r="117" fill="url(#lit)" />
      <path
        d="M535 188h9v12h-9zM576 188h9v12h-9zM551 218v-22a9 9 0 0 1 18 0v22"
        fill="#fff6bd"
      />
      <path
        d="M393 344 451 312 486 260 538 239 560 218"
        stroke="#ffe191"
        stroke-width="8"
        fill="none"
        stroke-opacity=".44"
      />
      <g
        v-for="(p, i) in [
          [444, 316],
          [488, 260],
          [535, 239],
        ]"
        :key="i"
        :transform="'translate(' + p.join(' ') + ')'"
      >
        <circle r="38" fill="url(#lit)" />
        <path d="M-3 0v-22h6V0" fill="#291a3c" />
        <rect x="-7" y="-27" width="14" height="15" rx="3" fill="#fff4b0" />
      </g>
    </g>
    <g :transform="person">
      <ellipse cy="-1" rx="15" ry="5" fill="#13102d" opacity=".46" />
      <path
        d="M-6-12V-3M6-12V-3"
        stroke="#191425"
        stroke-width="7"
        stroke-linecap="round"
      />
      <path d="M-8-28Q-8-15-16-8Q0-3 14-8L8-28" fill="#ff7931" />
      <path d="M-12-26-37-35-28-24-30-17-10-22Z" fill="#ef4d24" />
      <circle cy="-34" r="15" fill="#fff4ce" />
      <path d="M-13-33q12-4 26-1a13 12 0 0 1-26 1" fill="#292456" />
      <circle cx="-4" cy="-31" r="2" fill="white" />
      <circle cx="5" cy="-31" r="2" fill="white" />
    </g>
  </svg>
</template>
<style scoped>
.valley {
  display: block;
  width: 100%;
  height: auto;
}
.glow {
  transition: opacity 0.18s ease-out;
}
@media (prefers-reduced-motion: reduce) {
  .glow {
    transition: none;
  }
}
</style>
