---
title: Band chip
description: A soft badge with a performance band's name, coloured by where the band sits in the program's scoring.
source: The app's own components/Generic/BandChip.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/BandChip.vue
---

## When to use

The leader dashboard's cohort and learner tables show each quiz score's band with it, through `Leader/Dashboard/DashboardBandChip.vue`, which shows "No result" instead when there is no score. The lowest band is always amber and the highest always emerald, whatever the number of bands; the colours come from `utils/scoringBandColors.ts`, so use this chip wherever a band's name shows, for the same colour everywhere.

## In Vue screens

```vue
<script setup lang="ts">
import BandChip from '~/components/Generic/BandChip.vue'
</script>

<template>
  <BandChip :label="score.band" :rank="score.bandRank" :band-count="score.bandCount" />
</template>
```
