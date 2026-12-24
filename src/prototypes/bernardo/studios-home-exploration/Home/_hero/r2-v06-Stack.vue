<script setup lang="ts">
import { computed, ref } from 'vue'
import Paper from '../_kit2/Paper.vue'
import type { PaperId } from '../_kit2/tokens'
import { requests } from './content'
import { requestNotes } from './r2-copy'

// v06's Contribute: three requests as sheets lying on each other, words only. The one in front is read; pressing
// the edge of one behind brings it to the front.
const colours: Record<string, PaperId> = { bounty: 'butter', challenge: 'cobalt', help: 'berry' }
const order = ref(['help', 'challenge', 'bounty'])
const sheets = computed(() => order.value.map((kind) => requests.find((r) => r.kind === kind)!))

function front(kind: string) {
  order.value = [...order.value.filter((k) => k !== kind), kind]
}
</script>

<template>
  <div class="r6s">
    <ul class="r6s-pile">
      <li
        v-for="r in requests"
        :key="r.kind"
        class="r6s-item"
        :style="{ '--r6s-at': order.indexOf(r.kind), zIndex: order.indexOf(r.kind) + 1 }"
      >
        <Paper
          :color="colours[r.kind]"
          corner="tr"
          :fold="36"
          class="r6s-sheet"
          :class="{ 'r6s-back': order.indexOf(r.kind) < order.length - 1 }"
        >
          <button
            v-if="order.indexOf(r.kind) < order.length - 1"
            type="button"
            class="r6s-edge"
            :aria-label="`Bring ${r.label.toLowerCase()} to the front`"
            @click="front(r.kind)"
          />
          <span class="r6s-kind">{{ r.label }}</span>
          <span class="r6s-title">{{ r.title }}</span>
          <span class="r6s-note">{{ requestNotes[r.kind] }}</span>
          <a
            v-if="r.action.href"
            :href="r.action.href"
            target="_blank"
            rel="noopener"
            class="r6s-go"
            :tabindex="order.indexOf(r.kind) === order.length - 1 ? 0 : -1"
          >
            {{ r.action.label }}<UIcon name="i-lucide-arrow-up-right" class="r6s-icon" aria-hidden="true" />
          </a>
          <button
            v-else
            type="button"
            class="r6s-go"
            :tabindex="order.indexOf(r.kind) === order.length - 1 ? 0 : -1"
          >
            {{ r.action.label }}
          </button>
        </Paper>
      </li>
    </ul>
    <p class="r6s-said" aria-live="polite">{{ sheets.at(-1)!.label }}: {{ sheets.at(-1)!.title }}</p>
  </div>
</template>

<style scoped>
.r6s {
  --r6s-w: 268px;
  --r6s-h: 232px;
  --r6s-dx: 22px;
  --r6s-dy: 44px;
  display: grid;
  place-items: center;
  height: 100%;
  padding: 24px 0;
}

.r6s-pile {
  position: relative;
  width: calc(var(--r6s-w) + 2 * var(--r6s-dx));
  height: calc(var(--r6s-h) + 2 * var(--r6s-dy));
  margin: 0;
  padding: 0;
  list-style: none;
}

.r6s-item {
  position: absolute;
  top: 0;
  left: 0;
  width: var(--r6s-w);
  height: var(--r6s-h);
  transform: translate(calc(var(--r6s-at) * var(--r6s-dx)), calc(var(--r6s-at) * var(--r6s-dy)));
  filter: drop-shadow(0 12px 16px #145a2926);
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.r6s-sheet {
  display: grid;
  grid-template-rows: auto 1fr auto auto;
  gap: 8px;
  height: 100%;
  padding: 16px 44px 14px 20px;
}

.r6s-edge {
  position: absolute;
  inset: 0;
  z-index: 3;
  border-radius: 8px;
  cursor: pointer;
}

/* A sheet behind shows only its kind along its top edge; its words come back when it comes to the front. */
.r6s-title,
.r6s-note,
.r6s-go {
  transition: opacity 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.r6s-back .r6s-title,
.r6s-back .r6s-note,
.r6s-back .r6s-go {
  opacity: 0;
  transition: none;
}

@media (hover: hover) {
  .r6s-item:has(.r6s-edge:hover) {
    translate: 0 -6px;
  }
}

.r6s-item {
  transition:
    transform 0.5s cubic-bezier(0.22, 1, 0.36, 1),
    translate 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

.r6s-edge:focus-visible {
  outline: 2px solid #17181c;
  outline-offset: -4px;
}

.r6s-kind {
  font-size: 14px;
  font-weight: 700;
}

.r6s-title {
  color: #17181c;
  font-family: var(--font-heading);
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.15;
  text-wrap: balance;
}

.r6s-note {
  font-size: 14px;
  line-height: 1.45;
}

.r6s-go {
  display: inline-flex;
  align-items: center;
  justify-self: start;
  gap: 4px;
  min-height: 44px;
  color: #17181c;
  font-size: 15px;
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: #17181c40;
  text-underline-offset: 5px;
  cursor: pointer;
}

.r6s-go:hover {
  text-decoration-color: currentColor;
}

.r6s-go:focus-visible {
  border-radius: 4px;
  outline: 2px solid #17181c;
  outline-offset: 2px;
}

.r6s-icon {
  width: 16px;
  height: 16px;
}

.r6s-said {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

@container kit-section (min-width: 1024px) {
  .r6s {
    --r6s-w: 380px;
    --r6s-h: 300px;
    --r6s-dx: 64px;
    --r6s-dy: 72px;
    padding: 40px 0;
  }

  .r6s-sheet {
    padding: 24px 56px 20px 28px;
  }

  .r6s-title {
    font-size: 30px;
  }

  .r6s-note {
    font-size: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .r6s-item,
  .r6s-title,
  .r6s-note,
  .r6s-go {
    transition: none;
  }
}
</style>
