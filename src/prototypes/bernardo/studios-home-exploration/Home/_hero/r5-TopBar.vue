<script setup lang="ts">
import { ref } from 'vue'
import logo from '~/assets/images/logo-endless-navbar.svg'
import AccountButton from './r6-AccountButton.vue'

// The grid hero's top bar (v10), in the parts the opening needs: the logo's mark is where the big logo lands, and
// the words and the account actions come in beside it. It looks like r3-TopBar once both are shown.
defineProps<{
  mark: boolean
  rest: boolean
}>()

const picture = ref<HTMLImageElement>()

// The mark's box inside the logo file, whose drawing is 1761 by 518.
function markBox() {
  const image = picture.value
  if (!image) return null
  const box = image.getBoundingClientRect()
  const scale = Math.min(box.width / 1761, box.height / 518)
  return {
    x: box.left + (box.width - 1761 * scale) / 2,
    y: box.top + (box.height - 518 * scale) / 2 + 52 * scale,
    width: 550 * scale,
    height: 220 * scale,
  }
}

defineExpose({ markBox })
</script>

<template>
  <header class="gt-bar">
    <a class="gt-logo" href="#" aria-label="Endless Studios, home" @click.prevent>
      <img ref="picture" class="gt-mark" :class="{ 'gt-hidden': !mark }" :src="logo" alt="" width="120" height="35" />
      <img class="gt-words" :class="{ 'gt-hidden': !rest }" :src="logo" alt="" width="120" height="35" />
    </a>
    <div class="gt-account" :class="{ 'gt-hidden': !rest }">
      <UButton color="neutral" variant="ghost" size="lg" label="Log in" />
      <AccountButton />
    </div>
  </header>
</template>

<style scoped>
.gt-bar {
  position: sticky;
  top: 0;
  z-index: 30;
  display: flex;
  height: 56px;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-inline: 24px;
  background: var(--ui-bg);
}

.gt-logo {
  display: grid;
  flex: none;
  border-radius: 6px;
}

.gt-logo:focus-visible {
  outline: 2px solid var(--ui-text-highlighted);
  outline-offset: 4px;
}

/* The same file twice, one copy cut to the mark and the other to the words. */
.gt-mark,
.gt-words {
  grid-area: 1 / 1;
}

.gt-mark {
  clip-path: inset(0 67.5% 0 0);
  transition: opacity 0.12s ease-out;
}

.gt-words {
  clip-path: inset(0 0 0 32.5%);
}

.gt-words,
.gt-account {
  transition:
    opacity 0.4s ease-out,
    transform 0.5s cubic-bezier(0.23, 1, 0.32, 1);
}

.gt-account {
  display: flex;
  align-items: center;
  gap: 4px;
}

.gt-hidden {
  opacity: 0;
}

/* The words slide out from behind the mark. */
.gt-words.gt-hidden {
  transform: translateX(-10px);
}

@media (max-width: 479px) {
  .gt-bar {
    padding-inline: 16px;
  }

  .gt-logo img {
    width: 96px;
    height: auto;
  }
}

@media (prefers-reduced-motion: reduce) {
  .gt-mark,
  .gt-words,
  .gt-account {
    transition: none;
  }
}
</style>
