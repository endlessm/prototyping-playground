<script setup lang="ts">
import { computed } from 'vue'
import ai from './art/microcredentials/ai.webp'
import aiFacilitator from './art/microcredentials/ai-facilitator.webp'
import art from './art/microcredentials/art.webp'
import canon from './art/microcredentials/canon.webp'
import cgm from './art/microcredentials/cgm.webp'
import cgmFacilitator from './art/microcredentials/cgm-facilitator.webp'
import cgmMentor from './art/microcredentials/cgm-mentor.webp'
import design from './art/microcredentials/design.webp'
import engineering from './art/microcredentials/engineering.webp'
import godot from './art/microcredentials/godot.webp'
import godotFacilitator from './art/microcredentials/godot-facilitator.webp'
import godotMentor from './art/microcredentials/godot-mentor.webp'
import type { Microcredential } from './data'

// Each microcredential's badge, made with the Design Studio's ASU Microcredentials tool
// (design-studio-mauve.vercel.app/tools/asu-microcredentials): the Learner template for learner microcredentials, the
// Facilitator template for facilitator ones. The tool has no Mentor template, so Mentor badges use the Facilitator
// template with "Mentor" in the name. A microcredential not earned yet shows its own badge greyed out.
const props = withDefaults(defineProps<{ cred: Microcredential; size?: number; muted?: boolean }>(), { size: 96, muted: false })

const BADGES: Record<string, string> = {
  godot,
  ai,
  cgm,
  canon,
  art,
  engineering,
  design,
  'godot-facilitator': godotFacilitator,
  'ai-facilitator': aiFacilitator,
  'cgm-facilitator': cgmFacilitator,
  'godot-mentor': godotMentor,
  'cgm-mentor': cgmMentor,
}
const grey = computed(() => props.muted || props.cred.comingSoon)
</script>

<template>
  <img
    :src="BADGES[cred.id]"
    :alt="`${cred.name} badge`"
    class="flex-none object-contain"
    :class="{ 'opacity-50 grayscale': grey }"
    :style="{ width: `${size}px`, height: `${(size * 796) / 800}px` }"
  />
</template>
