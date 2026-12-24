<script setup lang="ts">
import Paper from '../_kit2/Paper.vue'
import type { PaperId } from '../_kit2/tokens'
import { requests } from './content'
import { requestNotes } from './r2-copy'

// Contribute: the three kinds of request as plain sheets of words, no game pictures (Bernardo). The sample amount
// and date stay out (critique F4).
const colours: Record<string, PaperId> = { bounty: 'leaf', challenge: 'butter', help: 'lagoon' }
</script>

<template>
  <ul class="r2r">
    <li v-for="r in requests" :key="r.kind" class="r2r-item">
      <Paper :color="colours[r.kind]" corner="tr" :fold="32" lift class="r2r-sheet">
        <span class="r2r-kind">{{ r.label }}</span>
        <span class="r2r-title">{{ r.title }}</span>
        <span class="r2r-note">{{ requestNotes[r.kind] }}</span>
        <a
          v-if="r.action.href"
          :href="r.action.href"
          target="_blank"
          rel="noopener"
          class="r2r-go"
        >
          {{ r.action.label }}<UIcon name="i-lucide-arrow-up-right" class="r2r-icon" aria-hidden="true" />
        </a>
        <button v-else type="button" class="r2r-go">{{ r.action.label }}</button>
      </Paper>
    </li>
  </ul>
</template>

<style scoped>
.r2r {
  display: grid;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.r2r-item {
  display: grid;
}

.r2r-sheet {
  display: grid;
  grid-template-rows: auto 1fr auto auto;
  gap: 8px;
  padding: 22px 48px 18px 22px;
}

.r2r-kind {
  font-size: 14px;
  font-weight: 700;
}

.r2r-title {
  color: #17181c;
  font-family: var(--font-heading);
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.15;
  text-wrap: balance;
}

.r2r-note {
  font-size: 15px;
  line-height: 1.45;
}

.r2r-go {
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

.r2r-go:hover {
  text-decoration-color: currentColor;
}

.r2r-go:focus-visible {
  border-radius: 4px;
  outline: 2px solid #17181c;
  outline-offset: 2px;
}

.r2r-icon {
  width: 16px;
  height: 16px;
}

@container kit-section (min-width: 640px) {
  .r2r {
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }

  .r2r-sheet {
    min-height: 264px;
    padding: 28px 52px 22px 28px;
  }

  .r2r-title {
    font-size: 26px;
  }
}

/* In v04's window, which keeps one height for every choice: the three sheets stand the window's full height, like
   pages, and their titles grow to match. */
@container kit-section (min-width: 1024px) {
  .r2r {
    height: 100%;
    gap: 20px;
  }

  .r2r-sheet {
    grid-template-rows: auto auto 1fr auto;
    padding: 36px 64px 28px 32px;
  }

  .r2r-title {
    margin-bottom: 8px;
    font-size: 34px;
    line-height: 1.08;
  }

  .r2r-note {
    align-self: start;
    font-size: 16px;
  }
}
</style>
