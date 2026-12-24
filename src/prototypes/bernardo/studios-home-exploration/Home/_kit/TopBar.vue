<script setup lang="ts">
import { nextTick, ref, useId } from 'vue'
import logo from '~/assets/images/logo-endless-navbar.svg'
import KitAction from './KitAction.vue'
import { createAccount, logIn } from './actions'
import { useHeroChoice } from './page'
import { heroChoices, type HeroChoiceId } from './tokens'

// The page's top bar: the logo, the hero's four choices, Log in and Create free account. A choice sets the hero's
// choice and scrolls to the hero (see page.ts). It answers to its own width: on a narrow page the four choices and
// Log in fold into a menu under a button.
// `skipTo`: the id of the page's main content. Given, the bar starts with a skip link to it.
const props = withDefaults(defineProps<{ sticky?: boolean; skipTo?: string }>(), { sticky: true, skipTo: undefined })

function skip() {
  const target = props.skipTo ? document.getElementById(props.skipTo) : null
  target?.focus({ preventScroll: true })
  target?.scrollIntoView({ block: 'start' })
}

const { choice, goTo } = useHeroChoice()
const open = ref(false)
const menuId = useId()
const toggle = ref<{ $el: HTMLElement }>()

// Close the phone menu first: its height leaves the page before the scroll is measured.
function pick(id: HeroChoiceId) {
  open.value = false
  nextTick(() => goTo(id))
}

function close() {
  if (!open.value) return
  open.value = false
  nextTick(() => toggle.value?.$el.focus())
}
</script>

<template>
  <div class="kit-bar-wrap home-type" :class="{ 'kit-bar-sticky': sticky }">
    <a v-if="skipTo" class="kit-bar-skip" :href="`#${skipTo}`" @click.prevent="skip">Skip to content</a>
    <header class="kit-bar" @keydown.esc="close">
      <div class="kit-bar-row">
        <a class="kit-bar-logo" href="#" aria-label="Endless Studios, home" @click.prevent>
          <img :src="logo" alt="" width="120" height="35" />
        </a>
        <nav class="kit-bar-choices" aria-label="Site">
          <button
            v-for="entry in heroChoices"
            :key="entry.id"
            type="button"
            class="kit-bar-choice"
            :aria-pressed="choice === entry.id"
            :style="{ '--choice': entry.accent, '--choice-ink': entry.ink }"
            @click="pick(entry.id)"
          >
            {{ entry.label }}
          </button>
        </nav>
        <div class="kit-bar-end">
          <KitAction v-bind="logIn" size="md" class="kit-bar-login" />
          <KitAction v-bind="createAccount" size="md" class="kit-bar-create" />
          <UButton
            ref="toggle"
            class="kit-bar-toggle"
            color="neutral"
            variant="ghost"
            size="lg"
            :icon="open ? 'i-lucide-x' : 'i-lucide-menu'"
            :aria-label="open ? 'Close menu' : 'Open menu'"
            :aria-expanded="open"
            :aria-controls="menuId"
            @click="open = !open"
          />
        </div>
      </div>
      <div v-show="open" :id="menuId" class="kit-bar-menu">
        <p class="kit-bar-menu-label">I want to</p>
        <ul class="kit-bar-menu-list">
          <li v-for="entry in heroChoices" :key="entry.id">
            <button
              type="button"
              class="kit-bar-menu-choice"
              :aria-pressed="choice === entry.id"
              :style="{ '--choice': entry.accent, '--choice-ink': entry.ink, '--choice-soft': entry.soft }"
              @click="pick(entry.id)"
            >
              <span class="kit-bar-menu-icon"><UIcon :name="entry.icon" /></span>
              {{ entry.label }}
              <UIcon name="i-lucide-arrow-right" class="kit-bar-menu-arrow" />
            </button>
          </li>
        </ul>
        <KitAction v-bind="logIn" kind="secondary" size="lg" block />
      </div>
    </header>
  </div>
</template>

<style scoped src="./type.css"></style>

<style scoped>
.kit-bar-wrap {
  position: relative;
  z-index: 30;
  container: kit-bar / inline-size;
}

.kit-bar-sticky {
  position: sticky;
  top: 0;
}

/* Out of sight until it has keyboard focus. */
.kit-bar-skip {
  position: absolute;
  top: 8px;
  left: 8px;
  z-index: 1;
  padding: 10px 16px;
  border-radius: 8px;
  background: #0f172a;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  transform: translateY(-200%);
}

.kit-bar-skip:focus {
  outline: 2px solid #c2410c;
  outline-offset: 2px;
  transform: none;
}

.kit-bar {
  border-bottom: 1px solid #0f172a0f;
  background: #ffffffeb;
  backdrop-filter: blur(10px);
  font-family: var(--font-sans);
}

.kit-bar-row {
  display: flex;
  align-items: center;
  gap: 12px;
  max-width: 1280px;
  height: 64px;
  margin-inline: auto;
  padding-inline: 16px;
}

.kit-bar-logo {
  display: flex;
  flex: none;
  align-items: center;
  border-radius: 6px;
}

.kit-bar-logo img {
  width: 104px;
  height: auto;
}

.kit-bar-logo:focus-visible {
  outline: 2px solid var(--ui-text-highlighted);
  outline-offset: 4px;
}

.kit-bar-choices {
  display: none;
  flex: 1;
  justify-content: center;
  gap: 4px;
}

.kit-bar-choice {
  position: relative;
  padding: 8px 14px;
  border: 0;
  border-radius: 999px;
  background: none;
  color: var(--ui-text-toned);
  font-size: 15px;
  font-weight: 600;
  line-height: 20px;
  cursor: pointer;
  transition:
    color 0.2s ease-out,
    background-color 0.2s ease-out;
}

/* The picked choice keeps a dot of its colour under it, as a quiet echo of the hero's switch. */
.kit-bar-choice::after {
  position: absolute;
  bottom: 1px;
  left: 50%;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--choice);
  content: '';
  opacity: 0;
  transform: translateX(-50%) scale(0.4);
  transition:
    opacity 0.2s ease-out,
    transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

.kit-bar-choice:hover {
  background: #0f172a08;
  color: var(--ui-text-highlighted);
}

.kit-bar-choice[aria-pressed='true'] {
  color: var(--choice-ink);
}

.kit-bar-choice[aria-pressed='true']::after {
  opacity: 1;
  transform: translateX(-50%) scale(1);
}

.kit-bar-choice:focus-visible,
.kit-bar-menu-choice:focus-visible {
  outline: 2px solid var(--choice-ink);
  outline-offset: 2px;
}

.kit-bar-end {
  display: flex;
  flex: none;
  align-items: center;
  gap: 8px;
  margin-left: auto;
}

.kit-bar-login {
  display: none;
}

.kit-bar-menu {
  display: grid;
  gap: 12px;
  padding: 8px 16px 20px;
  border-top: 1px solid #0f172a0f;
}

.kit-bar-menu-label {
  margin: 8px 0 0;
  color: var(--ui-text-muted);
  font-size: 13px;
  font-weight: 600;
}

.kit-bar-menu-list {
  display: grid;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.kit-bar-menu-choice {
  display: flex;
  width: 100%;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border: 1px solid #0f172a0f;
  border-radius: 12px;
  background: #fff;
  color: var(--ui-text-highlighted);
  font-size: 17px;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
}

.kit-bar-menu-choice[aria-pressed='true'] {
  border-color: color-mix(in srgb, var(--choice) 40%, transparent);
  background: var(--choice-soft);
}

.kit-bar-menu-icon {
  display: grid;
  width: 32px;
  height: 32px;
  place-items: center;
  border-radius: 8px;
  background: var(--choice-soft);
  color: var(--choice-ink);
  font-size: 18px;
}

.kit-bar-menu-choice[aria-pressed='true'] .kit-bar-menu-icon {
  background: var(--choice);
  color: #fff;
}

.kit-bar-menu-arrow {
  margin-left: auto;
  color: var(--ui-text-dimmed);
}

/* Phone: the logo, Create free account and the menu button, each a thumb's height. On the narrowest phones the logo
   shrinks to fit. */
@container kit-bar (max-width: 759px) {
  .kit-bar-create {
    min-height: 44px;
  }

  .kit-bar-toggle {
    min-width: 44px;
    min-height: 44px;
    justify-content: center;
  }
}

@container kit-bar (max-width: 359px) {
  .kit-bar-logo img {
    width: 88px;
  }
}

@container kit-bar (min-width: 760px) {
  .kit-bar-row {
    padding-inline: 24px;
  }

  .kit-bar-choices {
    display: flex;
  }

  .kit-bar-login {
    display: inline-flex;
  }

  .kit-bar-toggle,
  .kit-bar-menu {
    display: none !important;
  }

  .kit-bar-logo img {
    width: 120px;
  }
}

@container kit-bar (min-width: 1024px) {
  .kit-bar-row {
    gap: 24px;
    padding-inline: 32px;
  }

  .kit-bar-choices {
    gap: 8px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .kit-bar-choice,
  .kit-bar-choice::after {
    transition: none;
  }
}
</style>
