<script setup lang="ts">
import logo from '~/assets/images/logo-endless-navbar.svg'
import AccountButton from './r6-AccountButton.vue'

// The grid hero's top bar: the logo and the two account actions. The four choices live in the hero's own menu, so
// the bar carries none. It is one grid cell tall, and the grid's first line is its lower edge. `lively` (v11) has the main action pass through the choices' gradients.
defineProps<{ lively?: boolean }>()
</script>

<template>
  <header class="gt-bar">
    <a class="gt-logo" href="#" aria-label="Endless Studios, home" @click.prevent>
      <img :src="logo" alt="" width="120" height="35" />
    </a>
    <div class="gt-account">
      <UButton color="neutral" variant="ghost" size="lg" label="Log in" />
      <AccountButton v-if="lively" />
      <UButton v-else color="primary" size="lg" label="Create free account" />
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
  display: flex;
  flex: none;
  border-radius: 6px;
}

.gt-logo:focus-visible {
  outline: 2px solid var(--ui-text-highlighted);
  outline-offset: 4px;
}

.gt-account {
  display: flex;
  align-items: center;
  gap: 4px;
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
</style>
