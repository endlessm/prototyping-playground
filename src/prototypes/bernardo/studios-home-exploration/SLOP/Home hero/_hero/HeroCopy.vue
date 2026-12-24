<script setup lang="ts">
withDefaults(
  defineProps<{ align?: 'center' | 'start'; singleLine?: boolean }>(),
  { align: 'center' },
)
</script>

<template>
  <div class="copy" :class="[align, { single: singleLine }]">
    <p class="eyebrow"><span class="pip" />13 creator subdomains · in motion</p>
    <h1 class="headline">
      Master <span class="accent">every skill</span><br v-if="!singleLine" />
      behind great games.
    </h1>
    <p class="lede">
      A shared space to learn game making by building real projects — art,
      sound, systems code, and publishing.
    </p>
    <div class="actions">
      <UButton size="xl">Get Started Free</UButton>
      <UButton size="xl" color="neutral" variant="outline">
        Explore Skills
      </UButton>
    </div>
  </div>
</template>

<style scoped>
.copy {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: calc(var(--u) * 20);
  text-align: center;
}

.copy.start {
  align-items: flex-start;
  text-align: left;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: calc(var(--u) * 8);
  margin: 0;
  padding: calc(var(--u) * 5) calc(var(--u) * 13);
  border: 1px solid #0f172917;
  border-radius: 999px;
  background: #ffffffeb;
  color: #4d5c75;
  font-size: calc(var(--u) * 11);
  font-weight: 500;
  line-height: calc(var(--u) * 14);
  letter-spacing: calc(var(--u) * 0.6);
  text-transform: uppercase;
  white-space: nowrap;
}

.pip {
  width: calc(var(--u) * 6);
  height: calc(var(--u) * 6);
  border-radius: 50%;
  background: var(--ui-primary);
}

.headline {
  margin: 0;
  color: var(--ui-text-highlighted);
  font-family: var(--font-heading);
  font-size: calc(var(--u) * 56);
  font-weight: 800;
  line-height: calc(var(--u) * 62);
  letter-spacing: calc(var(--u) * -0.8);
  white-space: nowrap;
}

.single .headline {
  font-size: calc(var(--u) * 46);
  line-height: calc(var(--u) * 52);
  letter-spacing: calc(var(--u) * -0.6);
}

.accent {
  background: linear-gradient(90deg, #ff6900, #ec0a57 52%, #9810fa);
  background-clip: text;
  color: transparent;
}

.lede {
  width: calc(var(--u) * 460);
  margin: 0;
  color: var(--ui-text-muted);
  font-size: calc(var(--u) * 16);
  line-height: calc(var(--u) * 26);
}

.single .lede {
  width: calc(var(--u) * 620);
}

.actions {
  display: flex;
  gap: calc(var(--u) * 12);
  padding-top: calc(var(--u) * 6);
}
</style>
