<script setup lang="ts">
defineProps<{ scene: 0 | 1 | 2 }>()
const stars = Array.from({ length: 35 }, (_, i) => [
  28 + ((i * 164.3) % 847),
  15 + ((i * i * 42.4) % 250),
  1 + (i % 3) * 0.72,
])
</script>
<template>
  <svg
    viewBox="0 0 860 460"
    xmlns="http://www.w3.org/2000/svg"
    class="paint"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="rb-sky" x1="0" y1="0" x2="0" y2="1">
        <stop :stop-color="scene === 0 ? '#395a7e' : '#594d80'" />
        <stop offset=".75" :stop-color="scene === 0 ? '#93c7d3' : '#f1bbaa'" />
      </linearGradient>
      <linearGradient id="rb-cloth" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#feb94f" />
        <stop offset="1" stop-color="#df512e" />
      </linearGradient>
      <pattern id="rb-grain" width="9" height="9" patternUnits="userSpaceOnUse">
        <path
          d="M2 7 3 6M7 3l1-1"
          stroke="#fff9df"
          stroke-width=".8"
          opacity=".37"
        />
      </pattern>
      <g id="rb-pines">
        <path d="M-4 0v-28h8V0" fill="#392d54" />
        <path
          d="M0-84-19-49l9-3-18 29 13-4-18 25 33-9L34-2 17-27l12 4-17-29 8 3Z"
          fill="#34395a"
        />
        <path
          d="M0-84l-19 35 9-3h10Zm0 20-18 25 18-5ZM0-43l-24 26 24-7Z"
          fill="#ddedf1"
        />
      </g>
      <g id="rb-player">
        <path
          d="M-15 9l-2 11m32-11 2 11"
          stroke="#302842"
          stroke-width="8"
          stroke-linecap="round"
        />
        <path
          d="M-21-12Q-31 6-30 14L0 19 31 12 19-13Z"
          :fill="scene === 2 ? 'url(#rb-cloth)' : '#715f8e'"
        />
        <path
          d="M-8-8 0 11 8-8"
          stroke="#f7d69b"
          stroke-width="2"
          fill="none"
        />
        <circle cy="-18" r="26" :fill="scene === 2 ? '#f59945' : '#685a86'" />
        <path
          d="M-18-19Q-10-41 10-32q12 7 9 18C7 0-12 0-18-19Z"
          fill="#ffdd9e"
        />
        <path
          d="M-14-29-28-44l23 4m18 4 15-10-6 25"
          :fill="scene === 2 ? '#e77741' : '#685a86'"
          stroke="#4e3c61"
          stroke-width="2"
        />
        <path
          d="M-8-20h1m13-1h1"
          stroke="#4b3650"
          stroke-width="4"
          stroke-linecap="round"
        />
      </g>
    </defs>
    <template v-if="scene !== 1">
      <path d="M0 0H860V460H0Z" fill="url(#rb-sky)" />
      <circle v-if="scene === 2" cx="677" cy="113" r="74" fill="#ffe9af" />
      <g fill="#fffaff" opacity=".82">
        <circle
          v-for="([x, y, r], i) in stars"
          :key="i"
          :cx="x"
          :cy="y"
          :r="r"
        />
      </g>
      <path
        d="M0 259 131 145 210 169 319 77 422 198 490 137 564 188 663 110 860 228V460H0Z"
        fill="#7c89ab"
      />
      <path
        d="M174 186 319 77 422 198 344 151 317 166 299 128 274 161 250 150ZM531 194 663 110 770 176 705 147 665 162 635 142 619 163Z"
        fill="#d1e4e9"
      />
      <path
        d="M0 287 136 194 210 240 338 208 492 265 605 208 755 241 860 209V460H0Z"
        fill="#8492b2"
      />
      <path
        d="M0 330Q141 242 342 313T637 287Q752 245 860 278v182H0Z"
        fill="#b5cee0"
      />
      <path
        d="M0 374q125-54 319-33 125 18 242-21 192-55 299 29v111H0Z"
        fill="#dae9ec"
      />
      <path
        d="M171 460q80-54 170-78 89-45 159-39 105 2 178-37l-23 33q-131 65-191 66-82 24-144 55Z"
        fill="#b098af"
      />
      <path
        d="M176 459q119-84 260-96 123-1 215-41"
        fill="none"
        stroke="#f4edee"
        stroke-dasharray="2 10"
        stroke-width="3"
        stroke-linecap="round"
      />
      <use
        v-for="(k, i) in [
          [34, 384, 1.8],
          [150, 332, 1.15],
          [214, 341, 0.92],
          [729, 325, 1],
          [814, 385, 1.65],
          [861, 414, 2.8],
        ]"
        :key="i"
        href="#rb-pines"
        :transform="'translate(' + k[0] + ' ' + k[1] + ') scale(' + k[2] + ')'"
      />
      <g v-if="scene === 2" transform="translate(675 315) scale(1.22)">
        <path d="M-43-20h87v22h-87Z" fill="#47324d" />
        <path d="M-43-29 0-67 44-29v28h-87Z" fill="#705070" />
        <path d="M-54-29-2-76 55-29 39-29 0-63-39-29Z" fill="#ffedcc" />
        <path d="M-27-23h15v17h-15zM15-22h16v16H15Z" fill="#ffbb64" />
        <path d="M-8 0v-21a8 8 0 0 1 16 0v21" fill="#382c48" />
      </g>
      <g
        :transform="
          scene === 0
            ? 'translate(307 365) scale(1.3)'
            : 'translate(533 373) scale(1.2)'
        "
      >
        <use href="#rb-player" />
      </g>
      <path
        v-if="scene === 0"
        d="M89 105q100 48 210 34m47-13q36-3 93-32M120 230q58 36 181 29m451-71q58 10 82 28M626 300q103 8 193 47"
        stroke="#eef6fa"
        stroke-width="2.8"
        fill="none"
        opacity=".83"
        stroke-linecap="round"
      />
    </template>
    <template v-else>
      <path d="M0 0H860V460H0Z" fill="#302947" />
      <circle cx="430" cy="215" r="190" fill="#543d5c" />
      <path d="M0 374q250-95 430-86 220 12 430 86v86H0Z" fill="#654557" />
      <path d="M0 406h860v54H0Z" fill="#4c344a" />
      <path
        d="M283 103h296v25H283zM281 332h299v23H281zM275 94h31v271h-31zM552 94h32v271h-32z"
        fill="#d09a71"
        stroke="#f9c588"
        stroke-width="5"
      />
      <path d="M311 147h239v178H311Z" fill="#4b3149" />
      <g stroke="#ffdb9d" stroke-width="2">
        <path v-for="i in 24" :key="i" :d="'M' + (312 + i * 9) + ' 143v183'" />
      </g>
      <path d="M324 156h217v91H324z" fill="#e8784c" />
      <g stroke="#ffb368" stroke-width="3" opacity=".9">
        <path v-for="i in 10" :key="i" :d="'M324 ' + (157 + i * 8) + 'h217'" />
      </g>
      <path d="M308 276H546l-40 19H344Z" fill="#ffc666" />
      <path
        d="M366 293q29 63 141 33"
        stroke="#e68c5d"
        stroke-width="5"
        fill="none"
        stroke-linecap="round"
      />
      <g transform="translate(616 348) scale(1.1)"><use href="#rb-player" /></g>
      <ellipse cx="245" cy="350" rx="35" ry="8" fill="#453047" />
      <circle cx="245" cy="321" r="27" fill="#f8a957" />
      <path
        d="M224 307l38 22m-40-12 32 21m-18-40 27 23"
        stroke="#a96060"
        stroke-width="2.6"
      />
      <path
        d="M135 262q0-58 35-58t35 58v48h-70zM698 235q0-72 33-72t33 72v56h-66z"
        fill="#efae72"
        opacity=".3"
      />
      <g fill="#fff0be">
        <circle
          v-for="([x, y, r], i) in stars.slice(0, 16)"
          :key="i"
          :cx="x"
          :cy="y"
          :r="r"
        />
      </g>
    </template>
    <path d="M0 0H860V460H0Z" fill="url(#rb-grain)" />
  </svg>
</template>
<style scoped>
.paint {
  display: block;
  width: 100%;
  height: auto;
}
</style>
