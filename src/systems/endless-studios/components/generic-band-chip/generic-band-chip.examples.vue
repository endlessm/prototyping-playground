<!--
  The band chip's examples: the three bands of the usual scoring, then a middle band of a five-band scoring.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import GenericBandChip from './generic-band-chip.vue';
</script>

<template>
  <Example name="Default">
    <GenericBandChip label="Meeting" :rank="1" :band-count="3" />
  </Example>

  <Example name="Approaching">
    <GenericBandChip label="Approaching" :rank="0" :band-count="3" />
  </Example>

  <Example name="Exceeding">
    <GenericBandChip label="Exceeding" :rank="2" :band-count="3" />
  </Example>

  <Example name="Five bands">
    <GenericBandChip label="Developing" :rank="2" :band-count="5" />
  </Example>
</template>
