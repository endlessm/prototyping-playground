---
title: Toggle
description: The app's older on and off switch, for one setting.
source: The app's own components/Generic/inputs/Toggle.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/inputs/Toggle.vue
---

## When to use

The game's feedback opt-in (`Project/FeedbackOptIn.vue`) and the user settings modal (`Profile/UserSettingsModal.vue`) use it, each beside a line saying what it turns on. Give each toggle on a page its own `id`: its label points at it. New screens use Nuxt UI's `USwitch`.

## In Vue screens

```vue
<script setup lang="ts">
import Toggle from '~/components/Generic/inputs/Toggle.vue'
</script>

<template>
  <Toggle id="toggle-feedback" v-model="feedbackEnabled" />
</template>
```
