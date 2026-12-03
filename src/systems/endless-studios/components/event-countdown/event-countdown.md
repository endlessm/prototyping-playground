---
title: Event countdown
description: Days, hours, minutes and seconds until an event starts, ticking every second, in light text for the dark live-event banner.
source: The app's own components/Event/Countdown.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Event/Countdown.vue
---

## When to use

Use it in a banner about an event that hasn't started yet, the way `Event/LiveEventBanner.vue` shows it beside an upcoming live stream. Once the start passes it holds at `00D 00H 00M 00S`, so hide it when the event starts. Its text is `slate-50`, made for a dark background; on a light surface write the date instead.

## In Vue screens

Import the copied file and pass the start as a `Date`:

```vue
<script setup lang="ts">
import Countdown from '~/components/Event/Countdown.vue'
</script>

<template>
  <Countdown class="font-heading" :target-date="new Date(event.start)" />
</template>
```

This page takes `daysAway` instead, so its examples always count down; screens never pass it.
