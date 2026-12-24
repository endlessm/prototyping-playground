<script setup lang="ts">
import KitAction from '../_kit/KitAction.vue'
import { requests, type RequestKind } from './content'
import thrower from './art/thrower.png'

// Contribute as text: one plain sentence for each kind of request, set large, each on a strip that runs on past the
// page's edge. A small empty outline at the strip's end is the piece the request is missing, as in the scene of
// Centre stage. Paid work shows its amount and 18+, with what younger learners earn beside it.
const kinds: Record<RequestKind, { accent: string; ink: string; soft: string; ghost: string }> = {
  bounty: { accent: '#f59e0b', ink: '#b45309', soft: '#fffbeb', ghost: 'i-lucide-music' },
  challenge: { accent: '#14b8a6', ink: '#0f766e', soft: '#f0fdfa', ghost: 'i-lucide-house' },
  help: { accent: '#8b5cf6', ink: '#6d28d9', soft: '#f5f3ff', ghost: '' },
}
const look = (kind: RequestKind) => ({
  '--hcs-accent': kinds[kind].accent,
  '--hcs-ink': kinds[kind].ink,
  '--hcs-soft': kinds[kind].soft,
})
</script>

<template>
  <div class="hcs-place">
    <ul class="hcs-list" aria-label="Open requests">
      <li v-for="(request, i) in requests" :key="request.kind" class="hcs-strip" :class="`hcs-${i}`" :style="look(request.kind)">
        <div class="hcs-text">
          <p class="hcs-kind">
            <UIcon :name="request.icon" class="hcs-kind-icon" aria-hidden="true" />{{ request.label }}
            <template v-if="request.paid">
              <span class="hcs-amount">{{ request.paid.amount }}</span>
              <span class="hcs-age">{{ request.paid.ages }}</span>
            </template>
            <span v-else-if="request.kind === 'challenge'" class="hcs-when">{{ request.detail }}</span>
          </p>
          <p class="hcs-sentence">{{ request.sentence }}</p>
          <p class="hcs-foot">
            <span class="hcs-earn">
              <UIcon name="i-lucide-sparkles" class="hcs-earn-icon" aria-hidden="true" />{{ request.earn }}
            </span>
            <KitAction
              class="hcs-go"
              kind="link"
              size="md"
              :label="request.action.label"
              :href="request.action.href"
              :trailing-icon="request.action.href ? undefined : 'i-lucide-arrow-right'"
            />
          </p>
        </div>
        <span class="hcs-piece" aria-hidden="true">
          <UIcon v-if="kinds[request.kind].ghost" :name="kinds[request.kind].ghost" class="hcs-ghost" />
          <img v-else class="hcs-shadow" :src="thrower" alt="" draggable="false" />
        </span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.hcs-place {
  container: hero-sentences / inline-size;
  width: 100%;
  text-align: left;
}

.hcs-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin: 0;
  padding: 0;
  list-style: none;
}

/* A strip runs past the page's edge by --hero-bleed (square at that end, --hero-bleed-radius); its words keep the
   room the list measured. With no bleed it is a whole card. */
.hcs-strip {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  margin-right: calc(-1 * var(--hero-bleed, 0px));
  padding: 18px calc(18px + var(--hero-bleed, 0px)) 16px 22px;
  border-radius: var(--kit-radius-lg, 20px) var(--hero-bleed-radius, var(--kit-radius-lg, 20px))
    var(--hero-bleed-radius, var(--kit-radius-lg, 20px)) var(--kit-radius-lg, 20px);
  background: #fff;
  box-shadow:
    inset 5px 0 0 var(--hcs-accent),
    0 22px 50px #0f172a17,
    0 3px 8px #0f172a0d;
}

.hcs-kind {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: 0;
  color: var(--hcs-ink);
  font-size: 13px;
  font-weight: 700;
}

.hcs-kind-icon {
  width: 16px;
  height: 16px;
}

.hcs-amount {
  margin-left: 4px;
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-size: 18px;
  font-weight: 800;
}

.hcs-age,
.hcs-when {
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
}

.hcs-age {
  background: var(--ui-text-highlighted);
  color: #fff;
}

.hcs-when {
  background: var(--hcs-soft);
  color: var(--hcs-ink);
}

.hcs-sentence {
  margin: 8px 0 0;
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-size: 22px;
  font-weight: 800;
  line-height: 1.22;
  letter-spacing: -0.01em;
  text-wrap: balance;
}

.hcs-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 16px;
  margin: 10px 0 0;
}

.hcs-earn {
  display: inline-flex;
  align-items: flex-start;
  gap: 6px;
  color: var(--ui-text-toned);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
}

.hcs-earn-icon {
  flex: none;
  width: 14px;
  height: 14px;
  margin-top: 2px;
  color: var(--hcs-ink);
}

.hcs-go {
  min-height: 44px;
  color: var(--hcs-ink);
  font-weight: 600;
}

/* The missing piece: a dashed outline in the kind's colour, as in the scene. */
.hcs-piece {
  display: none;
  place-items: center;
  width: 84px;
  height: 84px;
  border: 3px dashed var(--hcs-ink);
  border-radius: var(--kit-radius-md, 12px);
  background: var(--hcs-soft);
}

.hcs-ghost {
  width: 34px;
  height: 34px;
  color: var(--hcs-ink);
  opacity: 0.5;
}

.hcs-shadow {
  width: 34px;
  filter: brightness(0);
  image-rendering: pixelated;
  opacity: 0.18;
}

/* Room for the piece beside the words, and the strips step in one after another. */
@container hero-sentences (min-width: 560px) {
  .hcs-strip {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 24px;
    align-items: center;
    padding: 22px calc(28px + var(--hero-bleed, 0px)) 18px 30px;
  }

  .hcs-piece {
    display: grid;
  }

  .hcs-sentence {
    font-size: 28px;
  }

  .hcs-1 {
    margin-left: 28px;
  }

  .hcs-2 {
    margin-left: 56px;
  }
}

@container hero-sentences (min-width: 800px) {
  .hcs-list {
    gap: 18px;
  }

  .hcs-sentence {
    font-size: 32px;
  }
}
</style>
