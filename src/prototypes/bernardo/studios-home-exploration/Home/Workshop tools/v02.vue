<!-- @studio-id kcmz38v9degxtqsb -->
<!-- One hero, five tools: the Threadbare hero travels a path from Pixel Stitch to Melody Loom, PatchWorkShop, Godot and Backstitch, drawn, given a sound, placed in a scene, brought into Godot and shared. -->
<script setup lang="ts">
import KitSection from '../_kit/KitSection.vue'
import SectionActions from '../_kit/SectionActions.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import { createAccount } from '../_kit/actions'
import { domains } from '../_kit/tokens'
import Journey from '../_workshop-tools/Journey.vue'
import { allToolsUrl, tools } from '../_workshop-tools/tools'

// The tools the story doesn't use, as chips cropped at the edge: there is more in the workshop.
const story = ['pixel-stitch', 'melody-loom', 'patchworkshop', 'godot', 'backstitch']
const others = tools.filter((tool) => !story.includes(tool.id))
</script>

<template>
  <KitSection lines glow="sides" :tints="[domains.art.color, domains.engineering.color]" :strength="0.35">
    <SectionHeading
      title="Streamline across"
      highlight="Workshop Tools"
      lede="Follow one hero from a blank grid to a game your team shares. Each step is a tool you can open today."
    />

    <Journey class="wt2-journey" />

    <div class="wt2-more">
      <p class="wt2-more-label">Also in the workshop</p>
      <ul class="wt2-chips">
        <li v-for="tool in others" :key="tool.id" class="wt2-chip">
          <img v-if="tool.mark" :src="tool.mark" alt="" width="16" height="16" aria-hidden="true" />
          <UIcon v-else :name="tool.icon" class="size-4" aria-hidden="true" />
          {{ tool.name }}
          <span v-if="tool.soon" class="wt2-soon">Coming soon</span>
        </li>
      </ul>
    </div>

    <SectionActions
      class="wt2-actions"
      :actions="[createAccount, { label: 'See all tools', kind: 'secondary', href: allToolsUrl }]"
    />
  </KitSection>
</template>

<style scoped>
.wt2-journey {
  margin-top: 36px;
}

.wt2-more {
  display: grid;
  gap: 10px;
  margin-block: 36px 32px;
}

.wt2-more-label {
  margin: 0;
  color: var(--kit-muted);
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
}

/* One row that runs off the right edge and fades, like a shelf with more on it. */
.wt2-chips {
  display: flex;
  gap: 8px;
  margin: 0;
  padding: 0;
  overflow: hidden;
  list-style: none;
  mask-image: linear-gradient(90deg, #000 70%, transparent);
}

.wt2-chip {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 7px;
  padding: 7px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 999px;
  background: #fff;
  color: var(--kit-ink);
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  white-space: nowrap;
}

.wt2-soon {
  padding: 0 7px;
  border-radius: 999px;
  background: var(--ui-text-highlighted);
  color: #fff;
  font-size: 13px;
  line-height: 18px;
}

@container kit-section (min-width: 1024px) {
  .wt2-journey {
    margin-top: 28px;
  }
}

/* The kit's actions are 36px tall: on a phone, make them a thumb's size. */
</style>
