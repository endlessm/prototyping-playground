<script setup lang="ts">
import SafeArtwork from '../../_hero04/shared/SafeArtwork.vue'
defineProps<{ art?: string; label: string; index: number; marked: boolean }>()
</script>
<template>
  <svg aria-hidden="true" viewBox="0 0 200 181" class="land">
    <defs>
      <radialGradient v-if="index === 0" id="cream-glow">
        <stop stop-color="#fff9dc" />
        <stop offset="1" stop-color="#fff9dc" stop-opacity="0" />
      </radialGradient>
      <path
        :id="'shoal' + index"
        d="M13 99Q20 80 44 81Q43 64 69 67Q91 60 117 65Q126 56 144 70Q168 67 174 85Q209 102 181 122Q173 141 142 137Q127 153 93 144Q59 151 46 138Q23 138 21 121Q5 114 13 99Z"
      />
      <g :id="'pine' + index">
        <ellipse cx="3" cy="4" rx="10" ry="4" fill="#236b55" opacity=".25" />
        <path fill="#375747" d="M-1 4V-9H1V5Z" />
        <path fill="#438963" d="M0-23L-6-11H-4L-9-3Q0 0 9-3L4-11H6Z" />
        <path fill="#2c6b59" d="M0-23V-2L9-3L4-11H6Z" />
      </g>
    </defs>
    <use
      :href="'#shoal' + index"
      x="1"
      y="5"
      fill="#5cbbb7"
      stroke="#afe6da"
      stroke-width="14"
      opacity=".65"
    />
    <use
      :href="'#shoal' + index"
      x="0"
      y="3"
      fill="#18787a"
      stroke="#fcfde5"
      stroke-width="5"
    />
    <use :href="'#shoal' + index" y="6" fill="#dfb279" />
    <use :href="'#shoal' + index" fill="#fff9dc" />
    <ellipse cx="100" cy="75" rx="58" ry="53" fill="url(#cream-glow)" />
    <use :href="'#pine' + index" x="30" y="98" />
    <use :href="'#pine' + index" x="44" y="105" />
    <use :href="'#pine' + index" x="158" y="103" />
    <path
      d="M21 111l8-2m13 7 9 1m107-4 9-3m1 8 6-1m-34 8h7"
      fill="none"
      stroke="#eac88e"
      stroke-width="3"
      stroke-linecap="round"
    />
  </svg>
  <SafeArtwork class="figure" :src="art" ratio="1" />
  <span class="name"
    >{{ label }}<UIcon v-if="marked" name="i-lucide-check" aria-hidden="true"
  /></span>
</template>
<style scoped>
.land,
.name,
.figure {
  position: absolute;
}
.land {
  inset: 0;
  width: 100%;
  height: 100%;
}
.figure {
  --art-matte: transparent;
  --art-fit: contain;
  width: 59%;
  left: 20.5%;
  top: 5%;
  mix-blend-mode: multiply;
  filter: saturate(1.3) contrast(1.06);
  transition: transform 0.2s var(--ease-out);
}
.name {
  bottom: 8%;
  left: 50%;
  transform: translateX(-50%);
  display: inline-flex;
  white-space: nowrap;
  align-items: center;
  gap: 0.3em;
  font-weight: 800;
  font-size: clamp(0.875rem, 1.45cqw, 1.25rem);
  line-height: 1.2;
  background: #fffae9;
  color: #153a43;
  border: 2px solid;
  border-radius: 0.35em;
  padding: 0.25em 0.75em;
  box-shadow: 0 3px #143d48;
}
button[aria-pressed='true'] .name {
  color: white;
  background: #143d48;
  border-color: #143d48;
  box-shadow: 0 3px #f9bc50;
}
button[aria-pressed='true'] .figure {
  transform: translateY(-7%) scale(1.17);
}
@media (hover: hover) and (pointer: fine) {
  button:hover .figure {
    transform: translateY(-8%) scale(1.12);
  }
}
button:active .figure {
  transform: scale(0.97);
}
@media (prefers-reduced-motion: reduce) {
  .figure {
    transition: none;
  }
}
</style>
