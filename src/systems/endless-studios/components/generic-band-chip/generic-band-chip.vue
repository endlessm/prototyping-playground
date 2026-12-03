<!--
  The band chip: the app's own components/Generic/BandChip.vue, copied unchanged. Screens import
  `~/components/Generic/BandChip.vue` and give it a performance band's name, its rank and how many bands the scoring
  has. Bare it has no label, so this file shows the middle of three bands.
-->
<script setup lang="ts">
import BandChip from '~/components/Generic/BandChip.vue';

withDefaults(
  defineProps<{
    /** The band's name, from the program's scoring. */
    label?: string;
    /** The band's place, from 0 (the lowest, amber) to `bandCount - 1` (the highest, emerald). */
    rank?: number;
    /** How many bands the scoring has, up to 7. The bands between the lowest and highest take their colours in order. */
    bandCount?: number;
  }>(),
  { label: 'Meeting', rank: 1, bandCount: 3 },
);
</script>

<template>
  <BandChip :label="label" :rank="rank" :band-count="bandCount" />
</template>
