<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import Action from '../_kit2/Action.vue'
import Paper from '../_kit2/Paper.vue'
import { useSection } from '../_kit/motion'
import { links } from '../_kit/tokens'
import PartnerLogo from './PartnerLogo.vue'
import { mixed } from './partners'
import { fold } from './r2-fold'

// v06's board: places on one butter sheet. The place that turns next lies on a lighter sheet with one corner already
// folded back; after a rest the sheet folds over from that corner like origami paper, showing its yellow underside,
// and the next partner lies under it, so all 23 pass by. One place at a time. Pointing at the board or focusing in it
// holds it, and it stops off screen. "See all 23 partners" lays every partner out at once, as reduced motion does.
const { running, reduced } = useSection()
const expanded = ref(false)
const all = computed(() => reduced.value || expanded.value)

// Twelve places hold partners (eight on a phone); the other eleven wait their turn.
const shown = ref(mixed.slice(0, 12).map((_, index) => index))
const waiting = mixed.slice(12).map((_, index) => index + 12)

const places = ref<HTMLElement[]>([])
const turning = ref<{ place: number; next: number; f: number; width: number; height: number } | null>(null)
const geometry = computed(() =>
  turning.value ? fold(turning.value.width, turning.value.height, turning.value.f) : null,
)

// The next sheet rests with its corner turned for 2.8 s, then turns over in 1 s.
const restMs = 2800
const turnMs = 1000
let frame = 0
let at = 0
let moving = false
let held = false
let ear = 40
const recent: number[] = []

// Chooses the next place to turn and folds its corner: only places on screen at this width, never one of the last
// four that turned.
const pick = (now: number) => {
  const open = places.value
    .map((place, index) => ({ place, index }))
    .filter(({ place, index }) => place.offsetParent !== null && !recent.includes(index))
  const choice = open[Math.floor(Math.random() * open.length)]
  if (!choice || !waiting.length) return
  recent.push(choice.index)
  if (recent.length > 4) recent.shift()
  ear = choice.place.offsetWidth < 240 ? 36 : 52
  turning.value = {
    place: choice.index,
    next: waiting.shift()!,
    f: ear,
    width: choice.place.offsetWidth,
    height: choice.place.offsetHeight,
  }
  moving = false
  at = now
}

const tick = (now: number) => {
  const turn = turning.value
  if (!turn) pick(now)
  else if (!moving) {
    // Held, the rest starts again.
    if (held) at = now
    else if (now - at >= restMs) {
      moving = true
      at = now
    }
  } else {
    const t = Math.min(1, (now - at) / turnMs)
    const eased = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2
    turn.f = ear + eased * (turn.width + turn.height - ear)
    if (t >= 1) {
      waiting.push(shown.value[turn.place]!)
      shown.value[turn.place] = turn.next
      turning.value = null
    }
  }
  frame = requestAnimationFrame(tick)
}

watch(
  [running, all],
  ([on, still]) => {
    cancelAnimationFrame(frame)
    if (on && !still) frame = requestAnimationFrame(tick)
  },
  { immediate: true },
)
onBeforeUnmount(() => cancelAnimationFrame(frame))

// Every logo is fetched up front, so a partner never arrives under a fold as an empty place.
onMounted(() => mixed.forEach((partner) => (new Image().src = partner.logo)))

const hold = (value: boolean) => (held = value)
const leave = (event: FocusEvent) => {
  if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node)) hold(false)
}
</script>

<template>
  <div class="pa6-wrap" @focusin="hold(true)" @focusout="leave">
    <ul class="pa6-sr" aria-label="Partners">
      <li v-for="partner in mixed" :key="partner.name">{{ partner.name }}</li>
    </ul>
    <Paper
      id="pa6-board"
      color="butter"
      corner="none"
      class="pa6-board"
      aria-hidden="true"
      @pointerenter="(event: PointerEvent) => event.pointerType === 'mouse' && hold(true)"
      @pointerleave="hold(false)"
    >
      <ul v-if="all" class="pa6-places pa6-all">
        <li v-for="partner in mixed" :key="partner.name" class="pa6-place">
          <div class="pa6-face"><PartnerLogo :partner="partner" decorative /></div>
        </li>
      </ul>
      <ul v-else class="pa6-places pa6-turning">
        <li
          v-for="(partner, index) in shown"
          :key="index"
          :ref="(el) => el && (places[index] = el as HTMLElement)"
          class="pa6-place"
        >
          <div v-if="turning?.place === index" class="pa6-face">
            <PartnerLogo :partner="mixed[turning.next]!" decorative />
          </div>
          <div
            class="pa6-face"
            :class="{ 'pa6-lit': turning?.place === index }"
            :style="turning?.place === index ? { clipPath: geometry?.rest } : undefined"
          >
            <PartnerLogo :partner="mixed[partner]!" decorative />
          </div>
          <div v-if="turning?.place === index" class="pa6-flap" :style="{ clipPath: geometry?.flap }" />
        </li>
      </ul>
    </Paper>
    <div class="pa6-links">
      <Action
        v-if="!reduced"
        :label="expanded ? 'Show fewer partners' : 'See all 23 partners'"
        kind="link"
        size="md"
        class="pa6-link"
        aria-controls="pa6-board"
        :aria-expanded="expanded"
        @click="expanded = !expanded"
      />
      <Action label="Become a partner" kind="link" size="md" :href="links.partners" class="pa6-link pa6-join" />
    </div>
  </div>
</template>

<style scoped>
.pa6-wrap {
  margin-top: 32px;
}

.pa6-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* The places sit inside the sheet's margin, so the hairlines between rows stop short of its edges. No lines
   between columns: the board reads as a sheet, not a table. */
.pa6-places {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;
  padding: 0 16px;
  list-style: none;
}

.pa6-place {
  position: relative;
  height: 100px;
  overflow: hidden;
  border-top: 1px solid #17181c14;
}

.pa6-places > .pa6-place:nth-child(-n + 2) {
  border-top-color: transparent;
}

/* A phone shows eight places. */
.pa6-turning > .pa6-place:nth-child(n + 9) {
  display: none;
}

.pa6-face {
  --logo-base: 42px;
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 14px;
  background: #fff2c7;
  color: #17181c;
}

/* The sheet that turns next: a slightly lighter paper laid on the board. */
.pa6-lit {
  background: #fff6d8;
}

/* Its underside, turned over onto it. */
.pa6-flap {
  position: absolute;
  inset: 0;
  background: #f5c02c;
}

.pa6-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 4px 24px;
  margin-top: 12px;
}

.pa6-link {
  border-radius: 8px;
  font-size: 15px;
}

.pa6-join {
  margin-left: auto;
}

/* Every partner at once. */
.pa6-all {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.pa6-all > .pa6-place {
  height: 88px;
}

.pa6-all > .pa6-place:nth-child(-n + 3) {
  border-top-color: transparent;
}

.pa6-all .pa6-face {
  --logo-base: 30px;
  padding: 12px;
}

@container kit-section (min-width: 640px) {
  .pa6-wrap {
    margin-top: 40px;
  }

  .pa6-places {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    padding: 0 24px;
  }

  .pa6-turning > .pa6-place:nth-child(n + 9) {
    display: block;
  }

  .pa6-places > .pa6-place:nth-child(3) {
    border-top-color: transparent;
  }

  .pa6-place {
    height: 128px;
  }

  .pa6-face {
    --logo-base: 52px;
    padding: 20px;
  }

  .pa6-links {
    margin-top: 16px;
  }

  .pa6-link {
    font-size: 16px;
  }

  .pa6-all {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .pa6-all > .pa6-place {
    height: 112px;
  }

  .pa6-all > .pa6-place:nth-child(4) {
    border-top-color: transparent;
  }

  .pa6-all .pa6-face {
    --logo-base: 38px;
  }
}

@container kit-section (min-width: 1024px) {
  .pa6-places {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .pa6-places > .pa6-place:nth-child(4) {
    border-top-color: transparent;
  }

  .pa6-place {
    height: 132px;
  }

  /* Both links start at the left, under the board, so neither sits stranded at the far edge. */
  .pa6-links {
    justify-content: flex-start;
    gap: 4px 32px;
    margin-top: 24px;
  }

  .pa6-join {
    margin-left: 0;
  }

  .pa6-face {
    --logo-base: 70px;
    padding: 24px;
  }

  .pa6-all {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }

  .pa6-all > .pa6-place:nth-child(-n + 6) {
    border-top-color: transparent;
  }

  .pa6-all > .pa6-place {
    height: 120px;
  }

  .pa6-all .pa6-face {
    --logo-base: 44px;
  }
}
</style>
