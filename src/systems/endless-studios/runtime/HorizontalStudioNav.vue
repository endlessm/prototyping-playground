<script setup lang="ts">
import { nextTick, ref } from 'vue'
import logo from '~/assets/images/logo-endless.svg'

const { $auth } = useNuxtApp()
const open = ref(false)
const trigger = ref<HTMLButtonElement>()
const links = [
  { label: 'Home', to: '/' },
  { label: 'Explore games', to: '/games/' },
  { label: 'My programs', to: '/programs/', member: true },
  { label: 'Resources', to: '/resources/Learning/' },
]
async function dismiss(event: KeyboardEvent) {
  if (!open.value) return
  event.stopPropagation()
  open.value = false
  await nextTick()
  trigger.value?.focus()
}
</script>

<template>
  <header class="prototype-nav" @keydown.esc="dismiss">
    <div class="nav-line">
      <NuxtLink to="/" class="brand"
        ><img :src="logo" alt="Endless Studios"
      /></NuxtLink>
      <nav aria-label="Studio primary navigation" class="desktop-links">
        <template v-for="link in links" :key="link.to">
          <NuxtLink
            v-if="!link.member || $auth.loggedIn"
            :to="link.to"
            :aria-current="link.to === '/' ? 'page' : undefined"
            >{{ link.label }}</NuxtLink
          >
        </template>
      </nav>
      <div class="actions">
        <UButton
          v-if="$auth.loggedIn && $auth.user"
          color="neutral"
          variant="ghost"
          icon="i-lucide-user-round"
          :label="$auth.user.username"
          :to="`/profile/${$auth.user.username}/`"
        />
        <template v-else>
          <UButton
            label="Log in"
            color="neutral"
            variant="ghost"
            @click="$auth.startLogin()"
          />
          <UButton label="Sign up" @click="$auth.startSignup()" />
        </template>
      </div>
      <button
        ref="trigger"
        class="nav-trigger"
        type="button"
        :aria-expanded="open"
        aria-controls="studio-top-links"
        @click="open = !open"
      >
        <UIcon :name="open ? 'i-lucide-x' : 'i-lucide-menu'" />
        <span>Menu</span>
      </button>
    </div>
    <nav
      v-show="open"
      id="studio-top-links"
      aria-label="Studio mobile navigation"
      class="mobile-links"
    >
      <template v-for="link in links" :key="link.to">
        <NuxtLink
          v-if="!link.member || $auth.loggedIn"
          :to="link.to"
          :aria-current="link.to === '/' ? 'page' : undefined"
          @click="open = false"
          >{{ link.label }}</NuxtLink
        >
      </template>
      <UButton
        v-if="$auth.loggedIn && $auth.user"
        color="neutral"
        variant="ghost"
        icon="i-lucide-user-round"
        :label="$auth.user.username"
        :to="`/profile/${$auth.user.username}/`"
      />
      <div v-else class="mobile-actions">
        <UButton
          label="Log in"
          color="neutral"
          variant="ghost"
          @click="$auth.startLogin()"
        />
        <UButton label="Sign up" @click="$auth.startSignup()" />
      </div>
    </nav>
  </header>
</template>

<style scoped>
.prototype-nav {
  background: var(--ui-bg, white);
  color: var(--ui-text, #1d293d);
  border-bottom: 1px solid var(--ui-border, #e2e8f0);
  position: sticky;
  top: 0;
  z-index: 50;
}
.nav-line {
  display: flex;
  width: min(100%, 1344px);
  min-height: 64px;
  margin: auto;
  align-items: center;
  gap: 20px;
  padding: 8px clamp(16px, 3vw, 40px);
  min-width: 0;
}
.brand {
  display: inline-flex;
  min-height: 44px;
  flex: 0 0 auto;
  align-items: center;
}
.brand img {
  width: 46px;
  height: auto;
}
.desktop-links {
  display: flex;
  align-items: center;
  gap: clamp(2px, 1.3vw, 18px);
  flex: 1;
}
.desktop-links a,
.mobile-links a,
.nav-trigger {
  display: flex;
  min-height: 44px;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 6px 11px;
  text-decoration: none;
  font-size: 14px;
  font-weight: 650;
  border-radius: 8px;
  overflow-wrap: anywhere;
}
.nav-trigger {
  cursor: pointer;
}
.desktop-links a:hover,
.mobile-links a:hover,
.nav-trigger:hover {
  background: var(--ui-bg-elevated, #f1f5f9);
}
a[aria-current='page'] {
  background: #fff1e8;
  color: #9b3700;
}
a:focus-visible,
button:focus-visible {
  outline: 2px solid #bc4500;
  outline-offset: 3px;
}
.actions,
.mobile-actions {
  display: flex;
  align-items: center;
  gap: 4px;
}
.nav-trigger,
.mobile-links {
  display: none;
}
@media (max-width: 760px) {
  .nav-line {
    justify-content: space-between;
    min-height: 56px;
    gap: 12px;
    padding-block: 6px;
  }
  .desktop-links,
  .actions {
    display: none;
  }
  .nav-trigger {
    display: flex;
  }
  .mobile-links {
    display: grid;
    padding: 0 16px 12px;
    gap: 4px;
  }
  .mobile-links a {
    justify-content: flex-start;
  }
  .mobile-actions {
    padding-top: 4px;
    flex-wrap: wrap;
  }
}
</style>
