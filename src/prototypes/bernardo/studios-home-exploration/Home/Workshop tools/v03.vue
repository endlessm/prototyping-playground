<!-- @studio-id h17jtnahka3q7h2e -->
<!-- List and window: every tool in a grouped list beside one window that shows the chosen tool at work, with what it makes and a link to open the real thing. -->
<script setup lang="ts">
import KitSection from '../_kit/KitSection.vue'
import SectionActions from '../_kit/SectionActions.vue'
import SectionHeading from '../_kit/SectionHeading.vue'
import { createAccount } from '../_kit/actions'
import { domains } from '../_kit/tokens'
import ToolBench from '../_workshop-tools/ToolBench.vue'
import { allToolsUrl } from '../_workshop-tools/tools'
</script>

<template>
  <KitSection tone="tint" lines glow="left" :tints="[domains['game-design'].color, domains.art.color]" :strength="0.4">
    <div class="wt3-head">
      <SectionHeading
        title="Streamline across"
        highlight="Workshop Tools"
        lede="Pick a tool and watch it work. Most of them open in the browser, with nothing to install."
      />
    </div>

    <ToolBench />

    <SectionActions
      class="wt3-actions"
      :actions="[createAccount, { label: 'See all tools', kind: 'secondary', href: allToolsUrl }]"
    />
  </KitSection>
</template>

<style scoped>
.wt3-head {
  margin-bottom: 36px;
}

.wt3-actions {
  margin-top: 40px;
}

/* The kit's actions are 36px tall: on a phone, make them a thumb's size. */
</style>
