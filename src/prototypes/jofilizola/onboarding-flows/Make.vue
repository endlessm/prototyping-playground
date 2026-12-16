<!-- @studio-id qjx1zzy89xxahxfc -->
<script setup lang="ts">
import AppSimplePage from '~/components/App/AppSimplePage.vue'
import AssetGallery from './_parts/AssetGallery.vue'
import ChallengesJams from './_parts/ChallengesJams.vue'
import GameGallery from './_parts/GameGallery.vue'
import MakeSection from './_parts/MakeSection.vue'
import Screen from './_parts/Screen.vue'

// Make: every tool, in full. Godot in the browser, Endstar, the Threadbare Tailor suite (live on the new Make page,
// ea-studios-new.up.railway.app/make) and the other engines, all opening in a new tab. Then galleries of what makers
// made with them, to inspire (Joana, 15 Dec 2026), and this month's challenge.
</script>

<script lang="ts">
import { frame } from './_parts/useOnboarding'

export const system = frame()
</script>

<template>
  <Screen>
    <AppSimplePage>
      <div class="flex flex-col gap-12 pb-8">
        <MakeSection />
        <AssetGallery title="Made in the Workshop" line="Pieces makers made with these tools. Use any of them in your own game." :limit="12" />
        <GameGallery title="Games makers built" line="Made with Backstitch, Scene Stitcher and Godot. Play one, then make yours." />
        <ChallengesJams title="Make something this month" />
      </div>
    </AppSimplePage>
  </Screen>
</template>
