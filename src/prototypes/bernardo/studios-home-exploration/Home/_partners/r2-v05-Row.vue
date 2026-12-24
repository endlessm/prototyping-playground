<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useSection } from '../_kit/motion'
import PartnerLogo from './PartnerLogo.vue'
import type { Partner } from './partners'
import { useLane } from './r2-useLane'

// One of v05's three rows: the kind's name stands still at the left and its logos drift past beside it, out to the
// section's right edge (on a phone the name sits above a lane from edge to edge). Pointing at the row or focusing it
// stops it; it can be dragged, and the arrow keys move it by one logo. Under reduced motion the logos sit still and
// wrap.
const props = withDefaults(
  defineProps<{ label: string; partners: Partner[]; speed: number; inset?: number; phoneInset?: number }>(),
  { inset: 32, phoneInset: 20 },
)

const { running, reduced } = useSection()
const viewport = ref<HTMLElement>()
const track = ref<HTMLElement>()
const group = ref<HTMLElement>()

// The row opens with its first logo whole, `inset` px inside the lane (`phoneInset` on a phone). The spread of a
// short row is worked out first, since it moves the first logo.
const start = (width: number) => {
  const item = group.value?.querySelector<HTMLElement>('.pa5-item')
  if (!item) return 0
  fit()
  const pad = Math.max(parseFloat(getComputedStyle(item).paddingLeft), spread.value ?? 0)
  return pad - ((viewport.value?.closest('.kit-section')?.clientWidth ?? width) < 640 ? props.phoneInset : props.inset)
}

// It rests two seconds the first time it comes on screen, so it opens on its first logo.
const lane = useLane({ viewport, track, group, speed: props.speed, running, start, drag: true, wake: 2000 })

// A short row spreads its logos into wider slots, up to a 120px gap, so it shows as few repeats as it can without
// looking empty.
const spread = ref<number>()
let observer: ResizeObserver | undefined
function fit() {
  if (!viewport.value || !group.value) return
  const logos = [...group.value.querySelectorAll<HTMLElement>('.partner-logo')]
  const ink = logos.reduce((sum, logo) => sum + logo.offsetWidth, 0)
  const room = (viewport.value.clientWidth + 120 - ink) / (2 * Math.max(1, logos.length))
  spread.value = Math.round(Math.min(60, room))
}
onMounted(() => {
  observer = new ResizeObserver(fit)
  if (viewport.value) observer.observe(viewport.value)
  fit()
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div class="pa5-row">
    <p class="pa5-kind">{{ label }}</p>
    <ul v-if="reduced" class="pa5-still" :aria-label="label">
      <li v-for="partner in partners" :key="partner.name">
        <PartnerLogo :partner="partner" />
      </li>
    </ul>
    <div
      v-else
      ref="viewport"
      class="pa5-lane"
      role="group"
      :aria-label="`${label}. Arrow keys move the row.`"
      tabindex="0"
      :style="spread ? { '--pa5-spread': `${spread}px` } : undefined"
      v-on="lane.on"
    >
      <div ref="track" class="pa5-track">
        <ul
          v-for="copy in lane.copies.value"
          :key="copy"
          :ref="copy === 1 ? (el) => (group = el as HTMLElement) : undefined"
          class="pa5-group"
          :aria-hidden="copy > 1 ? 'true' : undefined"
        >
          <li v-for="partner in partners" :key="partner.name" class="pa5-item">
            <PartnerLogo :partner="partner" :decorative="copy > 1" />
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Phone: the name sits on its own line above a lane that runs from edge to edge. */
.pa5-row {
  display: grid;
  border-top: 1px solid #ffffff3d;
}

.pa5-kind {
  margin: 0;
  padding: 20px var(--kit-gutter) 0;
  color: #fff;
  font-size: 18px;
  font-weight: 500;
  line-height: 24px;
}

.pa5-lane {
  min-width: 0;
  overflow: clip;
  outline: none;
  cursor: grab;
  touch-action: pan-y;
  user-select: none;
}

.pa5-lane:active {
  cursor: grabbing;
}

.pa5-lane:focus-visible {
  outline: 2px solid #fff;
  outline-offset: -4px;
  border-radius: 8px;
}

.pa5-track {
  position: relative;
  display: flex;
  width: max-content;
  will-change: transform;
}

.pa5-group {
  display: flex;
  align-items: center;
  margin: 0;
  padding: 0;
  list-style: none;
}

/* The gap between two logos is twice an item's side padding: 40px on a phone, 72px wider, more in a short row. */
.pa5-item {
  --logo-base: 42px;
  display: grid;
  height: 96px;
  place-items: center;
  padding-inline: max(20px, var(--pa5-spread, 0px));
  color: #fff;
}

.pa5-still {
  --logo-base: 36px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px 40px;
  margin: 0;
  padding: 20px var(--kit-gutter) 28px;
  color: #fff;
  list-style: none;
}

/* Wider: the name keeps a still column at the content's left edge, centred on its row; the lane runs from that
   column to the section's right edge. */
@container kit-section (min-width: 640px) {
  .pa5-row {
    grid-template-columns: 200px minmax(0, 1fr);
    align-items: center;
  }

  .pa5-kind {
    padding: 0 24px 0 0;
    font-size: 20px;
  }

  .pa5-item {
    --logo-base: 50px;
    height: 120px;
    padding-inline: max(36px, var(--pa5-spread, 0px));
  }

  .pa5-still {
    --logo-base: 44px;
    gap: 32px 72px;
    padding: 32px var(--kit-gutter) 32px 32px;
  }
}

@container kit-section (min-width: 1024px) {
  .pa5-row {
    grid-template-columns: 264px minmax(0, 1fr);
  }

  .pa5-item {
    --logo-base: 58px;
    height: 112px;
  }

  .pa5-still {
    --logo-base: 52px;
  }
}
</style>
