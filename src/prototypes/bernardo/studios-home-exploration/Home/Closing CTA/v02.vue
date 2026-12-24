<!-- @studio-id kx0ynjgg53g7zh3e -->
<!-- Threads: the page's orthogonal lines leave every side of the section and plug into Start Today, side by side like a ribbon. -->
<script setup lang="ts">
import KitAction from '../_kit/KitAction.vue'
import KitSection from '../_kit/KitSection.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import { domains, heroChoices } from '../_kit/tokens'
import ThreadLines from '../_closing-cta/ThreadLines.vue'
import { highlight, startToday, talkToUs, title } from '../_closing-cta/content'

// Five colours a side, so no two neighbouring threads share one.
const colors = [
  domains['game-design'].color,
  domains.art.color,
  heroChoices[0]!.accent,
  domains['go-to-market'].color,
  heroChoices[1]!.accent,
  domains['management-production'].color,
  heroChoices[3]!.accent,
  heroChoices[1]!.accent,
  domains.engineering.color,
  domains.art.color,
]
</script>

<template>
  <KitSection lines glow="sides" :tints="[heroChoices[1]!.accent, heroChoices[2]!.accent]" :strength="0.3">
    <template #back>
      <ThreadLines :colors="colors" class="cc2-threads" />
    </template>

    <div class="cc2-stack">
      <div class="cc2-column" data-cc-column>
        <SectionHeading
          :title="title"
          :highlight="highlight"
          align="center"
          size="xl"
          lede="Learners, educators and players, making games together."
        />
      </div>
      <KitAction v-bind="startToday" size="xl" class="cc2-start" data-cc-plug />
      <KitAction v-bind="talkToUs" size="lg" class="cc2-talk" />
      <p class="cc2-note">Free in Endless Access programs</p>
    </div>
  </KitSection>
</template>

<style scoped>
/* The lines fade in from the section's top and bottom edges, so they never stop in mid-air against a white
   neighbor (a footer's sky, a white section above). */
.cc2-threads {
  mask-image: linear-gradient(180deg, transparent, #000 72px, #000 calc(100% - 72px), transparent);
}

.cc2-stack {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-block: 8px 24px;
}

.cc2-column {
  max-width: 600px;
}

.cc2-start {
  position: relative;
  min-width: 200px;
  height: 56px;
  margin-top: 40px;
  padding-inline: 32px;
  justify-content: center;
  border-radius: var(--kit-radius-md);
  font-size: 18px;
}

.cc2-talk {
  margin-top: 16px;
}

.cc2-start:focus-visible {
  outline: 3px solid #9f2d00;
  outline-offset: 3px;
}

.cc2-note {
  margin: 16px 0 0;
  color: var(--kit-muted);
  font-size: 14px;
  line-height: 20px;
}

@container kit-section (max-width: 639px) {
  .cc2-start {
    min-width: 0;
    width: calc(100% - 112px);
  }

  .cc2-talk {
    min-height: 44px;
  }
}
</style>
