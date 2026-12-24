<script setup lang="ts">
import AccountButton from '../_hero/r6-AccountButton.vue'
import Action from './Action.vue'
import Wordmark from './Wordmark.vue'

// The page's top bar: the name, Log in and Create free account. The hero's own switch holds Learn, Teach, Play and
// Contribute, so the bar doesn't repeat them. `skipTo`: the id of the page's main content, for a skip link.
// `lively`: the main action passes through the gradients of the hero's choices.
const props = withDefaults(defineProps<{ sticky?: boolean; skipTo?: string; lively?: boolean }>(), {
  sticky: true,
  skipTo: undefined,
})

function skip() {
  const target = props.skipTo ? document.getElementById(props.skipTo) : null
  target?.focus({ preventScroll: true })
  target?.scrollIntoView({ block: 'start' })
}
</script>

<template>
  <div class="k2-bar-wrap home-type" :class="{ 'k2-bar-sticky': sticky }">
    <a v-if="skipTo" class="k2-bar-skip" :href="`#${skipTo}`" @click.prevent="skip">Skip to content</a>
    <header class="k2-bar">
      <div class="k2-bar-row">
        <a class="k2-bar-home" href="#" aria-label="The Workshop by Endless Studios, home" @click.prevent>
          <Wordmark />
        </a>
        <div class="k2-bar-end">
          <Action label="Log in" kind="ghost" size="md" />
          <template v-if="lively">
            <AccountButton size="md" class="k2-action k2-bar-lively k2-bar-long" />
            <AccountButton size="md" label="Sign up" class="k2-action k2-bar-lively k2-bar-short" />
          </template>
          <template v-else>
            <Action label="Create free account" size="md" class="k2-bar-long" />
            <Action label="Sign up" size="md" class="k2-bar-short" />
          </template>
        </div>
      </div>
    </header>
  </div>
</template>

<style scoped src="../_kit/type.css"></style>

<style scoped>
.k2-bar-wrap {
  position: relative;
  z-index: 30;
  container: k2-bar / inline-size;
}

.k2-bar-sticky {
  position: sticky;
  top: 0;
}

.k2-bar-skip {
  position: absolute;
  top: 8px;
  left: 8px;
  z-index: 1;
  padding: 10px 16px;
  border-radius: 8px;
  background: #17181c;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  transform: translateY(-200%);
}

.k2-bar-skip:focus {
  outline: 2px solid #d03d0b;
  outline-offset: 2px;
  transform: none;
}

.k2-bar {
  background: #fffffff2;
  font-family: var(--font-sans);
}

.k2-bar-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  max-width: 1280px;
  height: 64px;
  margin-inline: auto;
  padding-inline: 16px;
}

.k2-bar-home {
  border-radius: 6px;
}

.k2-bar-home:focus-visible {
  outline: 2px solid #17181c;
  outline-offset: 4px;
}

.k2-bar-end {
  display: flex;
  align-items: center;
  gap: 4px;
}

/* The lively action is the height of the plain one. */
.k2-bar-end :deep(.k2-bar-lively) {
  min-height: 40px;
  justify-content: center;
}

/* A phone has room for the name, Log in and a short button. */
.k2-bar-end :deep(.k2-bar-long) {
  display: none;
}

@container k2-bar (max-width: 559px) {
  .k2-bar-end :deep(.k2-action) {
    min-height: 44px;
  }
}

@container k2-bar (min-width: 560px) {
  .k2-bar-row {
    height: 72px;
    padding-inline: 32px;
  }

  .k2-bar-end {
    gap: 8px;
  }

  .k2-bar-end :deep(.k2-bar-long) {
    display: inline-flex;
  }

  .k2-bar-end :deep(.k2-bar-short) {
    display: none;
  }
}
</style>
